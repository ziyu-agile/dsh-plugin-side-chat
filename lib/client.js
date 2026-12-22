window.__ModuleLoader__.load({id:"@ziyu-swift/dsh-side-chat",factory:require=>{var module={exports:{}};var exports=module.exports;"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  SIDE_CHAT_ID: () => SIDE_CHAT_ID,
  SIDE_CHAT_KIND: () => SIDE_CHAT_KIND,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/locales.ts
var NS = "sideChat";
var zh = {
  "tab.title": "\u4FA7\u8FB9\u5BF9\u8BDD",
  "guide.title": "\u4FA7\u8FB9\u5BF9\u8BDD",
  "guide.description": "\u5728\u53F3\u4FA7\u5F00\u542F\u72EC\u7ACB Agent \u5BF9\u8BDD\uFF0C\u53EF\u9009\u5E26\u5165\u4E3B\u4F1A\u8BDD\u53EA\u8BFB\u4E0A\u4E0B\u6587",
  "shortcut.label": "\u6253\u5F00\u4FA7\u8FB9\u5BF9\u8BDD",
  "shortcut.noSession": "\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A\u4E3B\u4F1A\u8BDD",
  "selection.askInSideChat": "\u5728\u4FA7\u8FB9\u5BF9\u8BDD\u4E2D\u63D0\u95EE",
  "header.openTip": "\u65B0\u5EFA\u4FA7\u8FB9\u5BF9\u8BDD (\u2325\u2318S)",
  "command.side.label": "\u4FA7\u8FB9\u5BF9\u8BDD",
  "command.side.description": "\u5728\u53F3\u4FA7\u8FB9\u680F\u5F00\u542F\u72EC\u7ACB\u4FA7\u8FB9\u5BF9\u8BDD\uFF0C\u4E0D\u6253\u65AD\u4E3B\u4F1A\u8BDD",
  "command.btw.label": "\u987A\u4FBF\u95EE\u4E00\u53E5 (Side Chat)",
  "command.btw.description": "\u7C7B\u4F3C /btw\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u53D1\u8D77\u4E0D\u6C61\u67D3\u4E3B\u4F1A\u8BDD\u7684\u8FFD\u95EE",
  "empty.headline": "\u968F\u65F6\u53D1\u8D77\u4FA7\u8FB9\u8FFD\u95EE\uFF0C\u4E0D\u6253\u65AD\u4E3B\u5BF9\u8BDD",
  "empty.sub": "\u81EA\u52A8\u5E26\u5165\u4E3B\u4F1A\u8BDD\u53EA\u8BFB\u4E0A\u4E0B\u6587 \xB7 \u5B8C\u6574\u72EC\u7ACB Agent",
  "toolbar.new": "\u65B0\u5EFA\u4FA7\u8FB9\u5BF9\u8BDD",
  "toolbar.delete": "\u79FB\u9664\u5F53\u524D\u4FA7\u8FB9\u5BF9\u8BDD",
  "toolbar.contextOn": "\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587",
  "toolbar.contextOff": "\u72EC\u7ACB\u4E0A\u4E0B\u6587",
  "toolbar.contextTurns": "\u4E0A\u4E0B\u6587 \xB7 {turns}\u8F6E",
  "toolbar.contextTipOn": "\u5F53\u524D\u4FA7\u8FB9\u5BF9\u8BDD\u4F1A\u81EA\u52A8\u8BFB\u53D6\u4E3B\u4F1A\u8BDD\u7684\u53EA\u8BFB\u4E0A\u4E0B\u6587\uFF0C\u4E0D\u4F1A\u5199\u5165\u4E3B\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002",
  "toolbar.contextTipOff": "\u5F53\u524D\u4FA7\u8FB9\u5BF9\u8BDD\u5B8C\u5168\u72EC\u7ACB\uFF0C\u4E0D\u8BFB\u53D6\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u3002\u70B9\u51FB\u5F00\u542F\u3002",
  "toolbar.refreshContext": "\u5237\u65B0\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587",
  "state.loading": "\u6B63\u5728\u51C6\u5907\u4FA7\u8FB9\u5BF9\u8BDD\u2026",
  "state.creating": "\u6B63\u5728\u521B\u5EFA\u72EC\u7ACB Agent \u4FA7\u8FB9\u5BF9\u8BDD\u2026",
  "state.empty": "\u8FD8\u6CA1\u6709\u4FA7\u8FB9\u5BF9\u8BDD",
  "state.emptyHint": "\u4FA7\u8FB9\u5BF9\u8BDD\u62E5\u6709\u5B8C\u6574\u7684\u72EC\u7ACB Agent \u80FD\u529B\uFF0C\u4E0D\u6C61\u67D3\u4E3B\u4F1A\u8BDD\u8BB0\u5F55\u3002",
  "state.startWithContext": "\u5E26\u5165\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5F00\u59CB",
  "state.startFresh": "\u65B0\u5EFA\u7A7A\u767D\u4FA7\u8FB9\u5BF9\u8BDD",
  "state.error": "\u4FA7\u8FB9\u5BF9\u8BDD\u52A0\u8F7D\u5931\u8D25\uFF1A{message}",
  "state.retry": "\u91CD\u8BD5"
};
var en = {
  "tab.title": "Side Chat",
  "guide.title": "Side Chat",
  "guide.description": "Independent Agent chat in the right sidebar with optional read-only main session context",
  "shortcut.label": "Open Side Chat",
  "shortcut.noSession": "Open a main session first",
  "selection.askInSideChat": "Ask in Side Chat",
  "header.openTip": "New Side Chat (\u2325\u2318S)",
  "command.side.label": "Side Chat",
  "command.side.description": "Open an independent Side Chat in the right sidebar without interrupting the main conversation",
  "command.btw.label": "Side Question (/btw)",
  "command.btw.description": "Ask a side question in the right sidebar without polluting the main conversation",
  "empty.headline": "Ask a side question without interrupting the main conversation",
  "empty.sub": "Read-only main context \xB7 Full independent Agent",
  "toolbar.new": "New side chat",
  "toolbar.delete": "Remove current side chat",
  "toolbar.contextOn": "Context: On",
  "toolbar.contextOff": "Context: Off",
  "toolbar.contextTurns": "Context ({turns})",
  "toolbar.contextTipOn": "Reads a read-only snapshot of the main session without modifying it. Click to turn off.",
  "toolbar.contextTipOff": "Completely isolated from the main session. Click to include read-only main context.",
  "toolbar.refreshContext": "Refresh main context",
  "state.loading": "Loading Side Chat\u2026",
  "state.creating": "Creating independent Side Chat Agent\u2026",
  "state.empty": "No side chat yet",
  "state.emptyHint": "Each side chat is a full independent Agent that never pollutes your main session.",
  "state.startWithContext": "Start with main context",
  "state.startFresh": "Start fresh side chat",
  "state.error": "Failed to load Side Chat: {message}",
  "state.retry": "Retry"
};

// src/client/styles.ts
var STYLE_ID = "@ziyu-swift/dsh-side-chat/SideChat.css";
var CSS_TEXT = `
.dsh-sidechat-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
}

.dsh-sidechat-body {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  position: relative;
}

.dsh-sidechat-placeholder {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 24px;
  text-align: center;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 13px;
  line-height: 20px;
}

.dsh-sidechat-placeholder-title {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary, inherit);
}

.dsh-sidechat-placeholder-hint {
  margin: 0;
  max-width: 280px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.dsh-sidechat-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 4px;
}

.dsh-sidechat-btn {
  height: 30px;
  padding: 0 12px;
  border-radius: var(--dsw-radius-sm, 6px);
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-layer-1, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.dsh-sidechat-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.05));
}

.dsh-sidechat-btn-primary {
  border-color: var(--dsw-alias-state-business-primary, #4d6bfe);
  background: var(--dsw-alias-state-business-primary, #4d6bfe);
  color: #ffffff;
}

.dsh-sidechat-btn-primary:hover {
  opacity: 0.92;
  background: var(--dsw-alias-state-business-primary, #4d6bfe);
}

.dsh-sidechat-error {
  color: var(--dsw-alias-state-error-primary, #d93025);
  font-size: 12px;
  max-width: 300px;
  overflow-wrap: anywhere;
}

.dsh-sidechat-title-icon {
  flex: none;
  margin-right: 4px;
  vertical-align: -2px;
}

.dsh-sidechat-header-btn {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  flex: none;
  transition: background 0.12s, color 0.12s;
}

.dsh-sidechat-header-btn:focus-visible {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, inherit);
  outline: none;
}

@media (hover: hover) {
  .dsh-sidechat-header-btn:hover {
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.05));
    color: var(--dsw-alias-label-primary, inherit);
  }
}

.dsh-sidechat-empty-overlay {
  position: absolute;
  inset: 0;
  padding: 24px 28px 108px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  pointer-events: none;
  user-select: none;
  z-index: 1;
}

.dsh-sidechat-empty-icon {
  color: var(--dsw-alias-label-tertiary, #8f959e);
  opacity: 0.78;
  margin-bottom: 2px;
}

.dsh-sidechat-empty-headline {
  margin: 0;
  max-width: 280px;
  font-size: 13px;
  line-height: 20px;
  font-weight: 450;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.dsh-sidechat-empty-sub {
  margin: 0;
  max-width: 280px;
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-quaternary, #6b7280);
}

.dsh-sidechat-selection-action {
  padding: 5px 10px;
  border: 0;
  border-left: 0.5px solid var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.1));
  border-radius: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: var(--dsw-font-xs-13, 13px/18px inherit);
  white-space: nowrap;
  cursor: pointer;
}

.dsh-sidechat-selection-action:focus-visible {
  background: var(--dsw-alias-button-floating-hover, rgba(0, 0, 0, 0.06));
  outline: none;
}

@media (hover: hover) {
  .dsh-sidechat-selection-action:hover {
    background: var(--dsw-alias-button-floating-hover, rgba(0, 0, 0, 0.06));
  }
}
`;
function injectSideChatStyles() {
  if (typeof document === "undefined") return;
  if (document.querySelector(`style[data-plugin-css=${JSON.stringify(STYLE_ID)}]`) !== null) return;
  const tag = document.createElement("style");
  tag.dataset.plugin = "@ziyu-swift/dsh-side-chat";
  tag.dataset.pluginCss = STYLE_ID;
  tag.textContent = CSS_TEXT;
  document.head.appendChild(tag);
}

// src/client/SideChatTab.tsx
var import_react = require("react");

// src/client/api.ts
async function requestJson(url, init) {
  const response = await fetch(url, {
    credentials: "same-origin",
    ...init,
    headers: {
      "content-type": "application/json",
      ...init?.headers ?? {}
    }
  });
  const text = await response.text();
  const parsed = text ? JSON.parse(text) : {};
  if (!response.ok) {
    const msg = typeof parsed?.error === "string" ? parsed.error : `HTTP ${response.status}`;
    throw new Error(msg);
  }
  return parsed;
}
function listSideChats(parentSessionId, tabId, signal) {
  const query = new URLSearchParams({ parent: parentSessionId });
  if (tabId) query.set("tabId", tabId);
  return requestJson(`/api/side-chat/sessions?${query}`, {
    method: "GET",
    signal
  });
}
function registerSideChat(body, signal) {
  return requestJson("/api/side-chat/sessions", {
    method: "POST",
    body: JSON.stringify(body),
    signal
  });
}
function deleteSideChat(sideSessionId, signal) {
  return requestJson(`/api/side-chat/sessions/${encodeURIComponent(sideSessionId)}`, {
    method: "DELETE",
    signal
  });
}

// src/client/SideChatTab.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function SideChatIcon({ size = 15, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      "aria-hidden": "true",
      className,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "path",
          {
            d: "M2.5 3.5C2.5 2.67157 3.17157 2 4 2H12C12.8284 2 13.5 2.67157 13.5 3.5V9.5C13.5 10.3284 12.8284 11 12 11H6.2L3.3 13.4C2.96 13.68 2.5 13.44 2.5 13V3.5Z",
            stroke: "currentColor",
            strokeWidth: "1.35",
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "path",
          {
            d: "M5.5 5.75H10.5M5.5 8H8.5",
            stroke: "currentColor",
            strokeWidth: "1.35",
            strokeLinecap: "round"
          }
        )
      ]
    }
  );
}
function SideChatPlusIcon({ size = 16, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 18 18",
      fill: "none",
      "aria-hidden": "true",
      className,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "path",
          {
            d: "M3 4.25C3 3.2835 3.7835 2.5 4.75 2.5H13.25C14.2165 2.5 15 3.2835 15 4.25V10.75C15 11.7165 14.2165 12.5 13.25 12.5H6.85L3.85 15C3.48 15.3 3 15.04 3 14.58V4.25Z",
            stroke: "currentColor",
            strokeWidth: "1.35",
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "path",
          {
            d: "M6.25 6.5H11.75M6.25 9H9.25M12.25 7.75V10.75M10.75 9.25H13.75",
            stroke: "currentColor",
            strokeWidth: "1.3",
            strokeLinecap: "round"
          }
        )
      ]
    }
  );
}
function SideChatGuideIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "36", height: "36", viewBox: "0 0 36 36", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "4", y: "6", width: "28", height: "20", rx: "5", stroke: "currentColor", strokeWidth: "1.75" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 26L8 31V26", stroke: "currentColor", strokeWidth: "1.75", strokeLinejoin: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11 13.5H25M11 18.5H20", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round" })
  ] });
}
function FixedChatConversationView(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: props.renderSlot("conversation.session", { view: "chat" }) });
}
var tabTitleMap = /* @__PURE__ */ new Map();
var tabTitleListeners = /* @__PURE__ */ new Set();
var knownSideChatSessionIds = /* @__PURE__ */ new Set();
function isKnownSideChatSession(sessionId) {
  return knownSideChatSessionIds.has(sessionId);
}
function HeaderSideChatButton({ sessionId, sidebarRight, t }) {
  if (knownSideChatSessionIds.has(sessionId)) return null;
  const label = t("header.openTip");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      className: "dsh-sidechat-header-btn",
      title: label,
      "aria-label": label,
      "data-header-open-side-chat": "",
      onClick: () => {
        sidebarRight.openTab("sidechat");
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideChatPlusIcon, { size: 16 })
    }
  );
}
function AskInSideChatSelectionAction({
  sessionId,
  readText,
  clearSelection,
  dismiss,
  sidebarRight,
  t
}) {
  if (knownSideChatSessionIds.has(sessionId)) return null;
  const label = t("selection.askInSideChat");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      className: "dsh-sidechat-selection-action",
      "aria-label": label,
      "data-ask-in-side-chat": "",
      onPointerDown: (event) => {
        event.preventDefault();
      },
      onClick: () => {
        const text = readText();
        if (text === null) {
          dismiss();
          return;
        }
        clearSelection();
        dismiss();
        sidebarRight.openTab("sidechat", { params: { quote: text } });
      },
      children: label
    }
  );
}
function setTabDisplayTitle(tabId, title) {
  const prev = tabTitleMap.get(tabId);
  if (title === void 0) {
    if (prev === void 0) return;
    tabTitleMap.delete(tabId);
  } else {
    if (prev === title) return;
    tabTitleMap.set(tabId, title);
  }
  for (const listener of tabTitleListeners) listener();
}
function subscribeTabTitles(listener) {
  tabTitleListeners.add(listener);
  return () => {
    tabTitleListeners.delete(listener);
  };
}
function SideChatConversationPanel(props) {
  const {
    sessionId,
    pendingQuote,
    onQuoteConsumed,
    inputActions,
    t,
    useSession,
    useConversation,
    useSessions,
    renderFactorySlot
  } = props;
  const session = useSession((value) => value);
  const conversation = useConversation((value) => value);
  const active = conversation.activeTargets.size > 0 || !session.blank && !session.awaitingFirstTurn || session.running;
  const shellPhase = active ? "active" : session.promptAttempted ? "engaging" : "blank";
  const summaryBlank = useSessions((state) => state.byId[sessionId]?.blank);
  const settling = shellPhase === "blank" && session.openState === "loading" && summaryBlank !== true;
  const showEmpty = shellPhase === "blank" && !settling;
  const phase = settling ? "settling" : "active";
  (0, import_react.useEffect)(() => {
    if (!pendingQuote || !inputActions || settling) return;
    let cancelled = false;
    let attempts = 0;
    let timer;
    const tryInsert = () => {
      if (cancelled) return;
      if (inputActions.insertQuote(pendingQuote)) {
        onQuoteConsumed?.();
        return;
      }
      attempts += 1;
      if (attempts < 20) {
        timer = setTimeout(tryInsert, 60);
      }
    };
    timer = setTimeout(tryInsert, 30);
    return () => {
      cancelled = true;
      if (timer !== void 0) clearTimeout(timer);
    };
  }, [pendingQuote, inputActions, settling, onQuoteConsumed]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    showEmpty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-sidechat-empty-overlay", "data-side-chat-empty": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideChatPlusIcon, { size: 24, className: "dsh-sidechat-empty-icon" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dsh-sidechat-empty-headline", children: t("empty.headline") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dsh-sidechat-empty-sub", children: t("empty.sub") })
    ] }),
    renderFactorySlot("conversation.content", {
      variant: "embedded",
      phase,
      hero: false,
      onWorkspaceSelected: async () => {
      }
    }, {
      slots: { views: FixedChatConversationView }
    })
  ] });
}
function SideChatTitle({ useTabInfo, t }) {
  const { tab } = useTabInfo();
  const dynamicTitle = (0, import_react.useSyncExternalStore)(
    subscribeTabTitles,
    () => tabTitleMap.get(tab.id),
    () => void 0
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideChatIcon, { size: 14, className: "dsh-sidechat-title-icon" }),
    dynamicTitle || t("tab.title") || tab.title
  ] });
}
function SideChatTab({
  sessionId: parentSessionId,
  sessions,
  workspaces,
  SessionProvider,
  renderSlot,
  useSessions,
  useTabInfo,
  t
}) {
  const { tab } = useTabInfo();
  const tabId = tab.id;
  const [records, setRecords] = (0, import_react.useState)([]);
  const [activeId, setActiveId] = (0, import_react.useState)(null);
  const [loading, setLoading] = (0, import_react.useState)(true);
  const [creating, setCreating] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  const [retainedRef, setRetainedRef] = (0, import_react.useState)(null);
  const [pendingQuote, setPendingQuote] = (0, import_react.useState)(null);
  const lastConsumedNavRevRef = (0, import_react.useRef)(-1);
  const navRevision = tab.navigation?.revision ?? 0;
  const navQuote = tab.navigation?.params?.quote;
  (0, import_react.useEffect)(() => {
    if (navQuote && navRevision !== lastConsumedNavRevRef.current) {
      lastConsumedNavRevRef.current = navRevision;
      setPendingQuote(navQuote);
    }
  }, [navQuote, navRevision]);
  const handleQuoteConsumed = (0, import_react.useCallback)(() => {
    setPendingQuote(null);
  }, []);
  const sessionMap = useSessions((state) => state.byId);
  const parentSummaryMeta = sessionMap[parentSessionId];
  const autoCreatedRef = (0, import_react.useRef)(null);
  const createNewSideChat = (0, import_react.useCallback)(async (withContext) => {
    setCreating(true);
    setError(null);
    try {
      const parentMeta = sessions.list.getSnapshot().byId[parentSessionId];
      const workspaceItems = workspaces?.list.getSnapshot().items ?? [];
      const matchedWorkspace = workspaceItems.find((item) => item.sessionIds.includes(parentSessionId)) ?? (parentMeta?.cwd ? workspaceItems.find((item) => item.path === parentMeta.cwd) : void 0);
      const sideSessionId = await sessions.create({
        ...matchedWorkspace ? { workspaceId: matchedWorkspace.workspaceId } : {},
        ...!matchedWorkspace && parentMeta?.cwd ? { cwd: parentMeta.cwd } : {},
        ...parentMeta?.agentPreset ? { agentPreset: parentMeta.agentPreset } : {}
      });
      const created = await registerSideChat({
        parentSessionId,
        sideSessionId,
        tabId,
        withContext
      });
      setRecords(created.sessions);
      knownSideChatSessionIds.add(created.record.id);
      setActiveId(created.record.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setCreating(false);
    }
  }, [parentSessionId, tabId, sessions, workspaces]);
  const loadForParent = (0, import_react.useCallback)(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const res = await listSideChats(parentSessionId, tabId, signal);
      if (signal?.aborted) return;
      setRecords(res.sessions);
      for (const rec of res.sessions) knownSideChatSessionIds.add(rec.id);
      setActiveId(res.boundId);
      const autoKey = `${parentSessionId}:${tabId}`;
      if (res.boundId === null && autoCreatedRef.current !== autoKey) {
        autoCreatedRef.current = autoKey;
        await createNewSideChat(true);
      }
    } catch (err) {
      if (signal?.aborted) return;
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [parentSessionId, tabId, createNewSideChat]);
  (0, import_react.useEffect)(() => {
    const controller = new AbortController();
    void loadForParent(controller.signal);
    return () => {
      controller.abort();
    };
  }, [loadForParent]);
  (0, import_react.useEffect)(() => {
    if (!activeId) {
      setRetainedRef(null);
      return;
    }
    let cancelled = false;
    let currentRef = null;
    const controller = new AbortController();
    async function acquire(targetId) {
      try {
        let known = sessions.list.getSnapshot().byId[targetId] !== void 0;
        if (!known) {
          await sessions.refresh();
          if (cancelled) return;
          known = sessions.list.getSnapshot().byId[targetId] !== void 0;
        }
        if (!known) {
          const cleaned = await deleteSideChat(targetId, controller.signal);
          if (cancelled) return;
          setRecords(cleaned.sessions);
          setActiveId(cleaned.activeId);
          setRetainedRef(null);
          return;
        }
        const ref = sessions.retain(targetId, {
          source: "sideChat",
          facets: { conversation: true },
          signal: controller.signal
        });
        if (cancelled) {
          ref.release();
          return;
        }
        currentRef = ref;
        setRetainedRef(ref);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : String(err));
        setRetainedRef(null);
      }
    }
    void acquire(activeId);
    return () => {
      cancelled = true;
      controller.abort();
      if (currentRef) {
        currentRef.release();
        currentRef = null;
      }
      setRetainedRef((prev) => prev?.sessionId === activeId ? null : prev);
    };
  }, [activeId, sessions]);
  const activeRecord = records.find((r) => r.id === activeId) ?? null;
  const activeDisplayTitle = activeRecord ? sessionMap[activeRecord.id]?.title?.trim() || activeRecord.title : t("tab.title");
  (0, import_react.useEffect)(() => {
    if (!activeRecord) {
      setTabDisplayTitle(tabId, void 0);
      return;
    }
    setTabDisplayTitle(tabId, activeDisplayTitle);
  }, [tabId, activeRecord, activeDisplayTitle]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-sidechat-root", "data-side-chat": "", "data-parent-session": parentSessionId, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-sidechat-body", children: [
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-sidechat-placeholder", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dsh-sidechat-error", children: t("state.error", { message: error }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-sidechat-btn",
          onClick: () => {
            void loadForParent();
          },
          children: t("state.retry")
        }
      )
    ] }),
    !error && (loading || creating) && !retainedRef && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-sidechat-placeholder", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(creating ? "state.creating" : "state.loading") }) }),
    !error && !loading && !creating && !activeRecord && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-sidechat-placeholder", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideChatGuideIcon, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dsh-sidechat-placeholder-title", children: t("state.empty") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "dsh-sidechat-placeholder-hint", children: [
        t("state.emptyHint"),
        parentSummaryMeta?.title ? ` (${parentSummaryMeta.title})` : ""
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-sidechat-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-sidechat-btn dsh-sidechat-btn-primary",
            onClick: () => {
              void createNewSideChat(true);
            },
            children: t("state.startWithContext")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-sidechat-btn",
            onClick: () => {
              void createNewSideChat(false);
            },
            children: t("state.startFresh")
          }
        )
      ] })
    ] }),
    !error && retainedRef && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionProvider, { session: retainedRef, children: renderSlot("side-chat.conversation", {
      pendingQuote,
      onQuoteConsumed: handleQuoteConsumed
    }) }, retainedRef.sessionId)
  ] }) });
}

