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
- **Action**: Fixed `.local-dev.patch.yml` to `- remove: [side-chat]` + `- insert:` local `lib/index.js`, and re-running Round 2 to verify all `v0.2.0` UI/UX upgrades.
