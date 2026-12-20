export interface SideChatRecord {
  readonly id: string
  readonly parentSessionId: string
  readonly title: string
  readonly withContext: boolean
  readonly createdAt: number
  readonly updatedAt: number
}

export interface ParentContextSummary {
  readonly turnCount: number
  readonly charCount: number
  readonly hasContext: boolean
}

export interface ListSideChatsResponse {
  readonly parentSessionId: string
  readonly sessions: readonly SideChatRecord[]
  readonly activeId: string | null
  readonly boundId: string | null
  readonly parentSummary: ParentContextSummary
}

export interface CreateSideChatRequest {
  readonly parentSessionId: string
  readonly sideSessionId: string
  readonly tabId?: string
  readonly title?: string
  readonly withContext?: boolean
}

export interface UpdateSideChatRequest {
  readonly withContext?: boolean
  readonly title?: string
  readonly setActive?: boolean
  readonly tabId?: string
}

export interface RefreshContextResponse {
  readonly parentSessionId: string
  readonly parentSummary: ParentContextSummary
}
