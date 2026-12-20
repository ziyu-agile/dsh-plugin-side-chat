import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import type { SideChatRecord } from '../shared/types.ts'

interface PersistedData {
  version: 1
  byParent: Record<string, SideChatRecord[]>
  activeByParent: Record<string, string>
  tabBindings: Record<string, string>
}

function emptyData(): PersistedData {
  return {
    version: 1,
    byParent: {},
    activeByParent: {},
    tabBindings: {},
  }
}

/**
 * Atomic JSON store mapping each main SessionId to its ordered list of
 * Side Chat sessions and active selection.
 */
export class SideChatStore {
  private data: PersistedData
  private readonly bySideId = new Map<string, SideChatRecord>()

  constructor(private readonly filePath: string) {
    this.data = this.loadFromDisk()
    this.rebuildIndex()
  }

  private loadFromDisk(): PersistedData {
    if (!existsSync(this.filePath)) return emptyData()
    try {
      const raw = readFileSync(this.filePath, 'utf8')
      const parsed = JSON.parse(raw) as Partial<PersistedData>
      if (parsed && parsed.version === 1 && typeof parsed.byParent === 'object' && parsed.byParent !== null) {
        return {
          version: 1,
          byParent: parsed.byParent as Record<string, SideChatRecord[]>,
          activeByParent: (typeof parsed.activeByParent === 'object' && parsed.activeByParent !== null)
            ? parsed.activeByParent as Record<string, string>
            : {},
          tabBindings: (typeof parsed.tabBindings === 'object' && parsed.tabBindings !== null)
            ? parsed.tabBindings as Record<string, string>
            : {},
        }
      }
    } catch (error) {
      console.warn(`[side-chat] Failed to read ${this.filePath}, starting fresh:`, error)
    }
    return emptyData()
  }

  private rebuildIndex(): void {
    this.bySideId.clear()
    for (const records of Object.values(this.data.byParent)) {
      for (const rec of records) {
        this.bySideId.set(rec.id, rec)
      }
    }
  }

  private saveToDisk(): void {
    const dir = dirname(this.filePath)
    mkdirSync(dir, { recursive: true })
    const tmpPath = `${this.filePath}.tmp.${process.pid}.${Date.now()}`
    writeFileSync(tmpPath, JSON.stringify(this.data, null, 2), 'utf8')
    renameSync(tmpPath, this.filePath)
  }

  listByParent(parentSessionId: string): readonly SideChatRecord[] {
    return this.data.byParent[parentSessionId] ?? []
  }

  getActiveId(parentSessionId: string): string | null {
    const active = this.data.activeByParent[parentSessionId]
    const list = this.listByParent(parentSessionId)
    if (active && list.some(r => r.id === active)) return active
    return list[0]?.id ?? null
  }

  getBoundId(parentSessionId: string, tabId?: string): string | null {
    const list = this.listByParent(parentSessionId)
    if (!tabId) return this.getActiveId(parentSessionId)
    const bound = this.data.tabBindings[tabId]
    if (bound && list.some(r => r.id === bound)) return bound
    // If this is the very first tab opened for a parent that already has unbound
    // side chats (e.g. restored from earlier version), claim the first unbound one.
    const claimedIds = new Set(Object.values(this.data.tabBindings))
    const unclaimed = list.find(r => !claimedIds.has(r.id))
    if (unclaimed) {
      this.data.tabBindings[tabId] = unclaimed.id
      this.saveToDisk()
      return unclaimed.id
    }
    return null
  }

  getBySideChatId(sideSessionId: string): SideChatRecord | undefined {
    return this.bySideId.get(sideSessionId)
  }

  create(params: {
    parentSessionId: string
    sideSessionId: string
    tabId?: string
    title?: string
    withContext?: boolean
  }): SideChatRecord {
    const existing = this.bySideId.get(params.sideSessionId)
    if (existing) {
      this.data.activeByParent[existing.parentSessionId] = existing.id
      if (params.tabId) this.data.tabBindings[params.tabId] = existing.id
      this.saveToDisk()
      return existing
    }

    const list = this.data.byParent[params.parentSessionId] ?? []
    const now = Date.now()
    const defaultTitle = `Side Chat #${list.length + 1}`
    const record: SideChatRecord = {
      id: params.sideSessionId,
      parentSessionId: params.parentSessionId,
      title: params.title?.trim() || defaultTitle,
      withContext: params.withContext ?? true,
      createdAt: now,
      updatedAt: now,
    }

    this.data.byParent[params.parentSessionId] = [record, ...list]
    this.data.activeByParent[params.parentSessionId] = record.id
    if (params.tabId) this.data.tabBindings[params.tabId] = record.id
    this.bySideId.set(record.id, record)
    this.saveToDisk()
    return record
  }

  update(
    sideSessionId: string,
    patch: { withContext?: boolean; title?: string; setActive?: boolean; tabId?: string },
  ): SideChatRecord | undefined {
    const existing = this.bySideId.get(sideSessionId)
    if (!existing) return undefined

    const updated: SideChatRecord = {
      ...existing,
      withContext: patch.withContext ?? existing.withContext,
      title: patch.title !== undefined && patch.title.trim() !== '' ? patch.title.trim() : existing.title,
      updatedAt: Date.now(),
    }

    const list = this.data.byParent[existing.parentSessionId] ?? []
    this.data.byParent[existing.parentSessionId] = list.map(r => (r.id === sideSessionId ? updated : r))
    if (patch.setActive) {
      this.data.activeByParent[existing.parentSessionId] = updated.id
    }
    if (patch.tabId) {
      this.data.tabBindings[patch.tabId] = updated.id
    }
    this.bySideId.set(updated.id, updated)
    this.saveToDisk()
    return updated
  }

  remove(sideSessionId: string): { parentSessionId: string; sessions: readonly SideChatRecord[]; activeId: string | null } | undefined {
    const existing = this.bySideId.get(sideSessionId)
    if (!existing) return undefined

    const parentId = existing.parentSessionId
    const nextList = (this.data.byParent[parentId] ?? []).filter(r => r.id !== sideSessionId)
    for (const [tId, sId] of Object.entries(this.data.tabBindings)) {
      if (sId === sideSessionId) delete this.data.tabBindings[tId]
    }
    if (nextList.length === 0) {
      delete this.data.byParent[parentId]
      delete this.data.activeByParent[parentId]
    } else {
      this.data.byParent[parentId] = nextList
      if (this.data.activeByParent[parentId] === sideSessionId) {
        this.data.activeByParent[parentId] = nextList[0].id
      }
    }
    this.bySideId.delete(sideSessionId)
    this.saveToDisk()

    return {
      parentSessionId: parentId,
      sessions: nextList,
      activeId: this.getActiveId(parentId),
    }
  }
}
