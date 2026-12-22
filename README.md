<div align="center">
  <img src="https://raw.githubusercontent.com/ziyu-agile/dsh-plugin-side-chat/main/docs/assets/icon.svg" alt="dsh-plugin-side-chat" width="64" height="64" />
  <h1>dsh-plugin-side-chat</h1>
  <p>
    <strong>Side Chat for DeepSeek Harness (DSH)</strong><br />
    Spin up independent Agent chats in the right sidebar with read-only main session context &amp; one-click <em>Ask in Side Chat</em> — zero pollution to your main conversation.
  </p>
  <p>
    <strong>English</strong> | <a href="https://github.com/ziyu-agile/dsh-plugin-side-chat/blob/main/README.zh.md">中文</a>
  </p>
  <p>
    <a href="https://github.com/ziyu-agile/dsh-plugin-side-chat/releases"><img src="https://img.shields.io/github/v/release/ziyu-agile/dsh-plugin-side-chat?style=flat-square&color=4d6bfe" alt="Release" /></a>
    <img src="https://img.shields.io/badge/DSH-%3E%3D0.2.3%20%3C0.3.0-1f2329?style=flat-square" alt="DSH Compatibility" />
    <img src="https://img.shields.io/github/license/ziyu-agile/dsh-plugin-side-chat?style=flat-square" alt="License" />
  </p>
</div>

---

## Quick Install

```bash
# Via npm (recommended)
dsh plugin --profile web add @ziyu-swift/dsh-side-chat

# Or directly from GitHub
dsh plugin --profile web add github:ziyu-agile/dsh-plugin-side-chat

dsh web
```

To uninstall:

```bash
dsh plugin --profile web remove @ziyu-swift/dsh-side-chat
```

---

## Showcase

### 1. Select text in main chat → `Ask in Side Chat`

Highlight any phrase in the main conversation and click **Ask in Side Chat** next to **Quote text**. A dedicated Side Chat tab opens on the right with the selected excerpt automatically inserted as a native blue quote in the composer.

<p align="center">
  <img src="https://raw.githubusercontent.com/ziyu-agile/dsh-plugin-side-chat/main/docs/assets/case1-ask-in-side-chat.png" alt="Ask in Side Chat" width="100%" />
</p>

### 2. One-click Header Button, `/side` / `/btw` Commands & Calm Empty State

Launch a Side Chat from the main conversation header icon, type `/side` or `/btw` in the composer, or press `⌥⌘S` (`Ctrl+Alt+S`). Fresh tabs greet you with a calm, distraction-free empty state and immediately inherit the project workspace.

<p align="center">
  <img src="https://raw.githubusercontent.com/ziyu-agile/dsh-plugin-side-chat/main/docs/assets/case3-empty-and-header.png" alt="Header Button & Calm Empty State" width="100%" />
</p>

### 3. Open multiple independent Side Chats from the Right Sidebar

Click **Side Chat** in the Right Sidebar Start view (or press `⌥⌘S` / `Ctrl+Alt+S`) to launch one or more independent Side Chat tabs side-by-side. Each tab automatically inherits the main session's workspace and persists across reloads.

<p align="center">
  <img src="https://raw.githubusercontent.com/ziyu-agile/dsh-plugin-side-chat/main/docs/assets/case2-new-side-chat.png" alt="New Side Chat" width="100%" />
</p>

---

## Features

| Feature | Description |
|---|---|
| **Full Independent Agent** | Reuses DSH's native Session, Agent loop, and embedded Conversation UI with streaming markdown, tool calls, and approvals |
| **Read-Only Main Context** | Dynamically injects a bounded read-only digest of the main conversation via `ctx.systemPrompt.context` without ever modifying the main session |
| **Ask in Side Chat** | Registers into DSH's native `conversation.chat.selection-actions` slot right beside **Quote text** |
| **Multi-Tab & Workspace-Scoped** | Supports multiple Side Chat tabs per main session, auto-inherits the project workspace, and isolates persistence by main session |
| **5 Native Entry Points** | Main header button, `/side` & `/btw` slash commands, text-selection `Ask in Side Chat`, Right Sidebar `+`, and `⌥⌘S` / `Ctrl+Alt+S` |
| **Native Minimal UI** | Calm Antigravity-style empty state + zero extra chrome, styled with DSH `--dsw-*` tokens for light/dark themes |

---

## Development

```bash
git clone https://github.com/ziyu-agile/dsh-plugin-side-chat.git
cd dsh-plugin-side-chat
pnpm install
pnpm run build     # Builds lib/index.js (Host) and lib/client.js (Web Client)
pnpm test          # Runs unit and Host API integration tests
```

Link your local checkout into the DSH `web` profile:

```bash
dsh plugin --profile web add .
dsh web
```

## License

[MIT](LICENSE)
