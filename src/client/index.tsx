import { NS, en, zh } from './locales.ts'
import { injectSideChatStyles } from './styles.ts'
import {
  AskInSideChatSelectionAction,
  HeaderSideChatButton,
  isKnownSideChatSession,
  SideChatConversationPanel,
  SideChatGuideIcon,
  SideChatIcon,
  SideChatTab,
  SideChatTitle,
  type ClientSessionsService,
  type ClientWorkspacesService,
  type TranslateFn,
} from './SideChatTab.tsx'

export const SIDE_CHAT_ID = '@ziyu-swift/dsh-side-chat'
export const SIDE_CHAT_KIND = 'sidechat'

interface ClientContextLike {
  readonly sessions: ClientSessionsService
  readonly workspaces: ClientWorkspacesService
  readonly locale: {
    bind(namespace: string): TranslateFn
    register(namespace: string, tables: Record<string, Record<string, string>>): () => void
  }
  readonly sidebarRight: {
    commandTarget(element: unknown): unknown
    openTab(kind: string, options?: { readonly params?: Record<string, unknown> }): void
    openTabFromTarget(kind: string, target: unknown): void
  }
  readonly sidebarRightTabs: {
    register(definition: Record<string, unknown>): () => void
  }
  readonly slots: {
    inject(slotName: string, fn: () => () => void): () => void
    register(options: Record<string, unknown>, component: unknown): () => void
  }
  inject(services: readonly string[], fn: (scope: Record<string, any>) => void): void
  effect(fn: () => void | (() => void), label?: string): void
}

export const inject = ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs', 'sessions', 'workspaces'] as const

export function apply(ctx: ClientContextLike): void {
  injectSideChatStyles()

  const t = ctx.locale.bind(NS)

  ctx.effect(
    () => ctx.locale.register(NS, { zh, en }),
    'dsh-plugin-side-chat: locales',
  )

  ctx.inject(['shortcuts'], (scope) => {
    scope.effect(() => scope.shortcuts.register({
      id: 'sidechat.open',
      label: () => t('shortcut.label'),
      aliases: ['side chat', 'sidechat', '侧边对话'],
      defaults: {
        'desktop:macos': { code: 'KeyS', modifiers: ['primary', 'alt'] },
        'desktop:windows': { code: 'KeyS', modifiers: ['primary', 'alt'] },
        'desktop:linux': { code: 'KeyS', modifiers: ['primary', 'alt'] },
        'web:macos': { code: 'KeyS', modifiers: ['primary', 'alt'] },
        'web:windows': { code: 'KeyS', modifiers: ['primary', 'alt'] },
      },
      regions: ['page', 'editable', 'terminal'],
      modals: [],
      resolve: ({ target: element }: { target: unknown }) => {
        const target = ctx.sidebarRight.commandTarget(element)
        if (target === undefined) {
          return { status: 'blocked', reason: t('shortcut.noSession') }
        }
        return {
          status: 'handled',
          run: () => {
            ctx.sidebarRight.openTabFromTarget(SIDE_CHAT_KIND, target)
          },
        }
      },
    }), 'dsh-plugin-side-chat: shortcut')
  })

  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: SIDE_CHAT_ID,
    kind: SIDE_CHAT_KIND,
    multiple: true,
    priority: 'extension',
    keepMounted: true,
    title: () => t('tab.title'),
    guide: [{
      id: 'open',
      commandId: 'sidechat.open',
      order: 15,
      title: () => t('guide.title'),
      description: () => t('guide.description'),
      icon: SideChatGuideIcon,
    }],
  }), 'dsh-plugin-side-chat: tab type')

  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab',
    key: SIDE_CHAT_ID,
    locale: NS,
    children: {
      'side-chat.conversation': { kind: 'single', scope: 'session' },
    },
    inject: () => ({
      sessions: ctx.sessions,
      workspaces: ctx.workspaces,
    }),
  }, SideChatTab)), 'dsh-plugin-side-chat: tab body')

  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab.title',
    key: SIDE_CHAT_ID,
    locale: NS,
  }, SideChatTitle)), 'dsh-plugin-side-chat: tab title')

  ctx.inject(['commandUi'], (scope) => {
    scope.effect(() => scope.commandUi.register({
      name: 'side',
      label: () => t('command.side.label'),
      description: () => t('command.side.description'),
      icon: SideChatIcon,
      available: (session: { sessionId: string }) => !isKnownSideChatSession(session.sessionId),
      ui: {
        kind: 'action',
        run: () => {
          ctx.sidebarRight.openTab(SIDE_CHAT_KIND)
        },
      },
    }), 'dsh-plugin-side-chat: /side command')

    scope.effect(() => scope.commandUi.register({
      name: 'btw',
      label: () => t('command.btw.label'),
      description: () => t('command.btw.description'),
      icon: SideChatIcon,
      available: (session: { sessionId: string }) => !isKnownSideChatSession(session.sessionId),
      ui: {
        kind: 'action',
        run: () => {
          ctx.sidebarRight.openTab(SIDE_CHAT_KIND)
        },
      },
    }), 'dsh-plugin-side-chat: /btw command')
  })

  ctx.effect(() => ctx.slots.inject('side-chat.conversation', () => ctx.slots.register({
    name: 'side-chat.conversation',
    locale: NS,
  }, SideChatConversationPanel)), 'dsh-plugin-side-chat: conversation panel')

  ctx.effect(() => ctx.slots.inject('conversation.session.header.utilities', () => ctx.slots.register({
    name: 'conversation.session.header.utilities',
    id: 'open-side-chat',
    locale: NS,
    inject: () => ({
      sidebarRight: ctx.sidebarRight,
    }),
  }, HeaderSideChatButton)), 'dsh-plugin-side-chat: header button')

  ctx.effect(() => ctx.slots.inject('conversation.chat.selection-actions', () => ctx.slots.register({
    name: 'conversation.chat.selection-actions',
    id: 'ask-in-side-chat',
    locale: NS,
    inject: () => ({
      sidebarRight: ctx.sidebarRight,
    }),
  }, AskInSideChatSelectionAction)), 'dsh-plugin-side-chat: selection action')
}
