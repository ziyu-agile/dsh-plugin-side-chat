# dsh-plugin-side-chat

> Right-sidebar **Side Chat** plugin for [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) — spin up independent, full-capability Agent chats right next to your main conversation with read-only main session context and zero context pollution.

为 **DeepSeek Harness (DSH)** Web 端打造的右侧边栏 **Side Chat（侧边对话）** 插件：在主会话旁随时开启多个独立、具备完整工具调用能力的 Agent 侧边对话，自动带入主会话只读上下文，完全不污染主会话记录。

---

## Screenshots / 产品截图

### Ask in Side Chat — 划词一键追问

Select any text in the main conversation to reveal **Ask in Side Chat** right next to **Quote text**. Clicking it opens a Side Chat tab in the Right Sidebar and automatically inserts the selected excerpt as a native Quote in the composer.

在主会话中选中任意文字，划词浮条会在 **Quote** 右侧显示 **Ask in Side Chat / 在侧边对话中提问**；点击后自动打开右侧边栏 Side Chat 并将选中内容以原生引用插入输入框。

![Ask in Side Chat](docs/assets/ask-in-side-chat.png)

### New Side Chat — 多标签独立侧边对话

Open one or multiple independent Side Chat tabs from the Right Sidebar `+` / Start screen or via `⌥⌘S` (`Ctrl+Alt+S` on Windows/Linux). Each tab inherits the main session's workspace automatically and persists per main session across reloads.

通过右侧边栏 `+` 启动页或快捷键 `⌥⌘S`（Windows/Linux 为 `Ctrl+Alt+S`）可同时开启多个独立 Side Chat Tab，自动继承主会话所属项目 Workspace，刷新页面不丢失。

![New Side Chat](docs/assets/new-side-chat.png)

---

## Features / 核心特性

- **Full Independent Agent（完整独立 Agent）** — Reuses DSH's native Session, Agent loop, and embedded Conversation UI (`conversation.content`) with streaming markdown, reasoning blocks, tool execution, and approvals.
- **Read-Only Main Session Context（只读主会话上下文）** — Dynamically injects a bounded read-only digest of the main conversation into the Side Chat Agent via `ctx.systemPrompt.context`, without ever writing to or mutating the main session.
- **Ask in Side Chat（主会话划词追问）** — Integrates with DSH's `conversation.chat.selection-actions` slot to add an **Ask in Side Chat** button next to **Quote** (shown only in the main conversation).
- **Multi-Tab & Workspace-Scoped（多标签 & 按项目隔离）** — Supports multiple concurrent Side Chat tabs per main session (`multiple: true`), auto-inherits the main session's workspace, and isolates Side Chat links strictly by `parentSessionId` (persisted in `$DSH_HOME/side-chat-links.json`).
- **Zero Extra Chrome（极简原生体验）** — Clean full-height embedded chat directly under DSH's native Right Sidebar tab strip, styled with DSH's `--dsw-*` design tokens for light and dark themes.

---

## Quick Start / 一键安装

### Option 1: One-click install via DSH CLI (Recommended / 推荐)

Install directly from GitHub into your `web` profile (prebuilt `lib/` is included, no build approval needed):

```bash
dsh plugin --profile web add github:ziyu-agile/dsh-plugin-side-chat
dsh web
```

To uninstall:

```bash
dsh plugin --profile web remove dsh-plugin-side-chat
```

### Option 2: Local Development (`--patch`)

```bash
git clone https://github.com/ziyu-agile/dsh-plugin-side-chat.git
cd dsh-plugin-side-chat
pnpm install
pnpm run build
dsh plugin --profile web add .
dsh web
```

Open the printed DSH Web URL:
- Click **`+`** in the Right Sidebar → **Side Chat** (or press `⌥⌘S` / `Ctrl+Alt+S`) to open a new Side Chat tab.
- Select any text in the main conversation and click **Ask in Side Chat** to quote and ask about it in a Side Chat tab.

---

## Architecture / 架构概览

```text
dsh-plugin-side-chat
├── src/index.ts                # Host Cordis plugin:
│                               #   - ctx.systemPrompt.context ('side-chat:parent-context')
│                               #   - ctx.webServer.register ('/api/side-chat', auth: 'required')
├── src/host/store.ts           # Atomic JSON store (parentSessionId -> SideChatRecord[], tabBindings)
├── src/host/context-digest.ts  # Read-only bounded transcript extractor from parent SessionEvents
├── src/client/index.tsx        # Web Client Cordis plugin:
│                               #   - ctx.sidebarRightTabs.register (kind: 'sidechat', multiple: true)
│                               #   - sidebar.right.pane.tab / tab.title / side-chat.conversation
│                               #   - conversation.chat.selection-actions ('ask-in-side-chat')
│                               #   - Keyboard shortcut (sidechat.open)
├── src/client/SideChatTab.tsx  # SideChatTab, SideChatTitle, SideChatConversationPanel, AskInSideChatSelectionAction
├── scripts/build.mjs           # esbuild dual build (Node ESM lib/index.js + DSH __ModuleLoader__ lib/client.js)
└── tests/side-chat.test.mjs    # Node built-in test suite
```

---

## Development & Testing / 开发与测试

```bash
# Typecheck
pnpm run typecheck

# Build lib/index.js and lib/client.js
pnpm run build

# Run unit & Host API integration tests
pnpm test
```

## License

[MIT](LICENSE)
