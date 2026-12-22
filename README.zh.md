<div align="center">
  <img src="https://raw.githubusercontent.com/ziyu-agile/dsh-plugin-side-chat/main/docs/assets/icon.svg" alt="dsh-plugin-side-chat" width="64" height="64" />
  <h1>dsh-plugin-side-chat</h1>
  <p>
    <strong>DeepSeek Harness (DSH) 右侧边栏侧边对话插件</strong><br />
    在主会话旁随时开启独立 Agent 侧边对话，自动带入主会话只读上下文，支持划词一键追问，完全不污染主会话。
  </p>
  <p>
    <a href="https://github.com/ziyu-agile/dsh-plugin-side-chat/blob/main/README.md">English</a> | <strong>中文</strong>
  </p>
  <p>
    <a href="https://github.com/ziyu-agile/dsh-plugin-side-chat/releases"><img src="https://img.shields.io/github/v/release/ziyu-agile/dsh-plugin-side-chat?style=flat-square&color=4d6bfe" alt="Release" /></a>
    <img src="https://img.shields.io/badge/DSH-%3E%3D0.2.3%20%3C0.4.0-1f2329?style=flat-square" alt="DSH Compatibility" />
    <img src="https://img.shields.io/github/license/ziyu-agile/dsh-plugin-side-chat?style=flat-square" alt="License" />
  </p>
</div>

---

## 一键安装

```bash
# 通过 npm 安装（推荐）
dsh plugin --profile web add @ziyu-swift/dsh-side-chat

# 或直接从 GitHub 安装
dsh plugin --profile web add github:ziyu-agile/dsh-plugin-side-chat

dsh web
```

卸载：

```bash
dsh plugin --profile web remove @ziyu-swift/dsh-side-chat
```

---

## 使用场景

### 1. 主会话划词 → `Ask in Side Chat`

在主会话中选中任意文字，点击浮条中 **Quote** 右侧的 **Ask in Side Chat**，右侧边栏会自动打开独立的 Side Chat Tab，并将选中内容以原生蓝色引用插入输入框，直接追问且完全不影响主会话上下文。

<p align="center">
  <img src="https://raw.githubusercontent.com/ziyu-agile/dsh-plugin-side-chat/main/docs/assets/case1-ask-in-side-chat.png" alt="Ask in Side Chat" width="100%" />
</p>

### 2. 顶栏一键入口、`/side` & `/btw` 斜杠命令与极简空态

点击主会话右上角顶栏图标、在输入框输入 `/side` 或 `/btw`，或按 `⌥⌘S`（Windows/Linux 为 `Ctrl+Alt+S`），即可秒开一个带极简空态引导的独立 Side Chat，自动继承主会话所属项目 Workspace。

<p align="center">
  <img src="https://raw.githubusercontent.com/ziyu-agile/dsh-plugin-side-chat/main/docs/assets/case3-empty-and-header.png" alt="顶栏入口与极简空态" width="100%" />
</p>

### 3. 右侧边栏一键新建多个独立 Side Chat

点击右侧边栏启动页中的 **Side Chat** 按钮（或按快捷键 `⌥⌘S` / `Ctrl+Alt+S`），可随时为当前主会话并排开启多个独立 Side Chat Tab，自动继承主会话所属项目 Workspace，刷新页面不丢失。

<p align="center">
  <img src="https://raw.githubusercontent.com/ziyu-agile/dsh-plugin-side-chat/main/docs/assets/case2-new-side-chat.png" alt="New Side Chat" width="100%" />
</p>

---

## 核心特性

| 特性 | 说明 |
|---|---|
| **完整独立 Agent** | 复用 DSH 原生 Session / Agent 与嵌入式对话界面，支持流式输出、代码渲染、工具调用与权限审批 |
| **只读主会话上下文** | 通过 `ctx.systemPrompt.context` 动态注入主会话只读摘要，Side Chat 理解主会话讨论内容，但绝不写入主会话 |
| **划词追问** | 挂载到 DSH 原生 `conversation.chat.selection-actions` 槽位，主会话划词即可 `Ask in Side Chat` |
| **多 Tab & 按项目隔离** | 支持右侧边栏同时开启多个 Side Chat Tab，自动继承主会话 Workspace，严格按主会话隔离持久化 |
| **5 种原生入口** | 主会话顶栏按钮、`/side` & `/btw` 斜杠命令、主会话划词 `Ask in Side Chat`、右侧边栏 `+`、快捷键 `⌥⌘S` |
| **零额外侵入 UI** | 对标 Antigravity 的居中极简空态引导，复用 DSH 原生 Tab 栏与 `--dsw-*` 主题 Token，深浅色无缝贴合 |

---

## 本地开发

```bash
git clone https://github.com/ziyu-agile/dsh-plugin-side-chat.git
cd dsh-plugin-side-chat
pnpm install
pnpm run build     # 构建 lib/index.js (Host) 与 lib/client.js (Web Client)
pnpm test          # 运行单元测试与 Host API 集成测试
```

将本地开发版本链接到 DSH Web profile：

```bash
dsh plugin --profile web add .
dsh web
```

## License

[MIT](LICENSE)
