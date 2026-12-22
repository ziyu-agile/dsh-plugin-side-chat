# 推广方案与各渠道文案包（`@ziyu-swift/dsh-side-chat` v0.2.0）

## 一、`dshmarket` 展示图自动加载机制（已配置完成）

通过检查 `awesome-dsh-plugin/scripts/probe-screenshots.mjs` 确认：
- `dshmarket` 和 `awesome-dsh-plugin.com` 会自动抓取插件仓库根目录下的 **`screenshots.json`**（与 `package.json` 同级），无需再向 `awesome-dsh-plugin` 提 PR！
- 已在仓库根目录创建 [screenshots.json](../screenshots.json)，声明 3 张核心场景大图：
  1. `docs/assets/case1-ask-in-side-chat.png`（主会话划词 → `Ask in Side Chat` → 右侧蓝色引用）
  2. `docs/assets/case3-empty-and-header.png`（主会话顶栏一键按钮 + Antigravity 风格极简空态 + 多 Tab）
  3. `docs/assets/case2-new-side-chat.png`（右侧边栏 `+` 启动页 Side Chat 入口）
- 下一次 `awesome-dsh-plugin` 每日构建（`probe-screenshots.mjs`）会自动把这 3 张图同步到 `dshmarket` 卡片和详情页。
- **记得同时在 GitHub 仓库 Settings → Social preview 上传 `docs/assets/case1-ask-in-side-chat.png`**，转发链接到微信/X/Discord 时会自动带高清卡片预览。

---

## 二、高转化宣传渠道矩阵（按 ROI 排序）

| 优先级 | 渠道 | 目标人群 | 预期效果 |
|---|---|---|---|
| **P0** | DSH 官方/社区微信群、飞书群、Discord | 最精准的 DSH 重度用户 | 直接转化 Star + 真实安装量 |
| **P0** | `deepseek-ai/deepseek-harness` GitHub Discussions (Show & Tell) | 全球 DSH 开发者与官方团队 | 长尾自然流量 + 官方可见度 |
| **P1** | X (Twitter) + 即刻（AI 编程 / Claude Code / DeepSeek 圈子） | AI Coding 早期尝鲜者 | 容易引发转发，快速冲过 20–50★ 登顶赛道第一 |
| **P1** | V2EX (`/go/share` 或 `/go/ai`) & 掘金 | 中文开发者 | 带来稳定搜索与长期下载 |
| **P2** | 小红书（配 2 张对比图 + 3 步安装） | 轻量 AI 工具用户 | 视觉驱动，涨粉与收藏高 |

---

## 三、各渠道可直接复制的文案

### 1. DSH 社区群 / 微信群 / Discord（短平快，配 `case1` + `case3` 两张图）

> 给 DeepSeek Harness 写了一个极简 **Side Chat（侧边对话）** 插件 `@ziyu-swift/dsh-side-chat`，上线一天已经 400+ 下载啦，刚发了 `v0.2.0` 大更新，分享给大家体验 🙌
>
> 解决一个高频痛点：**主会话在跑长任务或已经聊很深时，突然想追问一个概念/细节，但不想打断也不想污染主会话上下文。**
>
> 核心特性：
> - **划词一键追问**：主会话选中任意文字 → 点 `Ask in Side Chat`，右侧自动开侧边对话并带入蓝色引用
> - **5 种原生入口**：主会话顶栏按钮、`/side` & `/btw` 斜杠命令、划词浮条、右侧边栏 `+`、快捷键 `⌥⌘S`
> - **完整独立 Agent + 只读主上下文**：自动读取主会话只读摘要，支持多 Tab 并排与完整工具调用，绝不污染主会话
>
> 一键安装：
> `dsh plugin --profile web add @ziyu-swift/dsh-side-chat`
>
> GitHub（欢迎 Star & 提建议）：https://github.com/ziyu-agile/dsh-plugin-side-chat

---

### 2. X / Twitter（中英双语，配 `case1` + `case3` 图）

**English:**
> Built **SideChat** (`@ziyu-swift/dsh-side-chat`) for DeepSeek Harness (DSH) — already 400+ downloads in day 1, and v0.2.0 just shipped!
>
> Inspired by Antigravity Side Question, Claude Code `/btw`, and Codex `/side`:
> - Highlight text in main chat → **Ask in Side Chat** (auto-quotes into right sidebar)
> - `/side`, `/btw`, header button, or `⌥⌘S`
> - Full independent Agent with read-only main session context & zero history pollution
>
> Install in one line:
> `dsh plugin --profile web add @ziyu-swift/dsh-side-chat`
>
> https://github.com/ziyu-agile/dsh-plugin-side-chat
> #DeepSeek #DeepSeekHarness #AIAgents #OpenSource

---

### 3. V2EX / 掘金 / 即刻（痛点 + 体验帖）

**标题**：`给 DeepSeek Harness 写了个对标 Antigravity / Claude /btw 的 Side Chat 插件，划词一键侧边追问不污染主会话`

**正文**：
> 用 DeepSeek Harness（DSH）做长任务时经常遇到一个尴尬场景：主对话已经跑了十几轮，突然看到模型输出里一个术语或实现细节想深入追问，直接问会把主会话上下文越拖越长，新开一个主会话又丢了上下文。
>
> 参考 Antigravity 的 Side Question 和 Claude Code 的 `/btw`，写了一个轻量零依赖（包体仅 35KB）的 DSH 插件 **`@ziyu-swift/dsh-side-chat`**，刚更新到 `v0.2.0`：
>
> 1. **主会话划词 → `Ask in Side Chat`**：选中任意段落，浮条里直接点 `Ask in Side Chat`，右侧边栏秒开独立 Side Chat 并以原生蓝色引用填入输入框。
> 2. **5 种顺手入口**：主会话顶栏一键按钮、输入框敲 `/side` 或 `/btw`、划词浮条、右侧边栏 `+`、快捷键 `⌥⌘S`（`Ctrl+Alt+S`）。
> 3. **完整独立 Agent + 只读主上下文**：侧边对话自动通过 `ctx.systemPrompt.context` 读取主会话只读摘要，自身具备完整工具调用与多轮能力，但绝不向主会话写入任何消息。
> 4. **多 Tab 并排 & 按项目隔离**：支持同时开多个侧边对话，自动继承主会话所属项目 Workspace，刷新页面不丢失。
>
> **一键安装**：
> ```bash
> dsh plugin --profile web add @ziyu-swift/dsh-side-chat
> dsh web
> ```
>
> 仓库已开源（MIT），欢迎试用和提 Issue / PR：
> https://github.com/ziyu-agile/dsh-plugin-side-chat

---

### 4. GitHub Discussions（`deepseek-ai/deepseek-harness` Show & Tell）

可直接复用上面的英文 X/README 简介 + `case1-ask-in-side-chat.png` 与 `case3-empty-and-header.png` 两张截图，附上 `dsh plugin --profile web add @ziyu-swift/dsh-side-chat`。
