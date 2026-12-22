import type { IncomingMessage, ServerResponse } from 'node:http'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { SideChatStore } from './host/store.ts'
import { buildParentContextDigest } from './host/context-digest.ts'
import type {
  CreateSideChatRequest,
  ListSideChatsResponse,
  ParentContextSummary,
  RefreshContextResponse,
  UpdateSideChatRequest,
} from './shared/types.ts'

export type {
  CreateSideChatRequest,
  ListSideChatsResponse,
  ParentContextSummary,
  RefreshContextResponse,
  SideChatRecord,
  UpdateSideChatRequest,
} from './shared/types.ts'

export { SideChatStore } from './host/store.ts'
export { buildParentContextDigest } from './host/context-digest.ts'

interface MinimalSession {
  readonly id: string
  snapshotEvents(): readonly { readonly type: string; readonly data?: Record<string, unknown> }[]
}

interface MinimalContext {
  readonly sessions: {
    get(id: string): MinimalSession | undefined
  }
  readonly sessionPersistence: {
    load(id: string): Promise<{ readonly events: readonly { readonly type: string; readonly data?: Record<string, unknown> }[] } | undefined>
  }
  readonly systemPrompt: {
    context(entry: {
      readonly name: string
      readonly order: number
      readonly text: (context: { readonly agent?: { readonly session: { readonly id: string } } }) => string
      readonly interpolate?: boolean
      readonly required?: boolean
    }): () => void
  }
  readonly webServer: {
    register(route: {
      readonly kind: 'exact' | 'prefix'
      readonly path: string
      readonly auth?: 'required' | 'anonymous' | 'deny'
      readonly handler: (req: IncomingMessage, res: ServerResponse, peer?: unknown) => void | Promise<void>
    }): () => void
  }
  effect(fn: () => void | (() => void), label?: string): void
}

export interface SideChatConfig {
  readonly storagePath?: string
  readonly maxContextChars?: number
}

export const name = 'side-chat'
export const inject = ['sessions', 'sessionPersistence', 'systemPrompt', 'webServer'] as const

const API_PREFIX = '/api/side-chat'
const MAX_BODY_BYTES = 64 * 1024

function defaultStoragePath(): string {
  const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(dshHome, 'side-chat-links.json')
}

async function readJsonBody<T>(req: IncomingMessage): Promise<T> {
  const chunks: Buffer[] = []
  let total = 0
  for await (const chunk of req) {
    const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk
    total += buf.length
    if (total > MAX_BODY_BYTES) {
      throw new Error('Request body too large')
    }
    chunks.push(buf)
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim()
  if (!raw) return {} as T
  return JSON.parse(raw) as T
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  })
  res.end(body)
}