// src/client/index.tsx
var SIDE_CHAT_ID = "@ziyu-swift/dsh-side-chat";
var SIDE_CHAT_KIND = "sidechat";
var inject = ["slots", "locale", "sidebarRight", "sidebarRightTabs", "sessions", "workspaces"];
function apply(ctx) {
  injectSideChatStyles();
  const t = ctx.locale.bind(NS);
  ctx.effect(
    () => ctx.locale.register(NS, { zh, en }),
    "dsh-plugin-side-chat: locales"
  );
  ctx.inject(["shortcuts"], (scope) => {
    scope.effect(() => scope.shortcuts.register({
      id: "sidechat.open",
      label: () => t("shortcut.label"),
      aliases: ["side chat", "sidechat", "\u4FA7\u8FB9\u5BF9\u8BDD"],
      defaults: {
        "desktop:macos": { code: "KeyS", modifiers: ["primary", "alt"] },
        "desktop:windows": { code: "KeyS", modifiers: ["primary", "alt"] },
        "desktop:linux": { code: "KeyS", modifiers: ["primary", "alt"] },
        "web:macos": { code: "KeyS", modifiers: ["primary", "alt"] },
        "web:windows": { code: "KeyS", modifiers: ["primary", "alt"] }
      },
      regions: ["page", "editable", "terminal"],
      modals: [],
      resolve: ({ target: element }) => {
        const target = ctx.sidebarRight.commandTarget(element);
        if (target === void 0) {
          return { status: "blocked", reason: t("shortcut.noSession") };
        }
        return {
          status: "handled",
          run: () => {
            ctx.sidebarRight.openTabFromTarget(SIDE_CHAT_KIND, target);
          }
        };
      }
    }), "dsh-plugin-side-chat: shortcut");
  });
  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: SIDE_CHAT_ID,
    kind: SIDE_CHAT_KIND,
    multiple: true,
    priority: "extension",
    keepMounted: true,
    title: () => t("tab.title"),
    guide: [{
      id: "open",
      commandId: "sidechat.open",
      order: 15,
      title: () => t("guide.title"),
      description: () => t("guide.description"),
      icon: SideChatGuideIcon
    }]
  }), "dsh-plugin-side-chat: tab type");
  ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
    name: "sidebar.right.pane.tab",
    key: SIDE_CHAT_ID,
    locale: NS,
    children: {
      "side-chat.conversation": { kind: "single", scope: "session" }
    },
    inject: () => ({
      sessions: ctx.sessions,
      workspaces: ctx.workspaces
    })
  }, SideChatTab)), "dsh-plugin-side-chat: tab body");
  ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab.title", () => ctx.slots.register({
    name: "sidebar.right.pane.tab.title",
    key: SIDE_CHAT_ID,
    locale: NS
  }, SideChatTitle)), "dsh-plugin-side-chat: tab title");
  ctx.inject(["commandUi"], (scope) => {
    scope.effect(() => scope.commandUi.register({
      name: "side",
      label: () => t("command.side.label"),
      description: () => t("command.side.description"),
      icon: SideChatIcon,
      available: (session) => !isKnownSideChatSession(session.sessionId),
      ui: {
        kind: "action",
        run: () => {
          ctx.sidebarRight.openTab(SIDE_CHAT_KIND);
        }
      }
    }), "dsh-plugin-side-chat: /side command");
    scope.effect(() => scope.commandUi.register({
      name: "btw",
      label: () => t("command.btw.label"),
      description: () => t("command.btw.description"),
      icon: SideChatIcon,
      available: (session) => !isKnownSideChatSession(session.sessionId),
      ui: {
        kind: "action",
        run: () => {
          ctx.sidebarRight.openTab(SIDE_CHAT_KIND);
        }
      }
    }), "dsh-plugin-side-chat: /btw command");
  });
  ctx.effect(() => ctx.slots.inject("side-chat.conversation", () => ctx.slots.register({
    name: "side-chat.conversation",
    locale: NS
  }, SideChatConversationPanel)), "dsh-plugin-side-chat: conversation panel");
  ctx.effect(() => ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
    name: "conversation.session.header.utilities",
    id: "open-side-chat",
    locale: NS,
    inject: () => ({
      sidebarRight: ctx.sidebarRight
    })
  }, HeaderSideChatButton)), "dsh-plugin-side-chat: header button");
  ctx.effect(() => ctx.slots.inject("conversation.chat.selection-actions", () => ctx.slots.register({
    name: "conversation.chat.selection-actions",
    id: "ask-in-side-chat",
    locale: NS,
    inject: () => ({
      sidebarRight: ctx.sidebarRight
    })
  }, AskInSideChatSelectionAction)), "dsh-plugin-side-chat: selection action");
}
return module.exports}});
//# sourceMappingURL=client.js.map

