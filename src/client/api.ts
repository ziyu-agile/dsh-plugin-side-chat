import type {
  CreateSideChatRequest,
  ListSideChatsResponse,
  ParentContextSummary,
  RefreshContextResponse,
  SideChatRecord,
  UpdateSideChatRequest,
} from '../shared/types.ts'

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    credentials: 'same-origin',
    ...init,
    headers: {
      'content-type': 'application/json',
      ...(init?.headers ?? {}),
    },
  })
  const text = await response.text()
  const parsed = text ? JSON.parse(text) : {}
  if (!response.ok) {
    const msg = typeof parsed?.error === 'string' ? parsed.error : `HTTP ${response.status}`
    throw new Error(msg)
  }
  return parsed as T
}

export function listSideChats(
  parentSessionId: string,
  tabId?: string,
  signal?: AbortSignal,
): Promise<ListSideChatsResponse> {
  const query = new URLSearchParams({ parent: parentSessionId })
  if (tabId) query.set('tabId', tabId)
  return requestJson<ListSideChatsResponse>(`/api/side-chat/sessions?${query}`, {
    method: 'GET',
    signal,
  })
}

export function registerSideChat(
  body: CreateSideChatRequest,
  signal?: AbortSignal,
): Promise<{
  readonly record: SideChatRecord
  readonly sessions: readonly SideChatRecord[]
  readonly activeId: string | null
  readonly parentSummary: ParentContextSummary
}> {
  return requestJson('/api/side-chat/sessions', {
    method: 'POST',
    body: JSON.stringify(body),
    signal,
  })
}

export function updateSideChat(
  sideSessionId: string,
  body: UpdateSideChatRequest,
  signal?: AbortSignal,
): Promise<{
  readonly record: SideChatRecord
  readonly sessions: readonly SideChatRecord[]
  readonly activeId: string | null
  readonly parentSummary: ParentContextSummary
}> {
  return requestJson(`/api/side-chat/sessions/${encodeURIComponent(sideSessionId)}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
    signal,
  })
}

export function deleteSideChat(
  sideSessionId: string,
  signal?: AbortSignal,
): Promise<{
  readonly ok: true
  readonly parentSessionId: string
  readonly sessions: readonly SideChatRecord[]
  readonly activeId: string | null
}> {
  return requestJson(`/api/side-chat/sessions/${encodeURIComponent(sideSessionId)}`, {
    method: 'DELETE',
    signal,
  })
}

export function refreshParentContext(
  parentSessionId: string,
  signal?: AbortSignal,
): Promise<RefreshContextResponse> {
  return requestJson('/api/side-chat/refresh-context', {
    method: 'POST',
    body: JSON.stringify({ parentSessionId }),
    signal,
  })
}
