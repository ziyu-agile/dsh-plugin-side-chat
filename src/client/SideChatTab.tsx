import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  deleteSideChat,
  listSideChats,
  registerSideChat,
} from './api.ts'
import type { SideChatLocaleKey } from './locales.ts'
import type { SideChatRecord } from '../shared/types.ts'

export interface ClientSessionReference {
  readonly sessionId: string
  readonly ready: Promise<unknown>
  release(): void
}

export interface ClientSessionSummary {
  readonly id?: string
  readonly sessionId?: string
  readonly title?: string
  readonly cwd?: string
  readonly blank?: boolean
  readonly agentPreset?: string
}

export interface ClientWorkspacesService {
  readonly list: {
    getSnapshot(): {
      readonly phase?: string
      readonly items: readonly {
        readonly workspaceId: string
        readonly path: string
        readonly sessionIds: readonly string[]
      }[]
    }
  }
}

export interface ClientSessionsService {
  readonly list: {
    getSnapshot(): {
      readonly phase?: string
      readonly byId: Record<string, ClientSessionSummary | undefined>
    }
  }
  create(opts?: { workspaceId?: string; cwd?: string; agentPreset?: string }): Promise<string>
  refresh(): Promise<void>
  retain(
    target: string,
    options: {
      readonly source: string
      readonly facets?: Readonly<Record<string, boolean>>
      readonly signal?: AbortSignal
    },
  ): ClientSessionReference
}

export type TranslateFn = (key: SideChatLocaleKey, params?: Record<string, string | number>) => string