export function apply(ctx: MinimalContext, config: SideChatConfig = {}): void {
  const storagePath = config.storagePath || defaultStoragePath()
  const maxContextChars = config.maxContextChars ?? 24000
  const store = new SideChatStore(storagePath)

  // Cache of cold parent session digests (loaded asynchronously via HTTP requests,
  // read synchronously during systemPrompt.context assembly). Live parent sessions
  // are always read fresh from ctx.sessions.get(parentId).
  const coldDigestCache = new Map<string, { text: string; summary: ParentContextSummary }>()

  async function resolveParentDigest(parentSessionId: string): Promise<{ text: string; summary: ParentContextSummary }> {
    const live = ctx.sessions.get(parentSessionId)
    if (live) {
      const digest = buildParentContextDigest(live.snapshotEvents(), maxContextChars)
      coldDigestCache.set(parentSessionId, digest)
      return digest
    }
    try {
      const persisted = await ctx.sessionPersistence.load(parentSessionId)
      if (persisted && Array.isArray(persisted.events)) {
        const digest = buildParentContextDigest(persisted.events, maxContextChars)
        coldDigestCache.set(parentSessionId, digest)
        return digest
      }
    } catch (error) {
      console.warn(`[side-chat] Could not load persisted parent session ${parentSessionId}:`, error)
    }
    return { text: '', summary: { turnCount: 0, charCount: 0, hasContext: false } }
  }

  function getParentDigestSync(parentSessionId: string): string {
    const live = ctx.sessions.get(parentSessionId)
    if (live) {
      const digest = buildParentContextDigest(live.snapshotEvents(), maxContextChars)
      coldDigestCache.set(parentSessionId, digest)
      return digest.text
    }
    return coldDigestCache.get(parentSessionId)?.text ?? ''
  }

  // 1. Dynamic read-only parent context injection for Side Chat sessions
  ctx.effect(() => ctx.systemPrompt.context({
    name: 'side-chat:parent-context',
    order: 900,
    interpolate: false,
    required: true,
    text: (assembleCtx) => {
      const sessionId = assembleCtx.agent?.session?.id
      if (!sessionId) return ''
      const record = store.getBySideChatId(sessionId)
      if (!record || !record.withContext) return ''
      return getParentDigestSync(record.parentSessionId)
    },
  }), 'side-chat: parent context provider')

  // 2. Authenticated HTTP API under /api/side-chat
  // `auth: 'required'` delegates Host/Origin & signed browser cookie verification to DSH WebServer (>=0.2.3),
  // and we fail closed if `peer` is absent.
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: API_PREFIX,
    auth: 'required',
    handler: async (req, res, peer) => {
      if (peer === undefined) {
        sendJson(res, 401, { error: 'Unauthorized' })
        return
      }
      const method = (req.method || 'GET').toUpperCase()
      const url = new URL(req.url || '/', 'http://localhost')
      const subPath = url.pathname.slice(API_PREFIX.length) || '/'

      try {
        // GET /api/side-chat/sessions?parent=<id>&tabId=<tabId>
        if (method === 'GET' && subPath === '/sessions') {
          const parentSessionId = url.searchParams.get('parent')?.trim()
          if (!parentSessionId) {
            sendJson(res, 400, { error: 'Missing required query parameter: parent' })
            return
          }
          const tabId = url.searchParams.get('tabId')?.trim() || undefined
          const { summary } = await resolveParentDigest(parentSessionId)
          const payload: ListSideChatsResponse = {
            parentSessionId,
            sessions: store.listByParent(parentSessionId),
            activeId: store.getActiveId(parentSessionId),
            boundId: store.getBoundId(parentSessionId, tabId),
            parentSummary: summary,
          }
          sendJson(res, 200, payload)
          return
        }

        // POST /api/side-chat/sessions
        if (method === 'POST' && subPath === '/sessions') {
          const body = await readJsonBody<CreateSideChatRequest>(req)
          if (!body.parentSessionId || !body.sideSessionId) {
            sendJson(res, 400, { error: 'parentSessionId and sideSessionId are required' })
            return
          }
          const record = store.create({
            parentSessionId: body.parentSessionId,
            sideSessionId: body.sideSessionId,
            tabId: body.tabId,
            title: body.title,
            withContext: body.withContext,
          })
          const { summary } = await resolveParentDigest(body.parentSessionId)
          sendJson(res, 201, {
            record,
            sessions: store.listByParent(body.parentSessionId),
            activeId: store.getActiveId(body.parentSessionId),
            boundId: record.id,
            parentSummary: summary,
          })
          return
        }

        // POST /api/side-chat/refresh-context
        if (method === 'POST' && subPath === '/refresh-context') {
          const body = await readJsonBody<{ parentSessionId?: string }>(req)
          if (!body.parentSessionId) {
            sendJson(res, 400, { error: 'parentSessionId is required' })
            return
          }
          const { summary } = await resolveParentDigest(body.parentSessionId)
          const payload: RefreshContextResponse = {
            parentSessionId: body.parentSessionId,
            parentSummary: summary,
          }
          sendJson(res, 200, payload)
          return
        }

        // PATCH /api/side-chat/sessions/:id
        const sessionMatch = subPath.match(/^\/sessions\/([^/]+)$/)
        if (sessionMatch) {
          const sideSessionId = decodeURIComponent(sessionMatch[1])
          if (method === 'PATCH') {
            const body = await readJsonBody<UpdateSideChatRequest>(req)
            const record = store.update(sideSessionId, body)
            if (!record) {
              sendJson(res, 404, { error: `Side chat not found: ${sideSessionId}` })
              return
            }
            const { summary } = await resolveParentDigest(record.parentSessionId)
            sendJson(res, 200, {
              record,
              sessions: store.listByParent(record.parentSessionId),
              activeId: store.getActiveId(record.parentSessionId),
              parentSummary: summary,
            })
            return
          }

          if (method === 'DELETE') {
            const removed = store.remove(sideSessionId)
            if (!removed) {
              sendJson(res, 404, { error: `Side chat not found: ${sideSessionId}` })
              return
            }
            sendJson(res, 200, { ok: true, ...removed })
            return
          }
        }

        sendJson(res, 404, { error: `Unknown route: ${method} ${subPath}` })
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error)
        console.error('[side-chat] Route error:', error)
        sendJson(res, 500, { error: message })
      }
    },
  }), 'side-chat: HTTP API')

  console.log(`[side-chat] Plugin loaded (store: ${storagePath})`)
}
