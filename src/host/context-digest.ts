import type { ParentContextSummary } from '../shared/types.ts'

interface ContentBlockLike {
  readonly type?: string
  readonly text?: string
  readonly name?: string
}

interface SessionEventLike {
  readonly type: string
  readonly data?: Record<string, unknown>
}

interface TranscriptEntry {
  readonly role: 'User' | 'Assistant'
  readonly text: string
}

function extractTextFromBlocks(blocks: unknown): { text: string; toolNames: string[] } {
  if (!Array.isArray(blocks)) return { text: '', toolNames: [] }
  const parts: string[] = []
  const toolNames: string[] = []
  for (const item of blocks as ContentBlockLike[]) {
    if (!item || typeof item !== 'object') continue
    if (item.type === 'text' && typeof item.text === 'string' && item.text.trim() !== '') {
      parts.push(item.text.trim())
    } else if (item.type === 'tool-call' && typeof item.name === 'string') {
      toolNames.push(item.name)
    }
  }
  return { text: parts.join('\n'), toolNames }
}

/**
 * Build a read-only, bounded transcript digest from a parent session's event log.
 * Only user prompts (from human users) and committed assistant messages are included;
 * tool names are summarized concisely to keep context compact and informative.
 */
export function buildParentContextDigest(
  events: readonly SessionEventLike[],
  maxChars = 24000,
): { text: string; summary: ParentContextSummary } {
  const entries: TranscriptEntry[] = []

  for (const event of events) {
    if (!event || typeof event !== 'object') continue

    if (event.type === 'user/message' && event.data) {
      const source = event.data.source as { kind?: string } | undefined
      // Skip synthetic/injected system notices; keep real user messages
      if (source && source.kind && source.kind !== 'user') continue
      const { text } = extractTextFromBlocks(event.data.content)
      if (text) {
        entries.push({ role: 'User', text })
      }
    } else if (event.type === 'assistant/message' && event.data) {
      const message = event.data.message as { content?: unknown } | undefined
      const { text, toolNames } = extractTextFromBlocks(message?.content)
      const segments: string[] = []
      if (text) segments.push(text)
      if (toolNames.length > 0) {
        segments.push(`[Tools used: ${toolNames.join(', ')}]`)
      }
      if (segments.length > 0) {
        entries.push({ role: 'Assistant', text: segments.join('\n') })
      }
    }
  }

  if (entries.length === 0) {
    return {
      text: '',
      summary: { turnCount: 0, charCount: 0, hasContext: false },
    }
  }

  // Keep the most recent entries within maxChars budget
  const formatted: string[] = []
  let totalChars = 0
  let truncated = false

  for (let i = entries.length - 1; i >= 0; i--) {
    const entry = entries[i]
    const block = `### ${entry.role}\n${entry.text}`
    if (totalChars + block.length > maxChars && formatted.length > 0) {
      truncated = true
      break
    }
    const clipped = block.length > maxChars
      ? `${block.slice(0, maxChars)}\n... [truncated]`
      : block
    formatted.unshift(clipped)
    totalChars += clipped.length
  }

  const totalTurns = entries.filter(e => e.role === 'User').length || entries.length
  const keptTurns = formatted.filter(block => block.startsWith('### User\n')).length || formatted.length

  const header = [
    '<side_chat_main_session_context readonly="true">',
    'You are an independent Agent running inside the Right Sidebar "Side Chat" panel alongside the user\'s main conversation.',
    'Below is a READ-ONLY snapshot of the user\'s main conversation for background reference.',
    'Rules:',
    '- Answer the user\'s side questions independently and concisely.',
    '- Your replies stay inside this Side Chat and do NOT appear in or modify the main conversation.',
    '- You have full access to your own tools in the workspace when needed.',
    truncated ? `- (Showing the latest ${keptTurns} of ${totalTurns} turns from the main conversation to fit the context budget.)` : '',
    '',
    formatted.join('\n\n'),
    '</side_chat_main_session_context>',
  ].filter(line => line !== '').join('\n')

  return {
    text: header,
    summary: {
      turnCount: totalTurns,
      charCount: header.length,
      hasContext: true,
    },
  }
}