export function SideChatIcon({ size = 15, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2.5 3.5C2.5 2.67157 3.17157 2 4 2H12C12.8284 2 13.5 2.67157 13.5 3.5V9.5C13.5 10.3284 12.8284 11 12 11H6.2L3.3 13.4C2.96 13.68 2.5 13.44 2.5 13V3.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 5.75H10.5M5.5 8H8.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SideChatPlusIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 4.25C3 3.2835 3.7835 2.5 4.75 2.5H13.25C14.2165 2.5 15 3.2835 15 4.25V10.75C15 11.7165 14.2165 12.5 13.25 12.5H6.85L3.85 15C3.48 15.3 3 15.04 3 14.58V4.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M6.25 6.5H11.75M6.25 9H9.25M12.25 7.75V10.75M10.75 9.25H13.75"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SideChatGuideIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="4" y="6" width="28" height="20" rx="5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 26L8 31V26" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M11 13.5H25M11 18.5H20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

/** Fixed Chat view inside the embedded Side Chat Conversation. */
export function FixedChatConversationView(props: {
  renderSlot: (name: string, ownerProps: Record<string, unknown>) => React.ReactNode
}) {
  return <>{props.renderSlot('conversation.session', { view: 'chat' })}</>
}

/** Lightweight reactive store mapping Right Sidebar tabId -> live Side Chat title. */
const tabTitleMap = new Map<string, string>()
const tabTitleListeners = new Set<() => void>()

/** Tracks active Side Chat session IDs so main-chat actions only appear in the main conversation. */
const knownSideChatSessionIds = new Set<string>()

export function isKnownSideChatSession(sessionId: string): boolean {
  return knownSideChatSessionIds.has(sessionId)
}

export interface HeaderSideChatButtonProps {
  sessionId: string
  sidebarRight: {
    openTab(kind: string, options?: { readonly params?: Record<string, unknown> }): void
  }
  t: TranslateFn
}

/** Quick-open Side Chat button in the main conversation header utility bar. */
export function HeaderSideChatButton({ sessionId, sidebarRight, t }: HeaderSideChatButtonProps) {
  if (knownSideChatSessionIds.has(sessionId)) return null
  const label = t('header.openTip')
  return (
    <button
      type="button"
      className="dsh-sidechat-header-btn"
      title={label}
      aria-label={label}
      data-header-open-side-chat=""
      onClick={() => {
        sidebarRight.openTab('sidechat')
      }}
    >
      <SideChatPlusIcon size={16} />
    </button>
  )
}

export interface AskInSideChatSelectionActionProps {
  sessionId: string
  readText: () => string | null
  clearSelection: () => void
  dismiss: () => void
  sidebarRight: {
    openTab(kind: string, options?: { readonly params?: Record<string, unknown> }): void
  }
  t: TranslateFn
}

/** Secondary selection-pill action rendered next to "Quote" in the main conversation. */
export function AskInSideChatSelectionAction({
  sessionId,
  readText,
  clearSelection,
  dismiss,
  sidebarRight,
  t,
}: AskInSideChatSelectionActionProps) {
  if (knownSideChatSessionIds.has(sessionId)) return null
  const label = t('selection.askInSideChat')
  return (
    <button
      type="button"
      className="dsh-sidechat-selection-action"
      aria-label={label}
      data-ask-in-side-chat=""
      onPointerDown={(event) => { event.preventDefault() }}
      onClick={() => {
        const text = readText()
        if (text === null) {
          dismiss()
          return
        }
        clearSelection()
        dismiss()
        sidebarRight.openTab('sidechat', { params: { quote: text } })
      }}
    >
      {label}
    </button>
  )
}

function setTabDisplayTitle(tabId: string, title: string | undefined): void {
  const prev = tabTitleMap.get(tabId)
  if (title === undefined) {
    if (prev === undefined) return
    tabTitleMap.delete(tabId)
  } else {
    if (prev === title) return
    tabTitleMap.set(tabId, title)
  }
  for (const listener of tabTitleListeners) listener()
}

function subscribeTabTitles(listener: () => void): () => void {
  tabTitleListeners.add(listener)
  return () => { tabTitleListeners.delete(listener) }
}

/** Child-Session Conversation panel rendered inside <SessionProvider>. */
export function SideChatConversationPanel(props: {
  sessionId: string
  pendingQuote?: string | null
  onQuoteConsumed?: () => void
  inputActions?: {
    insertQuote(text: string): boolean
  }
  t: TranslateFn
  useSession: <T>(selector: (value: {
    blank: boolean
    awaitingFirstTurn: boolean
    running: boolean
    promptAttempted: boolean
    openState: string
  }) => T) => T
  useConversation: <T>(selector: (value: { activeTargets: ReadonlySet<unknown> }) => T) => T
  useSessions: <T>(selector: (state: { byId: Record<string, ClientSessionSummary | undefined> }) => T) => T
  renderFactorySlot: (
    name: string,
    ownerProps: Record<string, unknown>,
    options?: Record<string, unknown>,
  ) => React.ReactNode
}) {
  const {
    sessionId, pendingQuote, onQuoteConsumed, inputActions, t,
    useSession, useConversation, useSessions, renderFactorySlot,
  } = props
  const session = useSession(value => value)
  const conversation = useConversation(value => value)
  const active = conversation.activeTargets.size > 0
    || (!session.blank && !session.awaitingFirstTurn)
    || session.running
  const shellPhase = active ? 'active' : session.promptAttempted ? 'engaging' : 'blank'
  const summaryBlank = useSessions(state => state.byId[sessionId]?.blank)
  const settling = shellPhase === 'blank' && session.openState === 'loading' && summaryBlank !== true
  const showEmpty = shellPhase === 'blank' && !settling
  // Always keep `hero: false` so Side Chat skips the "Choose workspace" hero banner
  // and immediately shows a clean chat surface with the main session's workspace inherited.
  const phase = settling ? 'settling' : 'active'

  useEffect(() => {
    if (!pendingQuote || !inputActions || settling) return
    let cancelled = false
    let attempts = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    const tryInsert = () => {
      if (cancelled) return
      if (inputActions.insertQuote(pendingQuote)) {
        onQuoteConsumed?.()
        return
      }
      attempts += 1
      if (attempts < 20) {
        timer = setTimeout(tryInsert, 60)
      }
    }

    // Wait one tick for the embedded composer DraftEditor to mount
    timer = setTimeout(tryInsert, 30)
    return () => {
      cancelled = true
      if (timer !== undefined) clearTimeout(timer)
    }
  }, [pendingQuote, inputActions, settling, onQuoteConsumed])

  return (
    <>
      {showEmpty && (
        <div className="dsh-sidechat-empty-overlay" data-side-chat-empty="">
          <SideChatPlusIcon size={24} className="dsh-sidechat-empty-icon" />
          <p className="dsh-sidechat-empty-headline">{t('empty.headline')}</p>
          <p className="dsh-sidechat-empty-sub">{t('empty.sub')}</p>
        </div>
      )}
      {renderFactorySlot('conversation.content', {
        variant: 'embedded',
        phase,
        hero: false,
        onWorkspaceSelected: async () => {},
      }, {
        slots: { views: FixedChatConversationView },
      })}
    </>
  )
}

export interface SideChatTabProps {
  sessionId: string
  sessions: ClientSessionsService
  workspaces?: ClientWorkspacesService
  SessionProvider: React.ComponentType<{ session: ClientSessionReference; children?: React.ReactNode }>
  renderSlot: (name: string, ownerProps: Record<string, unknown>) => React.ReactNode
  useSessions: <T>(selector: (state: { byId: Record<string, ClientSessionSummary | undefined> }) => T) => T
  useTabInfo: () => {
    tab: {
      id: string
      title: string
      signal: AbortSignal
      navigation?: {
        revision: number
        params?: { readonly quote?: string }
      }
      actions?: {
        openTab?: (kind: string, options?: Record<string, unknown>) => void
        close?: () => void
      }
    }
  }
  t: TranslateFn
}

export function SideChatTitle({ useTabInfo, t }: {
  useTabInfo: () => { tab: { id: string; title: string } }
  t: TranslateFn
}) {
  const { tab } = useTabInfo()
  const dynamicTitle = useSyncExternalStore(
    subscribeTabTitles,
    () => tabTitleMap.get(tab.id),
    () => undefined,
  )
  return (
    <>
      <SideChatIcon size={14} className="dsh-sidechat-title-icon" />
      {dynamicTitle || t('tab.title') || tab.title}
    </>
  )
}

export function SideChatTab({
  sessionId: parentSessionId,
  sessions,
  workspaces,
  SessionProvider,
  renderSlot,
  useSessions,
  useTabInfo,
  t,
}: SideChatTabProps) {
  const { tab } = useTabInfo()
  const tabId = tab.id
  const [records, setRecords] = useState<readonly SideChatRecord[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [retainedRef, setRetainedRef] = useState<ClientSessionReference | null>(null)
  const [pendingQuote, setPendingQuote] = useState<string | null>(null)
  const lastConsumedNavRevRef = useRef<number>(-1)

  const navRevision = tab.navigation?.revision ?? 0
  const navQuote = tab.navigation?.params?.quote

  useEffect(() => {
    if (navQuote && navRevision !== lastConsumedNavRevRef.current) {
      lastConsumedNavRevRef.current = navRevision
      setPendingQuote(navQuote)
    }
  }, [navQuote, navRevision])

  const handleQuoteConsumed = useCallback(() => {
    setPendingQuote(null)
  }, [])

  const sessionMap = useSessions(state => state.byId)
  const parentSummaryMeta = sessionMap[parentSessionId]
  const autoCreatedRef = useRef<string | null>(null)

  const createNewSideChat = useCallback(async (withContext: boolean) => {
    setCreating(true)
    setError(null)
    try {
      const parentMeta = sessions.list.getSnapshot().byId[parentSessionId]
      const workspaceItems = workspaces?.list.getSnapshot().items ?? []
      const matchedWorkspace = workspaceItems.find(item => item.sessionIds.includes(parentSessionId))
        ?? (parentMeta?.cwd ? workspaceItems.find(item => item.path === parentMeta.cwd) : undefined)
      const sideSessionId = await sessions.create({
        ...(matchedWorkspace ? { workspaceId: matchedWorkspace.workspaceId } : {}),
        ...(!matchedWorkspace && parentMeta?.cwd ? { cwd: parentMeta.cwd } : {}),
        ...(parentMeta?.agentPreset ? { agentPreset: parentMeta.agentPreset } : {}),
      })
      const created = await registerSideChat({
        parentSessionId,
        sideSessionId,
        tabId,
        withContext,
      })
      setRecords(created.sessions)
      knownSideChatSessionIds.add(created.record.id)
      setActiveId(created.record.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setCreating(false)
    }
  }, [parentSessionId, tabId, sessions, workspaces])

  const loadForParent = useCallback(async (signal?: AbortSignal) => {
    setLoading(true)
    setError(null)
    try {
      const res = await listSideChats(parentSessionId, tabId, signal)
      if (signal?.aborted) return
      setRecords(res.sessions)
      for (const rec of res.sessions) knownSideChatSessionIds.add(rec.id)
      setActiveId(res.boundId)

      // Auto-create a fresh Side Chat for this tab if it has no bound session yet
      const autoKey = `${parentSessionId}:${tabId}`
      if (res.boundId === null && autoCreatedRef.current !== autoKey) {
        autoCreatedRef.current = autoKey
        await createNewSideChat(true)
      }
    } catch (err) {
      if (signal?.aborted) return
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }, [parentSessionId, tabId, createNewSideChat])

  useEffect(() => {
    const controller = new AbortController()
    void loadForParent(controller.signal)
    return () => {
      controller.abort()
    }
  }, [loadForParent])

  // Retain the active Side Chat session reference for <SessionProvider>
  useEffect(() => {
    if (!activeId) {
      setRetainedRef(null)
      return
    }

    let cancelled = false
    let currentRef: ClientSessionReference | null = null
    const controller = new AbortController()

    async function acquire(targetId: string) {
      try {
        let known = sessions.list.getSnapshot().byId[targetId] !== undefined
        if (!known) {
          await sessions.refresh()
          if (cancelled) return
          known = sessions.list.getSnapshot().byId[targetId] !== undefined
        }
        if (!known) {
          // Persisted session file was removed externally; prune stale link
          const cleaned = await deleteSideChat(targetId, controller.signal)
          if (cancelled) return
          setRecords(cleaned.sessions)
          setActiveId(cleaned.activeId)
          setRetainedRef(null)
          return
        }
        const ref = sessions.retain(targetId, {
          source: 'sideChat',
          facets: { conversation: true },
          signal: controller.signal,
        })
        if (cancelled) {
          ref.release()
          return
        }
        currentRef = ref
        setRetainedRef(ref)
      } catch (err) {
        if (cancelled) return
        setError(err instanceof Error ? err.message : String(err))
        setRetainedRef(null)
      }
    }

    void acquire(activeId)

    return () => {
      cancelled = true
      controller.abort()
      if (currentRef) {
        currentRef.release()
        currentRef = null
      }
      setRetainedRef(prev => (prev?.sessionId === activeId ? null : prev))
    }
  }, [activeId, sessions])

  const activeRecord = records.find(r => r.id === activeId) ?? null
  const activeDisplayTitle = activeRecord
    ? ((sessionMap[activeRecord.id]?.title?.trim()) || activeRecord.title)
    : t('tab.title')

  useEffect(() => {
    if (!activeRecord) {
      setTabDisplayTitle(tabId, undefined)
      return
    }
    setTabDisplayTitle(tabId, activeDisplayTitle)
  }, [tabId, activeRecord, activeDisplayTitle])

  return (
    <div className="dsh-sidechat-root" data-side-chat="" data-parent-session={parentSessionId}>
      <div className="dsh-sidechat-body">
        {error && (
          <div className="dsh-sidechat-placeholder" role="alert">
            <p className="dsh-sidechat-error">{t('state.error', { message: error })}</p>
            <button
              type="button"
              className="dsh-sidechat-btn"
              onClick={() => { void loadForParent() }}
            >
              {t('state.retry')}
            </button>
          </div>
        )}

        {!error && (loading || creating) && !retainedRef && (
          <div className="dsh-sidechat-placeholder">
            <span>{t(creating ? 'state.creating' : 'state.loading')}</span>
          </div>
        )}

        {!error && !loading && !creating && !activeRecord && (
          <div className="dsh-sidechat-placeholder">
            <SideChatGuideIcon />
            <p className="dsh-sidechat-placeholder-title">{t('state.empty')}</p>
            <p className="dsh-sidechat-placeholder-hint">
              {t('state.emptyHint')}
              {parentSummaryMeta?.title ? ` (${parentSummaryMeta.title})` : ''}
            </p>
            <div className="dsh-sidechat-actions">
              <button
                type="button"
                className="dsh-sidechat-btn dsh-sidechat-btn-primary"
                onClick={() => { void createNewSideChat(true) }}
              >
                {t('state.startWithContext')}
              </button>
              <button
                type="button"
                className="dsh-sidechat-btn"
                onClick={() => { void createNewSideChat(false) }}
              >
                {t('state.startFresh')}
              </button>
            </div>
          </div>
        )}

        {!error && retainedRef && (
          <SessionProvider key={retainedRef.sessionId} session={retainedRef}>
            {renderSlot('side-chat.conversation', {
              pendingQuote,
              onQuoteConsumed: handleQuoteConsumed,
            })}
          </SessionProvider>
        )}
      </div>
    </div>
  )
}
