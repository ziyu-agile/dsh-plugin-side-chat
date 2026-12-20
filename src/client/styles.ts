const STYLE_ID = '@ziyu-agile/dsh-side-chat/SideChat.css'

const CSS_TEXT = `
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
`

export function injectSideChatStyles(): void {
  if (typeof document === 'undefined') return
  if (document.querySelector(`style[data-plugin-css=${JSON.stringify(STYLE_ID)}]`) !== null) return
  const tag = document.createElement('style')
  tag.dataset.plugin = '@ziyu-agile/dsh-side-chat'
  tag.dataset.pluginCss = STYLE_ID
  tag.textContent = CSS_TEXT
  document.head.appendChild(tag)
}
