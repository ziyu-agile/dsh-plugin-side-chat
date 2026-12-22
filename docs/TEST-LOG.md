# Side Chat E2E Test Log

Tracks every live end-to-end test round against local DSH Web (`1440x900`), bugs found, and fixes verified.

---

## Round 1 — 2026-12-22 (Patch Override Discovery & Baseline Regression)

- **Target**: `http://127.0.0.1:3189` (viewport `1440x900`, `test` workspace)
- **Result**: 3 PASS (D, E, F) / 3 FAIL (A, B, C)
- **Root cause of A–C**: `.local-dev.patch.yml` lacked `- remove: [side-chat]` before `- insert:`, so DSH booted the previously installed npm `v0.1.1` bundle instead of the local `v0.2.0` build.
- **Verified baseline (D–F)**:
  - Fresh-session text selection (`请用一句话说明什么是 DeepSeek MLA`) triggered `[ Quote text | Ask in Side Chat ]` on the first try with no reload.
  - 2-turn Side Chat exchange completed cleanly (`2 turns 2 steps`, `95% cache hit`, auto-renamed to `MLA 省显存的核心原理`), while main session remained untouched at `1 turns 1 steps`.
  - Reload persistence passed with 0 console errors and 0 failed HTTP requests.
- **Action**: Fixed `.local-dev.patch.yml` to `- remove: [side-chat]` + `- insert:` local `lib/index.js`, and re-ran Round 2.

---

## Round 2 — 2026-12-22 (`v0.2.0` Full UX & Pixel-Alignment Audit)

- **Target**: `http://127.0.0.1:3189` (viewport `1440x900`, `test` workspace, local `v0.2.0` build)
- **Result**: **ALL PASS (Scenarios A, B, C + Console & Alignment Audit)**
- **Scenario A — Main Header Quick-Open Button (`[data-header-open-side-chat]`)**:
  - Exact bounding boxes alongside sibling header utility buttons:
    - `Session panel`: `x=1132, y=11.125, 28×28`
    - `New Side Chat (⌥⌘S)`: `x=1168, y=11.125, 28×28`
    - `More actions`: `x=1204, y=11.125, 28×28`
    - `Open right sidebar`: `x=1240, y=11.125, 28×28`
  - **0.0px vertical deviation**, exact `28×28` size, exact `8px` spacing. Clicking opens a fresh Side Chat tab cleanly.
- **Scenario B — Antigravity-Style Calm Empty State (`[data-side-chat-empty]`)**:
  - **0px horizontal center offset**, `~290px` clearance below tab bar, `~234px` clearance above composer, zero overlap.
  - Saved screenshot to `docs/assets/case3-empty-and-header.png`.
- **Scenario C — Slash Commands (`/side` & `/btw`)**:
  - Both `/side` (`Side Chat`) and `/btw` (`Side Question (/btw)`) appear in main composer `/` menu (hidden inside Side Chat).
  - Executing `/btw` opens a new Side Chat tab and focuses its composer while leaving main session untouched (`1 turns 1 steps`).
- **Console & Network**: **0 console errors**, **0 failed HTTP requests (`>= 400`)**.
