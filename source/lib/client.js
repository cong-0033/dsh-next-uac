window.__ModuleLoader__.load({
	id: "dsh-desktop-next",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;const style = document.createElement('style'); style.textContent = "@scope (:root[data-desktop-onboarding-styles]) { /*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */\n@layer properties {\n  @supports (((-webkit-hyphens: none)) and (not (margin-trim: inline))) or ((-moz-orient: inline) and (not (color: rgb(from red r g b)))) {\n    *, :before, :after, ::backdrop {\n      --tw-animation-delay: 0s;\n      --tw-animation-direction: normal;\n      --tw-animation-duration: initial;\n      --tw-animation-fill-mode: none;\n      --tw-animation-iteration-count: 1;\n      --tw-enter-blur: 0;\n      --tw-enter-opacity: 1;\n      --tw-enter-rotate: 0;\n      --tw-enter-scale: 1;\n      --tw-enter-translate-x: 0;\n      --tw-enter-translate-y: 0;\n      --tw-exit-blur: 0;\n      --tw-exit-opacity: 1;\n      --tw-exit-rotate: 0;\n      --tw-exit-scale: 1;\n      --tw-exit-translate-x: 0;\n      --tw-exit-translate-y: 0;\n    }\n  }\n}\n\n@layer theme {\n  :scope {\n    --font-sans: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\",\n      \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\",\n      \"Segoe UI Symbol\", \"Noto Color Emoji\";\n    --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\",\n      \"Courier New\", monospace;\n    --default-font-family: var(--font-sans);\n    --default-mono-font-family: var(--font-mono);\n  }\n}\n\n@layer base {\n  *, :after, :before, ::backdrop {\n    box-sizing: border-box;\n    border: 0 solid;\n    margin: 0;\n    padding: 0;\n  }\n\n  ::file-selector-button {\n    box-sizing: border-box;\n    border: 0 solid;\n    margin: 0;\n    padding: 0;\n  }\n\n  html, :host {\n    -webkit-text-size-adjust: 100%;\n    tab-size: 4;\n    line-height: 1.5;\n    font-family: var(--default-font-family, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");\n    font-feature-settings: var(--default-font-feature-settings, normal);\n    font-variation-settings: var(--default-font-variation-settings, normal);\n    -webkit-tap-highlight-color: transparent;\n  }\n\n  hr {\n    height: 0;\n    color: inherit;\n    border-top-width: 1px;\n  }\n\n  abbr:where([title]) {\n    -webkit-text-decoration: underline dotted;\n    text-decoration: underline dotted;\n  }\n\n  h1, h2, h3, h4, h5, h6 {\n    font-size: inherit;\n    font-weight: inherit;\n  }\n\n  a {\n    color: inherit;\n    -webkit-text-decoration: inherit;\n    -webkit-text-decoration: inherit;\n    -webkit-text-decoration: inherit;\n    text-decoration: inherit;\n  }\n\n  b, strong {\n    font-weight: bolder;\n  }\n\n  code, kbd, samp, pre {\n    font-family: var(--default-mono-font-family, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);\n    font-feature-settings: var(--default-mono-font-feature-settings, normal);\n    font-variation-settings: var(--default-mono-font-variation-settings, normal);\n    font-size: 1em;\n  }\n\n  small {\n    font-size: 80%;\n  }\n\n  sub, sup {\n    vertical-align: baseline;\n    font-size: 75%;\n    line-height: 0;\n    position: relative;\n  }\n\n  sub {\n    bottom: -.25em;\n  }\n\n  sup {\n    top: -.5em;\n  }\n\n  table {\n    text-indent: 0;\n    border-color: inherit;\n    border-collapse: collapse;\n  }\n\n  :-moz-focusring:where(:not(iframe)) {\n    outline: auto;\n  }\n\n  progress {\n    vertical-align: baseline;\n  }\n\n  summary {\n    display: list-item;\n  }\n\n  ol, ul, menu {\n    list-style: none;\n  }\n\n  img, svg, video, canvas, audio, iframe, embed, object {\n    vertical-align: middle;\n    display: block;\n  }\n\n  img, video {\n    max-width: 100%;\n    height: auto;\n  }\n\n  button, input, select, optgroup, textarea {\n    font: inherit;\n    font-feature-settings: inherit;\n    font-variation-settings: inherit;\n    letter-spacing: inherit;\n    color: inherit;\n    opacity: 1;\n    background-color: #0000;\n    border-radius: 0;\n  }\n\n  ::file-selector-button {\n    font: inherit;\n    font-feature-settings: inherit;\n    font-variation-settings: inherit;\n    letter-spacing: inherit;\n    color: inherit;\n    opacity: 1;\n    background-color: #0000;\n    border-radius: 0;\n  }\n\n  :where(select:is([multiple], [size])) optgroup {\n    font-weight: bolder;\n  }\n\n  :where(select:is([multiple], [size])) optgroup option {\n    padding-inline-start: 20px;\n  }\n\n  ::file-selector-button {\n    margin-inline-end: 4px;\n  }\n\n  ::placeholder {\n    opacity: 1;\n  }\n\n  @supports (not ((-webkit-appearance: -apple-pay-button))) or (contain-intrinsic-size: 1px) {\n    ::placeholder {\n      color: currentColor;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      ::placeholder {\n        color: color-mix(in oklab, currentcolor 50%, transparent);\n      }\n    }\n  }\n\n  textarea {\n    resize: vertical;\n  }\n\n  ::-webkit-search-decoration {\n    -webkit-appearance: none;\n  }\n\n  ::-webkit-date-and-time-value {\n    min-height: 1lh;\n    text-align: inherit;\n  }\n\n  ::-webkit-datetime-edit {\n    display: inline-flex;\n  }\n\n  ::-webkit-datetime-edit-fields-wrapper {\n    padding: 0;\n  }\n\n  ::-webkit-datetime-edit {\n    padding-block: 0;\n  }\n\n  ::-webkit-datetime-edit-year-field {\n    padding-block: 0;\n  }\n\n  ::-webkit-datetime-edit-month-field {\n    padding-block: 0;\n  }\n\n  ::-webkit-datetime-edit-day-field {\n    padding-block: 0;\n  }\n\n  ::-webkit-datetime-edit-hour-field {\n    padding-block: 0;\n  }\n\n  ::-webkit-datetime-edit-minute-field {\n    padding-block: 0;\n  }\n\n  ::-webkit-datetime-edit-second-field {\n    padding-block: 0;\n  }\n\n  ::-webkit-datetime-edit-millisecond-field {\n    padding-block: 0;\n  }\n\n  ::-webkit-datetime-edit-meridiem-field {\n    padding-block: 0;\n  }\n\n  ::-webkit-calendar-picker-indicator {\n    line-height: 1;\n  }\n\n  :-moz-ui-invalid {\n    box-shadow: none;\n  }\n\n  button, input:where([type=\"button\"], [type=\"reset\"], [type=\"submit\"]) {\n    appearance: button;\n  }\n\n  ::file-selector-button {\n    appearance: button;\n  }\n\n  ::-webkit-inner-spin-button {\n    height: auto;\n  }\n\n  ::-webkit-outer-spin-button {\n    height: auto;\n  }\n\n  [hidden]:where(:not([hidden=\"until-found\"])) {\n    display: none !important;\n  }\n\n  * {\n    border-color: var(--border);\n    outline-color: var(--ring);\n  }\n\n  @supports (color: color-mix(in lab, red, red)) {\n    * {\n      outline-color: color-mix(in oklab, var(--ring) 50%, transparent);\n    }\n  }\n}\n\n@layer components, utilities;\n\n@property --tw-animation-delay {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 0s;\n}\n\n@property --tw-animation-direction {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: normal;\n}\n\n@property --tw-animation-duration {\n  syntax: \"*\";\n  inherits: false\n}\n\n@property --tw-animation-fill-mode {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: none;\n}\n\n@property --tw-animation-iteration-count {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 1;\n}\n\n@property --tw-enter-blur {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 0;\n}\n\n@property --tw-enter-opacity {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 1;\n}\n\n@property --tw-enter-rotate {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 0;\n}\n\n@property --tw-enter-scale {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 1;\n}\n\n@property --tw-enter-translate-x {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 0;\n}\n\n@property --tw-enter-translate-y {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 0;\n}\n\n@property --tw-exit-blur {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 0;\n}\n\n@property --tw-exit-opacity {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 1;\n}\n\n@property --tw-exit-rotate {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 0;\n}\n\n@property --tw-exit-scale {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 1;\n}\n\n@property --tw-exit-translate-x {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 0;\n}\n\n@property --tw-exit-translate-y {\n  syntax: \"*\";\n  inherits: false;\n  initial-value: 0;\n}\n\n:scope body {\n  --background: var(--dsw-alias-bg-base);\n  --foreground: var(--dsw-alias-label-primary);\n  --card: var(--dsw-alias-bg-layer-1);\n  --popover: var(--dsw-alias-bg-layer-1);\n  --primary: var(--dsw-alias-button-primary-fill);\n  --primary-foreground: var(--dsw-alias-label-primary-foreground);\n  --secondary: var(--dsw-alias-interactive-bg-active);\n  --muted: var(--dsw-alias-bg-layer-2);\n  --muted-foreground: var(--dsw-alias-label-secondary);\n  --destructive: var(--dsw-alias-state-error-primary);\n  --border: var(--dsw-alias-border-l2);\n  --ring: var(--dsw-alias-border-l3);\n  --radius: .625rem;\n}\n\n.dshDesktopOnboardingContent {\n  color: var(--foreground);\n}\n\n.dshDesktopAccountSetup {\n  justify-content: center;\n  align-items: safe center;\n  height: 100%;\n  padding: 64px 32px;\n  display: flex;\n  overflow: auto;\n}\n\n.dshDesktopAccountSetup > div {\n  width: 100%;\n  max-width: 560px;\n}\n\n.dshDesktopAccountSetup h1 {\n  margin-bottom: 24px;\n  font-size: 32px;\n  font-weight: 500;\n}\n\n.dshDesktopAccountSetup p {\n  color: var(--muted-foreground);\n  margin-bottom: 16px;\n  line-height: 1.8;\n}\n\n.dshDesktopAccountActions {\n  flex-wrap: wrap;\n  gap: 16px;\n  margin-top: 32px;\n  display: flex;\n}\n\n.dshDesktopSetupContent {\n  box-sizing: border-box;\n  width: 100%;\n  height: 100%;\n}\n\n.dshSetupWizard {\n  --setup-navigation-inset: clamp(40px, 8.333vw, 120px);\n  flex-direction: column;\n  height: 100%;\n  display: flex;\n}\n\n.dshSetupWizard :is(button, [role=\"radio\"], [role=\"switch\"], label[for]) {\n  cursor: pointer;\n}\n\n.dshSetupWizard :is(button, [role=\"radio\"], [role=\"switch\"], label[for]):is(:disabled, [aria-disabled=\"true\"], [data-disabled]), .dshSetupWizard label:has(:disabled, [aria-disabled=\"true\"], [data-disabled]), .dshSetupWizard fieldset:disabled label[for] {\n  cursor: not-allowed;\n}\n\n.dshSetupProgress {\n  padding: 22px var(--setup-navigation-inset);\n  color: var(--muted-foreground);\n  -webkit-app-region: drag;\n  flex-shrink: 0;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 11px;\n  display: flex;\n}\n\n.dshSetupProgress ol {\n  gap: 7px;\n  display: flex;\n}\n\n.dshSetupProgress li {\n  background: var(--border);\n  border-radius: 6px;\n  width: 6px;\n  height: 6px;\n}\n\n.dshSetupProgress li[aria-current=\"step\"] {\n  background: var(--foreground);\n  width: 22px;\n}\n\n.dshSetupNavigation {\n  padding: 24px var(--setup-navigation-inset) clamp(24px, 7.61vh, 70px);\n  flex-shrink: 0;\n}\n\n.dshSetupMain {\n  flex: 1;\n  min-height: 0;\n  padding: 24px clamp(32px, 6vw, 80px);\n  display: flex;\n  overflow: auto;\n}\n\n.dshSetupFieldset {\n  border: 0;\n  flex-direction: column;\n  width: 100%;\n  min-width: 0;\n  padding: 0;\n  display: flex;\n}\n\n.dshSetupPages {\n  flex-direction: column;\n  flex: 1;\n  justify-content: safe center;\n  display: flex;\n}\n\n.dshSetupWizard :is(.dshSetupPage, .dshSetupWelcome) {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  grid-template-areas: \"copy options\"\n                       \"actions options\";\n  align-items: center;\n  column-gap: clamp(32px, 5vw, 72px);\n  width: 100%;\n  max-width: 960px;\n  margin: auto;\n  padding: 0;\n  display: grid;\n}\n\n.dshSetupWizard .dshSetupCopy {\n  grid-area: copy;\n  align-self: end;\n  margin: 0;\n}\n\n.dshSetupWizard .dshSetupCopy h1 {\n  letter-spacing: -.035em;\n  outline: none;\n  font-size: clamp(30px, 4.4vw, 52px);\n  font-weight: 500;\n  line-height: 1.22;\n}\n\n.dshSetupWizard .dshSetupCopy > p {\n  white-space: pre-line;\n  margin-top: 24px;\n  font-size: 15px;\n  line-height: 1.9;\n}\n\n.dshSetupWizard .dshSetupOptions {\n  box-shadow: none;\n  background: none;\n  border: 0;\n  grid-area: options;\n  margin: 0;\n  padding: 0;\n}\n\n.dshSetupWizard .dshSetupOptions > [data-slot=\"card-content\"] {\n  padding: 0;\n}\n\n.dshSetupWizard .dshSetupOptions label:has([role=\"radio\"]) {\n  border-radius: 16px;\n  align-items: center;\n  padding: 18px 20px;\n}\n\n.dshSetupWizard .dshSetupOptions [role=\"radio\"] {\n  flex-shrink: 0;\n  order: 1;\n  margin-left: auto;\n}\n\n.dshSetupWizard .dshSetupActions {\n  grid-area: actions;\n  justify-content: flex-start;\n  align-self: start;\n  margin-top: 32px;\n}\n\n.dshSetupWizard .dshSetupActions button {\n  min-height: 42px;\n  padding-inline: 20px;\n}\n\n.dshSetupSuccessArtwork {\n  justify-content: center;\n  padding: 32px;\n  display: flex;\n}\n\n.dshSetupSuccessArtwork svg {\n  stroke-width: 1.25px;\n  width: 112px;\n  height: 112px;\n}\n\n@media (max-width: 760px) {\n  .dshSetupWizard :is(.dshSetupPage, .dshSetupWelcome) {\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-areas: \"copy\"\n                         \"options\"\n                         \"actions\";\n    row-gap: 26px;\n    max-width: 500px;\n  }\n\n  .dshSetupWizard .dshSetupActions {\n    margin-top: 0;\n  }\n}\n\n.dshDesktopSetupContent:is([data-platform=\"darwin\"], [data-platform=\"win32\"]) {\n  padding-top: 36px;\n}\n\n.dshDesktopOnboardingContent :is(button, a, input, textarea, select, label, summary, [contenteditable=\"true\"], [role=\"button\"], [role=\"radio\"], [role=\"switch\"], [role=\"checkbox\"], [role=\"tab\"], [role=\"menuitem\"], [role=\"slider\"]) {\n  -webkit-app-region: no-drag;\n}\n\n:scope body [data-slot=\"dialog-overlay\"], :scope body [data-slot=\"dialog-content\"] {\n  z-index: 901;\n  -webkit-app-region: no-drag;\n}\n/*$vite$:1*/ }"; document.head.appendChild(style);
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		react = __toESM(react, 1);
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		let react_dom = require("react-dom");
		react_dom = __toESM(react_dom, 1);
		//#region ../dsh-plugin-desktop/src/product-identity.ts
		/** Stable and Beta identities used to locate each edition's private app data. */
		var DESKTOP_RELEASE_IDENTITIES = Object.freeze({
			stable: Object.freeze({
				releaseChannel: "stable",
				packageName: "dsh-plugin-desktop",
				productName: "DSH Desktop",
				appId: "ai.deepseek.dsh.desktop",
				homeDirectoryName: ".dsh"
			}),
			beta: Object.freeze({
				releaseChannel: "beta",
				packageName: "dsh-plugin-desktop-beta",
				productName: "DSH Desktop Beta",
				appId: "ai.deepseek.dsh.desktop.beta",
				homeDirectoryName: ".dsh-beta"
			})
		});
		/** Stable release-channel identities that must stay aligned with electron-builder. */
		var DESKTOP_PRODUCT_IDENTITY = DESKTOP_RELEASE_IDENTITIES.stable;
		var OTHER_DESKTOP_PRODUCT_IDENTITY = DESKTOP_RELEASE_IDENTITIES.beta;
		var DESKTOP_PACKAGE_NAME = DESKTOP_PRODUCT_IDENTITY.packageName;
		OTHER_DESKTOP_PRODUCT_IDENTITY.packageName;
		DESKTOP_PRODUCT_IDENTITY.productName;
		DESKTOP_PRODUCT_IDENTITY.appId;
		DESKTOP_PRODUCT_IDENTITY.releaseChannel;
		DESKTOP_PRODUCT_IDENTITY.homeDirectoryName;
		//#endregion
		//#region src/client/desktop-settings-styles.ts
		/** Desktop settings section styles, installed independently of presentation mode. */
		var STYLE_ID$1 = "dsh-desktop-settings-styles";
		var CSS$2 = `
.dshDesktopSettings {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: min(100%, 880px);
  padding: 2px 0 36px;
  color: var(--dsw-alias-label-primary);
}
.dshDesktopSettingsHeader h2,
.dshDesktopSettingsGroup h3 {
  margin: 0;
  font-weight: 600;
}
.dshDesktopSettingsHeader h2 { font-size: 22px; line-height: 1.35; }
.dshDesktopSettingsGroup h3 { font-size: 16px; line-height: 1.4; }
.dshDesktopSettings .dshDesktopSettingsGroup h3 { font-size: 13px; line-height: 22px; font-weight: 500; }
.dshDesktopSettingsHeader p,
.dshDesktopSettingsGroupIntro,
.dshDesktopSettingsHint {
  margin: 6px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 1.6;
}
.dshDesktopSettingsGroup {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}
.dshDesktopSettingsCard {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 0 16px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2));
  border-radius: var(--dsw-radius-xl, 16px);
  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2));
}
.dshDesktopSettingsCard:empty { display: none; }
.dshDesktopSettingsCard > :first-child { --desktop-card-space-before: 16px; }
.dshDesktopSettingsCard > :last-child { --desktop-card-space-after: 16px; }
.dshDesktopSettingsCard > :not(.dshDesktopSettingsToggleRow, .dshDesktopSettingsMaterialField, .dshDesktopSettingsUpdateRow, .dshDesktopSettingsExpandableGroup) {
  margin-block: var(--desktop-card-space-before, 8px) var(--desktop-card-space-after, 8px);
}
/* The official SegmentedTabs at the Plugins page's width rules; a label that cannot fit ends in an ellipsis. */
.dshDesktopSettingsTabs {
  align-self: flex-start;
  box-sizing: border-box;
  width: fit-content;
  min-width: 240px;
  max-width: 100%;
}
.dshDesktopSettingsTabs [role="tab"] { min-width: 0; }
.dshDesktopSettingsTabLabel {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dshDesktopSettingsTabPanel {
  display: flex;
  flex-direction: column;
  gap: 28px;
  min-width: 0;
}
.dshDesktopSettingsTabPanel[hidden] { display: none; }
.dshDesktopSettingsList { display: grid; gap: 8px; }
.dshDesktopSettingsChoice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-width: 0;
  padding: 13px 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  box-sizing: border-box;
  width: 100%;
  color: inherit;
  cursor: default;
  text-align: left;
  font: inherit;
}
.dshDesktopSettingsToggleRow,
.dshDesktopSettingsMaterialField,
.dshDesktopSettingsUpdateRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-width: 0;
  padding: 16px 0;
  border: 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 0;
  background: transparent;
}
.dshDesktopSettingsCard > :is(.dshDesktopSettingsToggleRow, .dshDesktopSettingsMaterialField, .dshDesktopSettingsUpdateRow):last-child,
.dshDesktopSettingsCard > .dshDesktopSettingsExpandableGroup:last-child > :last-child,
.dshDesktopSettingsCard > .dshDesktopSettingsExpandableGroup:last-child > .dshDesktopSettingsExpandedRows:last-child > :last-child {
  border-bottom: 0;
}
.dshDesktopSettingsChoice[data-actionable="true"] { cursor: pointer; }
.dshDesktopSettingsChoice[data-actionable="true"]:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dshDesktopSettingsChoice:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.dshDesktopSettingsChoice[data-selected="true"] {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 1px var(--dsw-alias-brand-primary);
}
.dshDesktopSettingsChoice[aria-disabled="true"]:not([data-selected="true"]) { opacity: .58; }
/* Inside Desktop settings, choice cards such as the Profiles use the official settings card material
   (docs/ui-radius.md#settings-cards). A selected card takes the platform fill and the selected border,
   as the default Agent preset does. */
.dshDesktopSettings .dshDesktopSettingsChoice {
  padding: 14px 16px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
  transition: border-color .16s, background .16s;
}
.dshDesktopSettings .dshDesktopSettingsChoice[data-selected="true"] {
  border-color: var(--dsw-alias-border-selected);
  box-shadow: none;
  background: var(--dsw-alias-bg-module-platform);
}
.dshDesktopSettings .dshDesktopSettingsChoice:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}
.dshDesktopSettingsChoiceCopy { display: block; flex: 1; min-width: 0; }
.dshDesktopSettingsToggleCopy {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
}
.dshDesktopSettingsToggleLabel {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}
.dshDesktopSettingsToggleDescription {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  font-weight: 400;
}
.dshDesktopSettingsChoiceAside { flex: 0 0 auto; margin-left: 12px; }
.dshDesktopSettingsDeleteConfirm { display: flex; align-items: flex-end; flex-direction: column; gap: 8px; max-width: 320px; }
.dshDesktopSettingsDeleteWarning { color: var(--dsw-alias-state-warning-primary); font-size: 12px; line-height: 1.4; text-align: right; }
.dshDesktopSettingsDeleteActions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px; }
.dshDesktopSettingsChoiceTitle {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
}
.dshDesktopSettingsChoiceBody {
  display: block;
  margin-top: 3px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.5;
}
.dshDesktopSettingsChoiceLink {
  color: var(--dsw-alias-brand-primary);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
}
.dshDesktopSettingsChoiceLink:hover { text-decoration-thickness: 2px; }
.dshDesktopSettingsChoiceTitle .dshDesktopSettingsChoiceLink {
  text-decoration: none;
}
.dshDesktopSettingsChoiceTitle .dshDesktopSettingsChoiceLink:hover {
  opacity: .82;
}
.dshDesktopSettingsBadge {
  display: inline-flex;
  align-items: center;
  min-height: 20px;
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 400;
}
.dshDesktopSettingsForm {
  display: flex;
  align-items: flex-end;
  gap: 10px;
}
.dshDesktopSettingsField {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.dshDesktopSettingsField > span { width: 100%; }
.dshDesktopSettingsInput {
  width: 100%;
  min-height: 36px;
  box-sizing: border-box;
  padding: 7px 11px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  outline: none;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
}
.dshDesktopSettingsInput:focus-visible {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent);
}
.dshDesktopSettingsButton,
button.dshDesktopSettingsButton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  box-sizing: border-box;
  width: fit-content;
  height: 36px;
  min-width: 90px;
  max-width: 280px;
  padding: 0 14px;
  border: none;
  border-radius: var(--dsw-radius-md, 8px);
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  font: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  white-space: nowrap;
}
.dshDesktopSettingsCard > .dshDesktopSettingsButton {
  align-self: flex-start;
  justify-self: start;
}
.dshDesktopSettingsToolActions {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  flex-wrap: nowrap;
}
.dshDesktopSettingsToolActions .dshDesktopSettingsButton {
  min-width: 0;
  padding: 0 12px;
}
.dshDesktopSettingsDataPath {
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-secondary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  line-height: 18px;
  user-select: text;
}
.dshDesktopSettingsRowActions {
  display: flex;
  flex: 0 0 auto;
  gap: 8px;
}
.dshDesktopSettingsRowActions .dshDesktopSettingsButton {
  min-width: 0;
  padding: 0 12px;
}
.dshDesktopSettingsDataEditorRow {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 4px 0 2px;
}
.dshDesktopSettingsDataEditorRow .dshDesktopSettingsInput {
  flex: 1;
  min-width: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
.dshDesktopSettingsDataEditorRow .dshDesktopSettingsButton {
  min-width: 0;
  padding: 0 12px;
}
.dshDesktopSettingsDataFooter {
  flex-wrap: wrap;
}
.dshDesktopSettingsToolActionsEnd {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}
.dshDesktopSettingsButton:hover:not(:disabled),
button.dshDesktopSettingsButton:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}
a.dshDesktopSettingsButton,
a.dshDesktopSettingsButton:hover {
  color: var(--dsw-alias-label-primary);
  text-decoration: none;
}
.dshDesktopSettingsButtonSecondary,
button.dshDesktopSettingsButtonSecondary {
  color: var(--dsw-alias-label-primary);
}
.dshDesktopSettingsButtonDanger,
button.dshDesktopSettingsButtonDanger {
  color: var(--dsw-alias-state-error-primary);
}
.dshDesktopSettingsButton:disabled,
button.dshDesktopSettingsButton:disabled {
  cursor: default;
  opacity: .45;
}
.dshDesktopNativeActions[data-placement="settings"] {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dshDesktopNativeActions[data-placement="settings"] .dshDesktopNativeActionMenuAnchor { position: relative; }
.dshDesktopNativeActions[data-placement="settings"] .dshDesktopActionMenu {
  position: absolute;
  z-index: 2147483001;
  top: calc(100% + 5px);
  right: 0;
  display: grid;
  grid-auto-flow: row;
  grid-template-columns: minmax(0, 1fr);
  min-width: 220px;
  padding: 5px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 12px 32px color-mix(in srgb, #000 28%, transparent);
  -webkit-app-region: no-drag;
}
.dshDesktopNativeActions[data-placement="settings"] .dshDesktopActionMenuItem {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  min-height: 32px;
  padding: 5px 9px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  text-align: start;
  white-space: nowrap;
}
.dshDesktopNativeActions[data-placement="settings"] .dshDesktopActionMenuItem:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.dshDesktopNativeActions[data-placement="settings"] .dshDesktopActionMenuItem:disabled { cursor: default; opacity: .45; }
.dshDesktopNativeActions[data-placement="settings"] .dshDesktopActionMenuItem svg { width: 14px; height: 14px; stroke-width: 1.8; }
.dshDesktopNativeActions[data-placement="settings"] .dshDesktopActionMenuItem span { flex: 1; }
.dshDesktopSettingsHeaderButton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  line-height: 18px;
}
.dshDesktopSettingsHeaderButton svg { width: 14px; height: 14px; margin-left: 5px; }
.dshDesktopSettingsHeaderButton:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.dshDesktopSettingsHeaderButton:disabled { cursor: not-allowed; opacity: .4; }
.dshDesktopNativeActionError {
  max-width: 260px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 11px;
  line-height: 1.4;
}
.dshDesktopTopbarRestart {
  position: absolute;
  top: 11px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  height: 28px;
  pointer-events: auto;
  -webkit-app-region: no-drag;
}
/* macOS: dock inside the expanded sidebar's top strip beside the sidebar toggle
   (to its left outside fullscreen, to its right in fullscreen), and fall back to
   shell.overlay right of shell.leading when collapsed or in a closed drawer. */
html[data-platform='darwin'] .dshDesktopTopbarRestart[data-placement='sidebar'] {
  position: static;
  top: auto;
  right: auto;
  left: auto;
  flex: none;
  order: -1;
  margin-right: 4px;
}
html[data-platform='darwin'][data-fullscreen] .dshDesktopTopbarRestart[data-placement='sidebar'] {
  order: 1;
  margin-right: 0;
  margin-left: 8px;
}
html[data-platform='darwin'] .dshDesktopTopbarRestart:not([data-placement='sidebar']) {
  left: 88px;
  right: auto;
}
html[data-platform='darwin']:not([data-fullscreen]) :is([data-sidebar-collapsed], [data-sidebar-drawer]) .dshDesktopTopbarRestart:not([data-placement='sidebar']) {
  left: 160px;
}
html[data-platform='darwin']:not([data-fullscreen]) :is([data-sidebar-collapsed], [data-sidebar-drawer]):has(> [data-shell-leading]):not(:has(> [data-shell-leading] button:nth-of-type(2))) .dshDesktopTopbarRestart:not([data-placement='sidebar']) {
  left: 124px;
}
html[data-platform='darwin']:not([data-fullscreen]) :has(> [data-shell-overlay]):has([data-desktop-topbar-restart]):is([data-sidebar-collapsed], [data-sidebar-drawer]) {
  --dsh-frame-leading-clearance: 196px;
}
html[data-platform='darwin']:not([data-fullscreen]) :has(> [data-shell-overlay]):has([data-desktop-topbar-restart]):is([data-sidebar-collapsed], [data-sidebar-drawer]):has(> [data-shell-leading]):not(:has(> [data-shell-leading] button:nth-of-type(2))) {
  --dsh-frame-leading-clearance: 160px;
}
html[data-platform='darwin'][data-fullscreen] .dshDesktopTopbarRestart:not([data-placement='sidebar']) {
  left: 48px;
}
html[data-platform='darwin'][data-fullscreen] :is([data-sidebar-collapsed], [data-sidebar-drawer]) .dshDesktopTopbarRestart:not([data-placement='sidebar']) {
  left: 84px;
}
html[data-platform='darwin'][data-fullscreen] :is([data-sidebar-collapsed], [data-sidebar-drawer]):has(> [data-shell-leading]):not(:has(> [data-shell-leading] button:nth-of-type(2))) .dshDesktopTopbarRestart:not([data-placement='sidebar']) {
  left: 48px;
}
html[data-platform='darwin'][data-fullscreen] :has(> [data-shell-overlay]):has([data-desktop-topbar-restart]):is([data-sidebar-collapsed], [data-sidebar-drawer]) {
  --dsh-frame-leading-clearance: 120px;
}
html[data-platform='darwin'][data-fullscreen] :has(> [data-shell-overlay]):has([data-desktop-topbar-restart]):is([data-sidebar-collapsed], [data-sidebar-drawer]):has(> [data-shell-leading]):not(:has(> [data-shell-leading] button:nth-of-type(2))) {
  --dsh-frame-leading-clearance: 84px;
}
html[data-windows-titlebar] .dshDesktopTopbarRestart {
  top: 0;
  left: auto;
  right: clamp(12px, calc(100% - env(titlebar-area-x, 0px) - env(titlebar-area-width, calc(100% - 138px)) + 8px), 240px);
  height: var(--dsh-windows-titlebar-height, 40px);
}
html[data-windows-titlebar][data-fullscreen] .dshDesktopTopbarRestart {
  right: 12px;
}
.dshDesktopTopbarRestartButton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dshDesktopTopbarRestartButton:hover:not(:disabled),
.dshDesktopTopbarRestartButton[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.dshDesktopTopbarRestartButton:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}
html[data-input-modality='pointer'] .dshDesktopTopbarRestartButton:focus-visible {
  outline-color: transparent;
}
.dshDesktopTopbarRestartButton:disabled {
  cursor: default;
  opacity: .45;
}
.dshDesktopTopbarRestartButton[data-busy] svg {
  animation: dshDesktopTopbarSpin 1s linear infinite;
}
[role="menu"].dshDesktopTopbarRestartMenu {
  --dsh-menu-window-top: 12px;
}
@keyframes dshDesktopTopbarSpin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .dshDesktopTopbarRestartButton[data-busy] svg { animation: none; }
}
/* On Linux (no macOS top-left strip or dedicated Windows caption row), reserve room at
   the top-right of whichever surface reaches the window's right edge so the topbar
   restart button never overlaps ConversationHeader, SidebarRight, or Plugins controls. */
html[data-platform='linux'] :has(> [data-shell-overlay] [data-desktop-topbar-restart]):not(:has([data-sidebar-right-session]:not([hidden]) [data-sidebar-right-open])) header:has([data-conversation-header-leading]) {
  padding-right: 64px;
}
html[data-platform='linux'] :has(> [data-shell-overlay] [data-desktop-topbar-restart]):not(:has([data-sidebar-right-session]:not([hidden]) [data-sidebar-right-open])) header:has([data-conversation-header-leading]):has([data-conversation-header-corner]:empty) {
  padding-right: 48px;
}
html[data-platform='linux'] :has(> [data-shell-overlay] [data-desktop-topbar-restart]):not([data-rightbar-fullscreen]) [data-sidebar-right-session]:not([hidden]) [data-sidebar-right-open] [data-dockkit-strip]:has([data-sidebar-right-toggle]) {
  padding-right: 48px;
}
html[data-platform='linux'] :has(> [data-shell-overlay] [data-desktop-topbar-restart]) [data-plugin-bar] {
  padding-right: max(var(--plugin-page-inset, 48px), 48px);
}
.dshDesktopSettingsIconChoices { display: flex; flex: 0 0 auto; gap: 8px; }
.dshDesktopSettingsIconChoice,
button.dshDesktopSettingsIconChoice {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  width: 72px;
  padding: 8px 6px 6px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  line-height: 18px;
}
.dshDesktopSettingsIconChoice :is(picture, img) { display: block; }
.dshDesktopSettingsIconChoice img { width: 40px; height: 40px; }
.dshDesktopSettingsIconChoice:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.dshDesktopSettingsIconChoice:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.dshDesktopSettingsIconChoice[aria-checked="true"] {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 1px var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary);
}
.dshDesktopSettingsIconChoice:disabled { cursor: not-allowed; }
.dshDesktopSettingsIconChoice:disabled:not([aria-checked="true"]) { opacity: .58; }
.dshDesktopSettingsMaterialCopy { min-width: 0; }
.dshDesktopSettingsSelect,
button.dshDesktopSettingsSelect {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex: 0 0 auto;
  height: 36px;
  padding: 0 14px;
  border: none;
  border-radius: var(--dsw-radius-md, 8px);
  background-color: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
  white-space: nowrap;
}
.dshDesktopSettingsSelect:hover:not(:disabled),
button.dshDesktopSettingsSelect:hover:not(:disabled) {
  background-color: var(--dsw-alias-interactive-bg-hover);
}
.dshDesktopSettingsSelect:disabled,
button.dshDesktopSettingsSelect:disabled {
  cursor: default;
  opacity: .45;
}
.dshDesktopSettingsSelectChevron {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.dshDesktopSettingsNotice,
.dshDesktopSettingsError,
.dshDesktopSettingsSuccess {
  margin: 0;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 1.55;
}
.dshDesktopSettingsNotice { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); }
.dshDesktopSettingsError { color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
.dshDesktopSettingsSuccess { color: var(--dsw-alias-state-success-primary); background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent); }
.dshDesktopSettingsExpandableGroup,
.dshDesktopSettingsExpandedRows {
  display: flex;
  flex-direction: column;
}
.dshDesktopSettingsToggleControl {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
}
.dshDesktopSettingsExpander {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: var(--dsw-radius-xs, 4px);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
}
.dshDesktopSettingsExpander:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dshDesktopSettingsExpander:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
.dshDesktopSettingsExpander svg {
  transition: transform var(--ds-transition-duration-fast, 120ms) var(--ds-ease-in-out, ease);
}
.dshDesktopSettingsExpander[aria-expanded="true"] svg {
  transform: rotate(180deg);
}
.dshDesktopSettingsToggle {
  box-sizing: border-box;
  position: relative;
  flex: 0 0 auto;
  width: 36px;
  height: 20px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-border-l3);
  cursor: pointer;
}
.dshDesktopSettingsToggle[aria-checked="true"] {
  background: var(--dsw-alias-brand-primary);
}
.dshDesktopSettingsToggle:disabled { cursor: default; opacity: .5; }
.dshDesktopSettingsToggle:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
.dshDesktopSettingsToggleKnob {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-label-primary-foreground);
  transition: transform 120ms ease;
}
.dshDesktopSettingsToggle[aria-checked="false"] .dshDesktopSettingsToggleKnob {
  background: var(--dsw-alias-switch-thumb);
}
.dshDesktopSettingsToggle[aria-checked="true"] .dshDesktopSettingsToggleKnob {
  transform: translateX(16px);
}
.dshDesktopSettingsLanStatus {
  display: grid;
  gap: 3px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2);
}
.dshDesktopSettingsLanStatus[data-state="ready"] .dshDesktopSettingsBadge {
  color: var(--dsw-alias-state-success-primary);
}
.dshDesktopSettingsLanStatus[data-state="failed"] .dshDesktopSettingsBadge {
  color: var(--dsw-alias-state-error-primary);
}
.dshDesktopSettingsLanStatus code,
.dshDesktopSettingsLanFingerprint code {
  overflow-wrap: anywhere;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
}
.dshDesktopSettingsLanFingerprint {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.5;
}
.dshDesktopSettingsUrls {
  display: grid;
  gap: 5px;
  padding: 12px 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
}
.dshDesktopSettingsUrls a {
  width: fit-content;
  max-width: 100%;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-brand-primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
}
.dshDesktopSettingsUrlRow {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 8px 10px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
}
.dshDesktopSettingsUrlRow a {
  flex: 1;
  min-width: 0;
  width: auto;
  white-space: nowrap;
  overflow-x: auto;
  overflow-wrap: normal;
  padding-block: 4px;
  text-decoration: none;
}
.dshDesktopSettingsUrlCopy {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.dshDesktopSettingsUrlCopy:hover { background: var(--dsw-alias-bg-layer-2); }
.dshDesktopSettingsUrlCopy:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshDesktopSettingsUrlCopy:disabled { opacity: 0.5; cursor: wait; }
.dshDesktopSettingsDialogBackdrop {
  position: fixed;
  z-index: 2147483002;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
  background: color-mix(in srgb, #000 55%, transparent);
}
.dshDesktopSettingsDialog {
  width: min(440px, 100%);
  box-sizing: border-box;
  padding: 20px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 24px 64px color-mix(in srgb, #000 38%, transparent);
}
.dshDesktopSettingsDialog h3 { margin: 0; color: var(--dsw-alias-state-error-primary); font-size: 16px; }
.dshDesktopSettingsDialog p { margin: 12px 0 0; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 1.65; }
.dshDesktopSettingsDialogActions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 20px; }
@media (max-width: 720px) {
  .dshDesktopSettingsChoice,
  .dshDesktopSettingsUpdateRow,
  .dshDesktopSettingsToggleRow { align-items: flex-start; }
  .dshDesktopSettingsForm,
  .dshDesktopSettingsDataEditorRow { align-items: stretch; flex-direction: column; }
}
/* Chromium's Windows and Linux <select> popup takes its fill from the control's
   own background-color and its text from the inherited color. Upstream's
   transparent selects (voice input, Cordis) therefore open a white popup with
   the dark palette's light text. An opaque option fill keeps that list readable;
   the closed control is unchanged, and macOS's native menu ignores it. */
body[data-ds-dark-theme] select :is(option, optgroup) { background-color: var(--dsw-alias-bg-layer-2); }
`;
		/** Install one scoped stylesheet; tolerate headless Client boot. */
		function installDesktopSettingsStyles(owner = DESKTOP_PACKAGE_NAME) {
			if (typeof document === "undefined") return () => {};
			if (document.getElementById(STYLE_ID$1) !== null) return () => {};
			const style = document.createElement("style");
			style.id = STYLE_ID$1;
			style.dataset.plugin = owner;
			style.dataset.pluginCss = `${owner}/desktop-settings`;
			style.textContent = CSS$2;
			document.head.appendChild(style);
			return () => {
				style.remove();
			};
		}
		//#endregion
		//#region src/client/sidebar-footer-styles.ts
		/**
		* Sidebar footer layout owned by Desktop Next.
		*
		* Upstream renders `sidebar.footer.action` as a `display: contents` anchor
		* inside a `flex-wrap: nowrap` row container, so several full-width launchers
		* become flex siblings on one line and crush each other, whereas a hard
		* `flex-direction: column` override stacks compact icon-only actions one per
		* row in the middle of an expanded sidebar. Next uses a balanced multi-column
		* grid in the expanded sidebar by default — keeping full-width launchers on
		* their own `1 / -1` rows while distributing compact icon actions evenly across
		* balanced rows and aligned columns — and switches back to a single vertical
		* column when the sidebar collapses into its narrow rail or when the user
		* disables the horizontal layout compatibility toggle.
		*/
		var STYLE_ID = "dsh-desktop-sidebar-footer-styles";
		var SIDEBAR_FOOTER_COMPAT_ATTRIBUTE = "data-dsh-sidebar-footer-compat";
		var SIDEBAR_FOOTER_BALANCED_ATTRIBUTE = "data-dsh-sidebar-footer-balanced";
		var FOOTER_SLOT_SELECTOR = "[data-slot=\"sidebar.footer.action\"]";
		var FOOTER_ITEM_ATTRIBUTE = "data-dsh-footer-item";
		var GRID_COLUMNS_VAR = "--dsh-footer-grid-columns";
		var COMPACT_COLUMN_GAP = 6;
		var MAX_COMPACT_ITEM_WIDTH = 96;
		var IGNORED_TEXT_TAGS = /* @__PURE__ */ new Set([
			"SVG",
			"STYLE",
			"SCRIPT",
			"NOSCRIPT",
			"TEMPLATE"
		]);
		var CSS$1 = `
body [data-slot="sidebar.footer.action"] {
  display: grid !important;
  box-sizing: border-box;
  grid-template-columns: var(--dsh-footer-grid-columns, repeat(4, minmax(0, 1fr)));
  align-items: center;
  column-gap: 6px;
  row-gap: 4px;
  min-width: 0;
  width: calc(100% + 8px);
  margin-inline: -4px;
  max-height: min(40vh, 240px);
  padding: 0 4px;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
}
html[data-dsh-sidebar-footer-balanced="off"]:not([data-dsh-sidebar-footer-compat="off"]) body [data-slot="sidebar.footer.action"] {
  display: flex !important;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: flex-start;
  column-gap: 4px;
}
body [class*="collapsed"] [data-slot="sidebar.footer.action"],
html[data-dsh-sidebar-footer-balanced="off"] body [class*="collapsed"] [data-slot="sidebar.footer.action"],
html[data-dsh-sidebar-footer-compat="off"] body [data-slot="sidebar.footer.action"] {
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) !important;
  justify-items: center;
}
body [data-slot="sidebar.footer.action"] > [data-slot-item] > * {
  grid-column: 1 / -1;
  justify-self: stretch;
  flex: 0 0 100%;
  min-width: 0;
  max-width: 100%;
}
body [data-slot="sidebar.footer.action"] > [data-slot-item] > [data-dsh-footer-item="compact"] {
  grid-column: span 1;
  justify-self: center;
  flex: 0 0 auto;
  width: max-content !important;
  max-width: 100%;
  padding-inline: 0 !important;
  order: 1;
}
body [class*="collapsed"] [data-slot="sidebar.footer.action"] > [data-slot-item] > *,
html[data-dsh-sidebar-footer-compat="off"] body [data-slot="sidebar.footer.action"] > [data-slot-item] > [data-dsh-footer-item="compact"] {
  grid-column: 1 / -1;
  justify-self: center;
}
`;
		function hasVisibleLabelText(node) {
			if (node.nodeType === 3) return (node.textContent ?? "").trim().length > 0;
			if (node.nodeType !== 1) return false;
			const el = node;
			if (typeof el.tagName === "string" && IGNORED_TEXT_TAGS.has(el.tagName.toUpperCase())) return false;
			const children = el.childNodes;
			if (!children) return false;
			for (let i = 0; i < children.length; i += 1) {
				const child = children[i];
				if (child && hasVisibleLabelText(child)) return true;
			}
			return false;
		}
		/**
		* Compute a balanced column count for compact footer items so multi-row wraps
		* divide evenly (e.g. 6 items wrap as 3+3 instead of greedy 5+1).
		*/
		function computeBalancedColumnCount(widths, containerWidth, columnGap = COMPACT_COLUMN_GAP) {
			const count = widths.length;
			if (count === 0) return 1;
			const available = Math.max(containerWidth, 1);
			const fitsColumns = (cols) => {
				let total = (cols - 1) * columnGap;
				for (let c = 0; c < cols; c += 1) {
					let colMax = 0;
					for (let i = c; i < count; i += cols) {
						const w = widths[i] ?? 0;
						if (w > colMax) colMax = w;
					}
					total += colMax;
				}
				return total <= available;
			};
			let maxCols = 1;
			for (let cols = count; cols >= 1; cols -= 1) if (fitsColumns(cols)) {
				maxCols = cols;
				break;
			}
			const minRows = Math.ceil(count / maxCols);
			if (minRows === 1) {
				if (count < 3) {
					const maxItemWidth = Math.max(...widths, 28);
					return Math.max(count, Math.min(4, Math.floor((available + columnGap) / (maxItemWidth + columnGap))));
				}
				return count;
			}
			const idealCols = Math.ceil(count / minRows);
			for (let cols = idealCols; cols <= maxCols; cols += 1) if (fitsColumns(cols)) return cols;
			return maxCols;
		}
		/** Build the CSS `grid-template-columns` value for balanced compact footer items. */
		function computeBalancedGridTemplate(widths, containerWidth, columnGap = COMPACT_COLUMN_GAP) {
			const cols = computeBalancedColumnCount(widths, containerWidth, columnGap);
			if (cols <= 1 || widths.length === 0) return "minmax(0, 1fr)";
			const equalColWidth = (Math.max(containerWidth, 1) - (cols - 1) * columnGap) / cols;
			const colMaxes = [];
			for (let c = 0; c < cols; c += 1) {
				let colMax = 28;
				for (let i = c; i < widths.length; i += cols) {
					const w = widths[i] ?? 0;
					if (w > colMax) colMax = w;
				}
				colMaxes.push(colMax);
			}
			if (Math.max(...colMaxes) <= equalColWidth) return `repeat(${cols}, minmax(0, 1fr))`;
			return colMaxes.map((w) => `minmax(0, ${Math.max(w, 1)}fr)`).join(" ");
		}
		function setAttrIfChanged(el, name, value) {
			if (el.getAttribute?.(name) !== value) el.setAttribute?.(name, value);
		}
		/**
		* The elements the footer lays out. dsh 0.2.3 renders each list entry inside a `display: contents`
		* `[data-slot-item]` root, so the entry's own elements are the grid items.
		* @param slot - the `sidebar.footer.action` outlet.
		* @returns the elements of every entry, in order.
		*/
		function footerItems(slot) {
			return (slot.children ? Array.from(slot.children) : []).flatMap((child) => child.hasAttribute?.("data-slot-item") && child.children ? Array.from(child.children) : [child]);
		}
		/**
		* Measure and balance the entries of a `sidebar.footer.action` slot element.
		*
		* Uses strict write -> read -> write batching so setting attributes never
		* interleaves with `getBoundingClientRect()` / `scrollWidth` reads (avoiding
		* synchronous layout thrashing).
		*/
		function balanceSidebarFooterSlot(slot, knownSlotWidth) {
			const children = footerItems(slot);
			if (children.length === 0) return;
			const compactCandidates = [];
			for (const child of children) if (hasVisibleLabelText(child)) setAttrIfChanged(child, FOOTER_ITEM_ATTRIBUTE, "full");
			else {
				setAttrIfChanged(child, FOOTER_ITEM_ATTRIBUTE, "compact");
				compactCandidates.push(child);
			}
			const rawWidth = knownSlotWidth || slot.clientWidth || (typeof slot.getBoundingClientRect === "function" ? Math.floor(slot.getBoundingClientRect().width) : 0) || 216;
			const containerWidth = Math.max(rawWidth - 8, 120);
			const compactWidths = [];
			const oversizedChildren = [];
			for (const child of compactCandidates) {
				const rectW = typeof child.getBoundingClientRect === "function" ? Math.ceil(child.getBoundingClientRect().width) : 0;
				const naturalWidth = Math.max(rectW, child.scrollWidth ?? 0, 28);
				if (naturalWidth > MAX_COMPACT_ITEM_WIDTH || naturalWidth > containerWidth * .55) oversizedChildren.push(child);
				else compactWidths.push(naturalWidth);
			}
			for (const child of oversizedChildren) setAttrIfChanged(child, FOOTER_ITEM_ATTRIBUTE, "full");
			const template = computeBalancedGridTemplate(compactWidths, containerWidth, COMPACT_COLUMN_GAP);
			if (slot.style?.getPropertyValue?.(GRID_COLUMNS_VAR) !== template) slot.style?.setProperty?.(GRID_COLUMNS_VAR, template);
		}
		function syncAllSidebarFooterSlots() {
			if (typeof document === "undefined" || typeof document.querySelectorAll !== "function") return;
			const slots = document.querySelectorAll(FOOTER_SLOT_SELECTOR);
			for (const slot of slots) balanceSidebarFooterSlot(slot);
		}
		/** Toggle the expanded sidebar footer row layout compatibility mode. */
		function setSidebarFooterCompat(enabled) {
			if (typeof document === "undefined") return;
			const root = document.documentElement;
			if (!root) return;
			if (enabled) {
				if (typeof root.removeAttribute === "function") root.removeAttribute(SIDEBAR_FOOTER_COMPAT_ATTRIBUTE);
				else if (root.dataset) delete root.dataset.dshSidebarFooterCompat;
			} else if (typeof root.setAttribute === "function") root.setAttribute(SIDEBAR_FOOTER_COMPAT_ATTRIBUTE, "off");
			else if (root.dataset) root.dataset.dshSidebarFooterCompat = "off";
			syncAllSidebarFooterSlots();
		}
		/** Toggle the balanced multi-column grid distribution for compact footer items. */
		function setSidebarFooterBalanced(enabled) {
			if (typeof document === "undefined") return;
			const root = document.documentElement;
			if (!root) return;
			if (enabled) {
				if (typeof root.removeAttribute === "function") root.removeAttribute(SIDEBAR_FOOTER_BALANCED_ATTRIBUTE);
				else if (root.dataset) delete root.dataset.dshSidebarFooterBalanced;
			} else if (typeof root.setAttribute === "function") root.setAttribute(SIDEBAR_FOOTER_BALANCED_ATTRIBUTE, "off");
			else if (root.dataset) root.dataset.dshSidebarFooterBalanced = "off";
			syncAllSidebarFooterSlots();
		}
		/** Install the footer layout sheet and balanced-grid observer; tolerate headless Client boot. */
		function installSidebarFooterStyles() {
			if (typeof document === "undefined") return () => {};
			let style = document.getElementById(STYLE_ID);
			if (style) style.textContent = CSS$1;
			else {
				style = document.createElement("style");
				style.id = STYLE_ID;
				style.dataset.plugin = "dsh-desktop-next";
				style.textContent = CSS$1;
				document.head.appendChild(style);
			}
			const observedResizeSlots = /* @__PURE__ */ new WeakSet();
			const observedMutationTargets = /* @__PURE__ */ new WeakSet();
			const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver((entries) => {
				for (const entry of entries) if (entry.target instanceof HTMLElement) balanceSidebarFooterSlot(entry.target, Math.floor(entry.contentRect?.width ?? 0));
			}) : null;
			let scheduled = false;
			let bootstrapObserver = null;
			let bootstrapActive = false;
			const scheduleRefresh = () => {
				if (scheduled) return;
				scheduled = true;
				queueMicrotask(() => {
					scheduled = false;
					refresh();
				});
			};
			const slotMutationObserver = typeof MutationObserver !== "undefined" ? new MutationObserver(() => {
				scheduleRefresh();
			}) : null;
			const refresh = () => {
				if (typeof document.querySelectorAll !== "function") return;
				const slots = document.querySelectorAll(FOOTER_SLOT_SELECTOR);
				if (slots.length === 0) {
					if (bootstrapObserver && !bootstrapActive && document.body) {
						bootstrapActive = true;
						bootstrapObserver.observe(document.body, {
							childList: true,
							subtree: true
						});
					}
					return;
				}
				if (bootstrapObserver && bootstrapActive) {
					bootstrapObserver.disconnect();
					bootstrapActive = false;
				}
				for (const slot of slots) {
					if (resizeObserver && !observedResizeSlots.has(slot)) {
						observedResizeSlots.add(slot);
						resizeObserver.observe(slot);
					}
					if (slotMutationObserver && !observedMutationTargets.has(slot)) {
						observedMutationTargets.add(slot);
						slotMutationObserver.observe(slot, {
							childList: true,
							subtree: true
						});
						if (slot.parentElement && !observedMutationTargets.has(slot.parentElement)) {
							observedMutationTargets.add(slot.parentElement);
							slotMutationObserver.observe(slot.parentElement, { childList: true });
						}
					}
					balanceSidebarFooterSlot(slot);
				}
			};
			bootstrapObserver = typeof MutationObserver !== "undefined" ? new MutationObserver((mutations) => {
				for (const mutation of mutations) for (let i = 0; i < mutation.addedNodes.length; i += 1) {
					const node = mutation.addedNodes[i];
					if (node instanceof Element && (node.matches?.(FOOTER_SLOT_SELECTOR) || node.querySelector?.(FOOTER_SLOT_SELECTOR) !== null)) {
						scheduleRefresh();
						return;
					}
				}
			}) : null;
			refresh();
			return () => {
				bootstrapObserver?.disconnect();
				slotMutationObserver?.disconnect();
				resizeObserver?.disconnect();
				style?.remove();
				setSidebarFooterCompat(true);
				setSidebarFooterBalanced(true);
			};
		}
		/** The choices Desktop settings and the recovery assistant offer. */
		var HOST_STARTUP_TIMEOUT_PRESETS = [
			60,
			120,
			180,
			300,
			600,
			"none"
		];
		/**
		* @param zh - Whether the interface is Chinese.
		* @returns The setting's title in Desktop settings, the recovery assistant and its notice.
		*/
		function hostStartupLimitTitle(zh) {
			return zh ? "插件服务（Host）启动时限" : "Plugin service (Host) startup limit";
		}
		/**
		* @param value - A limit.
		* @param zh - Whether the interface is Chinese.
		* @returns Its label in Desktop settings and the recovery assistant.
		*/
		function hostStartupTimeoutLabel(value, zh) {
			if (value === "none") return zh ? "不限时" : "No limit";
			const seconds = zh ? `${String(value)} 秒` : `${String(value)} seconds`;
			return value === 120 ? `${seconds}${zh ? "（默认）" : " (default)"}` : seconds;
		}
		var DEFAULT_PREFERENCES = Object.freeze({
			closeToTray: true,
			macosMaterial: "transparent",
			windowsMaterial: "off",
			linuxMaterial: "off",
			browserAccess: false,
			networkExposure: "loopback",
			port: 0,
			lanPort: 0,
			logLevel: "info",
			developerLogging: false,
			sidebarFooterCompat: true,
			sidebarFooterBalanced: true,
			notifications: true,
			turnCompleted: true,
			turnFailed: true,
			jobCompleted: false,
			jobFailed: false,
			scheduleCompleted: true,
			scheduleFailed: true,
			hostStartupTimeout: 120,
			appIcon: "default",
			topbarRestart: true,
			experienceProgram: true
		});
		Object.freeze({
			...DEFAULT_PREFERENCES,
			macosMaterial: "off",
			windowsMaterial: "off",
			linuxMaterial: "off",
			browserAccess: false,
			networkExposure: "loopback",
			port: 0,
			lanPort: 0,
			logLevel: "info",
			developerLogging: false,
			sidebarFooterCompat: true,
			sidebarFooterBalanced: true,
			notifications: false,
			turnCompleted: false,
			turnFailed: false,
			jobCompleted: false,
			jobFailed: false,
			scheduleCompleted: false,
			scheduleFailed: false,
			hostStartupTimeout: 60,
			experienceProgram: false
		});
		//#endregion
		//#region src/client/settings-adapter.ts
		var shellFields = {
			macosMaterial: "macosMaterial",
			windowsMaterial: "windowsMaterial",
			linuxMaterial: "linuxMaterial",
			port: "port",
			openBrowser: "browserAccess",
			networkExposure: "networkExposure",
			logLevel: "logLevel",
			sidebarFooterCompat: "sidebarFooterCompat",
			sidebarFooterBalanced: "sidebarFooterBalanced",
			topbarRestart: "topbarRestart",
			experienceProgram: "experienceProgram"
		};
		var notificationFields = {
			enabled: "notifications",
			notifyOnTurnCompletion: "turnCompleted",
			notifyOnTurnFailure: "turnFailed",
			notifyOnJobCompletion: "jobCompleted",
			notifyOnJobFailure: "jobFailed",
			notifyOnScheduleCompletion: "scheduleCompleted",
			notifyOnScheduleFailure: "scheduleFailed"
		};
		function projectSettings(state, links = {
			localUrl: null,
			lanUrls: []
		}) {
			const enabled = !state.safeMode && state.phase === "ready";
			const market = state.features.market ? "community-market" : "disabled";
			const lan = state.lan;
			const lanUrls = links.lanUrls;
			return {
				current: state.selected,
				profiles: state.profiles.map((name) => ({
					name,
					exists: true,
					webCapable: !state.unavailableProfiles.includes(name),
					selectable: !state.unavailableProfiles.includes(name),
					deletable: name !== state.selected && name !== "desktop"
				})),
				aa: {
					requested: state.features.remoteControl,
					effective: enabled && state.features.remoteControl
				},
				market: {
					requested: market,
					effective: enabled ? market : "disabled",
					legacyDefaulted: false
				},
				web: {
					localUrl: links.localUrl ?? "",
					lanUrls,
					lanState: lan?.state ?? "inactive",
					lanError: lan?.errorCode ?? null,
					lanCaFingerprint: lan?.caFingerprint ?? null,
					lanCaUrls: lanUrls.map((value) => new URL("/.well-known/dsh-desktop-ca.crt", value).href)
				}
			};
		}
		var NextSettingsAdapter = class {
			bridge;
			current;
			persisted;
			pendingSaves = 0;
			listeners = /* @__PURE__ */ new Set();
			tail = Promise.resolve();
			reading;
			shellSnapshot = this.snapshot();
			notificationSnapshot = this.snapshot();
			constructor(bridge) {
				this.bridge = bridge;
			}
			getSnapshot = () => this.current;
			subscribe = (listener) => {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			};
			desktopSettings = {
				getSnapshot: () => this.shellSnapshot,
				subscribe: this.subscribe,
				set: (field, value) => this.setField(shellFields, field, value)
			};
			notificationSettings = {
				getSnapshot: () => this.notificationSnapshot,
				subscribe: this.subscribe,
				set: (field, value) => this.setField(notificationFields, field, value)
			};
			snapshot(value, writable = false) {
				return {
					status: value ? "ready" : "loading",
					value,
					base: void 0,
					user: void 0,
					revision: void 0,
					writable
				};
			}
			applyState(state) {
				if (JSON.stringify(state) === JSON.stringify(this.current)) return;
				const previous = this.current;
				this.current = state;
				const p = state.preferences;
				const shellWritable = !state.safeMode;
				const notificationWritable = !state.safeMode && state.notificationsAvailable;
				const nextShell = {
					mode: "compatibility",
					macosMaterial: p.macosMaterial,
					windowsMaterial: p.windowsMaterial,
					linuxMaterial: p.linuxMaterial,
					port: p.port,
					openBrowser: p.browserAccess,
					networkExposure: p.networkExposure,
					logLevel: p.logLevel,
					sidebarFooterCompat: p.sidebarFooterCompat ?? true,
					sidebarFooterBalanced: p.sidebarFooterBalanced ?? true,
					topbarRestart: p.topbarRestart ?? true,
					experienceProgram: p.experienceProgram ?? true
				};
				const nextNotification = {
					enabled: p.notifications,
					notifyOnTurnCompletion: p.turnCompleted,
					notifyOnTurnFailure: p.turnFailed,
					notifyOnJobCompletion: p.jobCompleted,
					notifyOnJobFailure: p.jobFailed,
					notifyOnScheduleCompletion: p.scheduleCompleted,
					notifyOnScheduleFailure: p.scheduleFailed
				};
				if (!previous || this.shellSnapshot.writable !== shellWritable || JSON.stringify(this.shellSnapshot.value) !== JSON.stringify(nextShell)) this.shellSnapshot = this.snapshot(nextShell, shellWritable);
				if (!previous || this.notificationSnapshot.writable !== notificationWritable || JSON.stringify(this.notificationSnapshot.value) !== JSON.stringify(nextNotification)) this.notificationSnapshot = this.snapshot(nextNotification, notificationWritable);
				for (const listener of this.listeners) listener();
			}
			refresh = () => this.reading ??= this.bridge.state().then((state) => {
				this.persisted = state;
				if (this.pendingSaves === 0 || !this.current) this.applyState(state);
				return state;
			}).finally(() => {
				this.reading = void 0;
			});
			enqueue(operation) {
				const next = this.tail.then(operation);
				this.tail = next.catch(() => {});
				return next;
			}
			async settle() {
				await this.reading?.catch(() => {});
				return this.refresh();
			}
			command = (command) => this.enqueue(async () => {
				try {
					await this.bridge.command(command);
				} finally {
					await this.settle();
				}
			});
			pickDataDirectory = async () => {
				const result = await this.bridge.command({ type: "pick-data-directory" });
				return typeof result === "string" ? result : null;
			};
			savePreferences = (patch) => {
				this.pendingSaves += 1;
				if (this.current && !this.current.safeMode) {
					const requiresLanConfirm = patch.networkExposure === "lan" && (!this.current.preferences.browserAccess || this.current.preferences.networkExposure !== "lan");
					const requiresPortConfirm = patch.port !== void 0 && patch.port !== this.current.preferences.port || patch.lanPort !== void 0 && patch.lanPort !== this.current.preferences.lanPort;
					if (!requiresLanConfirm && !requiresPortConfirm) {
						const preferences = {
							...this.current.preferences,
							...patch
						};
						if (!preferences.browserAccess) preferences.networkExposure = "loopback";
						this.applyState({
							...this.current,
							preferences
						});
					}
				}
				return this.enqueue(async () => {
					try {
						const preferences = {
							...(this.persisted ?? await this.refresh()).preferences,
							...patch
						};
						if (!preferences.browserAccess) preferences.networkExposure = "loopback";
						await this.bridge.command({
							type: "preferences",
							preferences
						});
					} finally {
						this.pendingSaves -= 1;
						await this.settle();
					}
				});
			};
			/**
			* dsh 0.1.7's ConfigForm.set resolves true for Host acceptance and false for a
			* refused or skipped write; this bridge has no refusal path — a rejected save
			* rejects here — so a settled save is always an acceptance.
			*/
			setField(fields, field, value) {
				const key = Object.hasOwn(fields, field) ? fields[field] : void 0;
				if (!key) return Promise.reject(/* @__PURE__ */ new Error("Unsupported Desktop preference"));
				return this.savePreferences({ [key]: value }).then(() => true);
			}
			async readSettings() {
				return projectSettings(await this.refresh(), await this.bridge.browserLinks());
			}
			api = {
				read: () => this.readSettings(),
				createProfile: async (name) => {
					await this.command({
						type: "create",
						name
					});
					return this.readSettings();
				},
				deleteProfile: async (name) => {
					await this.command({
						type: "delete",
						name
					});
					return this.readSettings();
				},
				selectProfile: async (name) => {
					await this.command({
						type: "switch",
						name
					});
					return {
						accepted: true,
						restartRequired: false
					};
				},
				selectMarket: async () => {
					throw new Error("Manage markets in the Plugins page");
				},
				openBrowser: (url) => this.command({
					type: "open-browser-url",
					url
				}),
				copyBrowser: (url) => this.command({
					type: "copy-browser-url",
					url
				}),
				openTerminal: () => this.command({ type: "terminal" }),
				restart: () => this.command({ type: "restart-app" }),
				restartToRecovery: () => this.command({ type: "restart-recovery" }),
				reloadRenderer: () => this.command({ type: "reload" }),
				toggleDeveloperTools: () => this.command({ type: "devtools" }),
				checkForUpdates: () => this.command({ type: "check-updates" }),
				exportDiagnostics: () => this.command({ type: "diagnostics" })
			};
		};
		//#endregion
		//#region src/client/desktop-settings/group.tsx
		/** A settings category with its heading above the shared card. */
		function DesktopSettingsGroup({ heading, description, children, ...section }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				...section,
				className: "dshDesktopSettingsGroup",
				children: [heading && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
					id: section["aria-labelledby"],
					children: heading
				}), description && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "dshDesktopSettingsGroupIntro",
					children: description
				})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshDesktopSettingsCard",
					children
				})]
			});
		}
		//#endregion
		//#region ../dsh-plugin-desktop/src/desktop-network.ts
		/** Browser access can only be granted by an explicitly selected compatibility shell. */
		function desktopBrowserAccessAvailable(mode) {
			return mode === "compatibility";
		}
		/**
		* Resolve browser access while preserving already-exposed legacy LAN setups
		* only when the selected shell is compatible with an ordinary browser.
		*/
		function desktopBrowserAccessEnabled(mode, storedOpenBrowser, exposure) {
			return desktopBrowserAccessAvailable(mode) && (storedOpenBrowser || exposure === "lan");
		}
		//#endregion
		//#region src/client/desktop-settings/lan-access.ts
		var LAN_POLL_INTERVAL_MS = 250;
		var LAN_POLL_MAX_READS = 21;
		function waitForLanPoll(signal) {
			return new Promise((resolve, reject) => {
				if (signal.aborted) {
					reject(signal.reason);
					return;
				}
				const timer = setTimeout(() => {
					signal.removeEventListener("abort", cancel);
					resolve();
				}, LAN_POLL_INTERVAL_MS);
				const cancel = () => {
					clearTimeout(timer);
					reject(signal.reason);
				};
				signal.addEventListener("abort", cancel, { once: true });
			});
		}
		function isAbortError(cause) {
			return cause instanceof Error && cause.name === "AbortError";
		}
		/** Refresh Host state, briefly following an in-flight hot LAN transition. */
		async function readDesktopSettingsUntilLanSettled(api, publish, signal, wait = waitForLanPoll) {
			let latest;
			for (let read = 0; read < LAN_POLL_MAX_READS; read += 1) {
				signal.throwIfAborted();
				latest = await api.read();
				signal.throwIfAborted();
				publish(latest);
				if (latest.web.lanState !== "starting" || read === 20) return latest;
				await wait(signal);
			}
			throw new Error("dsh-plugin-desktop: unreachable LAN settings polling state");
		}
		/** Persist ordinary-browser permission and refresh the already-running edge. */
		async function persistDesktopBrowserAccessHot(settings, checked, currentExposure, refresh) {
			if (!checked && currentExposure === "lan") await settings.set("networkExposure", "loopback");
			await settings.set("openBrowser", checked);
			return refresh();
		}
		/** Persist LAN intent and refresh its hot HTTPS ingress state. */
		async function persistDesktopNetworkExposureHot(settings, exposure, refresh) {
			await settings.set("networkExposure", exposure);
			return refresh();
		}
		/** URLs are advertised only after the user explicitly enables browser access. */
		function desktopBrowserUrlsShouldRender(browserAccess, _networkExposure) {
			return browserAccess;
		}
		/** Keep cancellation side-effect free; only explicit confirmation enables LAN. */
		function resolveDesktopLanConfirmation(confirmed, dismiss, enableLan) {
			dismiss();
			if (confirmed) enableLan();
		}
		//#endregion
		//#region src/client/desktop-settings/use-desktop-settings-section.ts
		/** The Desktop settings page's state: the settings scopes, the Host view, busy and restart state, and the handlers its tabs share. */
		function useScope(scope) {
			const subscribe = (0, react.useCallback)((listener) => scope.subscribe(listener), [scope]);
			const snapshot = (0, react.useCallback)(() => scope.getSnapshot(), [scope]);
			return (0, react.useSyncExternalStore)(subscribe, snapshot, snapshot);
		}
		/** State and handlers that the Desktop settings tabs share: the settings scopes, the Host view, busy and restart state. */
		function useDesktopSettingsSection({ t, api, initialView, platform, version, initialMode, setMode: persistMode, desktopSettings, notificationSettings, capabilities, browserActions, presentationRows, tabSections }) {
			const desktop = useScope(desktopSettings);
			const notifications = useScope(notificationSettings);
			const tabsId = (0, react.useId)();
			const visibleTabs = capabilities?.tabs?.length ? [capabilities.tabs[0], ...capabilities.tabs.slice(1)] : [
				"general",
				"profiles",
				"access",
				"diagnostics"
			];
			const [tab, setTab] = (0, react.useState)(() => visibleTabs[0]);
			const [view, setView] = (0, react.useState)(initialView);
			const [profileName, setProfileName] = (0, react.useState)("");
			const [busy, setBusy] = (0, react.useState)(initialView ? void 0 : "load");
			const [loadFailed, setLoadFailed] = (0, react.useState)(false);
			const [operationFailed, setOperationFailed] = (0, react.useState)(false);
			const [aaStatus, setAaStatus] = (0, react.useState)("idle");
			const [restart, setRestart] = (0, react.useState)("none");
			const [pendingProfileDelete, setPendingProfileDelete] = (0, react.useState)();
			const [pendingProfileSwitch, setPendingProfileSwitch] = (0, react.useState)();
			const [confirmLan, setConfirmLan] = (0, react.useState)(false);
			const [sidebarFooterOpen, setSidebarFooterOpen] = (0, react.useState)(false);
			const sidebarFooterRegionId = (0, react.useId)();
			const [notificationsOpen, setNotificationsOpen] = (0, react.useState)(false);
			const notificationsRegionId = (0, react.useId)();
			const [updateCheck, setUpdateCheck] = (0, react.useState)("idle");
			const lanPoll = (0, react.useRef)(void 0);
			const publishView = (0, react.useCallback)((next) => {
				setView((current) => JSON.stringify(current) === JSON.stringify(next) ? current : next);
			}, []);
			const refreshView = (0, react.useCallback)(async () => {
				lanPoll.current?.abort();
				const controller = new AbortController();
				lanPoll.current = controller;
				try {
					return await readDesktopSettingsUntilLanSettled(api, publishView, controller.signal);
				} finally {
					if (lanPoll.current === controller) lanPoll.current = void 0;
				}
			}, [api, publishView]);
			const load = (0, react.useCallback)(async () => {
				setBusy("load");
				setLoadFailed(false);
				setOperationFailed(false);
				try {
					await refreshView();
				} catch (cause) {
					if (!isAbortError(cause)) setLoadFailed(true);
				} finally {
					setBusy((current) => current === "load" ? void 0 : current);
				}
			}, [refreshView]);
			(0, react.useEffect)(() => {
				load();
			}, [load]);
			(0, react.useEffect)(() => () => {
				lanPoll.current?.abort();
			}, []);
			(0, react.useEffect)(() => {
				if (!confirmLan && pendingProfileSwitch === void 0) return;
				const onKeyDown = (event) => {
					if (event.key === "Escape") {
						event.preventDefault();
						event.stopPropagation();
						setConfirmLan(false);
						setPendingProfileSwitch(void 0);
					}
				};
				document.addEventListener("keydown", onKeyDown);
				return () => {
					document.removeEventListener("keydown", onKeyDown);
				};
			}, [confirmLan, pendingProfileSwitch]);
			(0, react.useEffect)(() => {
				if (restart !== "restarting") return;
				const timer = setTimeout(() => {
					setRestart("required");
				}, 8e3);
				return () => {
					clearTimeout(timer);
				};
			}, [restart]);
			const run = (0, react.useCallback)(async (operation, invoke) => {
				setBusy(operation);
				setOperationFailed(false);
				if (operation !== "select-aa") setAaStatus("idle");
				try {
					await invoke();
				} catch {
					setOperationFailed(true);
				} finally {
					setBusy((current) => current === operation ? void 0 : current);
				}
			}, []);
			const runPreference = (0, react.useCallback)(async (invoke) => {
				setOperationFailed(false);
				try {
					await invoke();
				} catch {
					setOperationFailed(true);
				}
			}, []);
			const requestRestart = () => {
				setRestart("restarting");
			};
			const profileBusy = busy === "load" || busy === "create-profile" || busy === "select-profile" || busy === "delete-profile";
			const settingsWritable = desktop.status === "ready" && desktop.writable;
			const notificationsWritable = notifications.status === "ready" && notifications.writable;
			const storedMode = desktop.value?.mode ?? initialMode;
			const configuredNetworkExposure = desktop.value?.networkExposure ?? "loopback";
			const browserAccess = desktopBrowserAccessEnabled(storedMode, desktop.value?.openBrowser ?? false, configuredNetworkExposure);
			const mode = storedMode;
			const networkExposure = browserAccess ? configuredNetworkExposure : "loopback";
			const notificationValue = notifications.value ?? {
				enabled: true,
				notifyOnTurnCompletion: true,
				notifyOnTurnFailure: true,
				notifyOnJobCompletion: true,
				notifyOnJobFailure: true,
				notifyOnScheduleCompletion: true,
				notifyOnScheduleFailure: true
			};
			const createProfile = (event) => {
				event.preventDefault();
				const name = profileName.trim();
				if (name.length === 0) return;
				run("create-profile", async () => {
					setView(await api.createProfile(name));
					setProfileName("");
				});
			};
			const commitProfileSwitch = (name) => {
				setPendingProfileSwitch(void 0);
				run("select-profile", async () => {
					if ((await api.selectProfile(name)).restartRequired) requestRestart();
					else setView(await refreshView());
				});
			};
			const selectProfile = (name) => {
				if (capabilities?.confirmProfileSwitch === true && name !== view?.current) {
					setPendingProfileSwitch(name);
					return;
				}
				commitProfileSwitch(name);
			};
			const deleteProfile = (name) => {
				run("delete-profile", async () => {
					setView(await api.deleteProfile(name));
					setPendingProfileDelete(void 0);
				});
			};
			const selectAa = (enabled) => {
				setAaStatus("saving");
				run("select-aa", async () => {
					try {
						if (!api.selectAa) throw new Error("AA selection is unavailable");
						const response = await api.selectAa(enabled);
						setView((current) => current === void 0 ? current : {
							...current,
							aa: {
								requested: enabled,
								effective: current.aa?.effective ?? false
							}
						});
						setAaStatus("saved");
						if (response.restartRequired) requestRestart();
						else setView(await refreshView());
					} catch (cause) {
						setAaStatus("failed");
						throw cause;
					}
				});
			};
			const selectMarket = (provider) => {
				run("select-market", async () => {
					const response = await api.selectMarket(provider);
					setView((current) => current === void 0 ? current : {
						...current,
						market: {
							requested: provider,
							effective: current.market.effective,
							legacyDefaulted: false
						}
					});
					if (response.restartRequired) requestRestart();
					else setView(await refreshView());
				});
			};
			const openBrowser = (event, url) => {
				if (!api.openBrowser) return;
				event.preventDefault();
				runPreference(() => api.openBrowser(url));
			};
			const setMode = (next) => {
				run("mode", async () => {
					await persistMode(next);
					requestRestart();
				});
			};
			const setMaterial = (next) => {
				runPreference(async () => {
					if (platform === "darwin") {
						if (next !== "off" && next !== "transparent") throw new Error(`dsh-plugin-desktop: invalid macOS material ${JSON.stringify(next)}`);
						await desktopSettings.set("macosMaterial", next);
					} else if (platform === "linux") {
						if (next !== "off" && next !== "transparent") throw new Error(`dsh-plugin-desktop: invalid Linux material ${JSON.stringify(next)}`);
						await desktopSettings.set("linuxMaterial", next);
					}
					if (capabilities?.materialRequiresRestart !== false) requestRestart();
				});
			};
			const setNotification = (field, checked) => {
				runPreference(async () => {
					await notificationSettings.set(field, checked);
				});
			};
			const runUpdateCheck = () => {
				setUpdateCheck("checking");
				api.checkForUpdates().then(() => {
					setUpdateCheck("idle");
				}).catch(() => {
					setUpdateCheck("failed");
				});
			};
			const setBrowserAccess = (checked) => {
				runPreference(async () => {
					if (checked) {
						if (!desktopBrowserAccessAvailable(mode)) return;
						await persistDesktopBrowserAccessHot(desktopSettings, true, configuredNetworkExposure, refreshView);
						return;
					}
					await persistDesktopBrowserAccessHot(desktopSettings, false, configuredNetworkExposure, refreshView);
				});
			};
			const setNetworkExposure = (exposure) => {
				runPreference(async () => {
					if (exposure === "lan" && (!desktopBrowserAccessAvailable(mode) || !browserAccess)) return;
					await persistDesktopNetworkExposureHot(desktopSettings, exposure, refreshView);
				});
			};
			return {
				t,
				api,
				platform,
				version,
				desktopSettings,
				capabilities,
				browserActions,
				presentationRows,
				tabSections,
				desktop,
				notifications,
				tabsId,
				visibleTabs,
				tab,
				setTab,
				view,
				profileName,
				setProfileName,
				busy,
				loadFailed,
				operationFailed,
				aaStatus,
				restart,
				pendingProfileDelete,
				setPendingProfileDelete,
				pendingProfileSwitch,
				setPendingProfileSwitch,
				confirmLan,
				setConfirmLan,
				sidebarFooterOpen,
				setSidebarFooterOpen,
				sidebarFooterRegionId,
				notificationsOpen,
				setNotificationsOpen,
				notificationsRegionId,
				updateCheck,
				load,
				runPreference,
				profileBusy,
				settingsWritable,
				notificationsWritable,
				browserAccess,
				mode,
				networkExposure,
				notificationValue,
				createProfile,
				selectProfile,
				commitProfileSwitch,
				deleteProfile,
				selectAa,
				selectMarket,
				openBrowser,
				setMode,
				setMaterial,
				setNotification,
				runUpdateCheck,
				setBrowserAccess,
				setNetworkExposure
			};
		}
		//#endregion
		//#region src/client/desktop-settings/controls.tsx
		/** Controls of the Desktop settings page that other Desktop pages reuse: choice cards, selects and toggle rows. */
		function Choice({ title, body, aside, selected, reselectable, disabled, action, status, badge }) {
			const actionable = disabled !== true && (!selected || reselectable === true);
			const choose = () => {
				if (actionable) action();
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				role: "radio",
				className: "dshDesktopSettingsChoice",
				"data-selected": selected ? "true" : void 0,
				"data-actionable": actionable ? "true" : void 0,
				"aria-checked": selected,
				"aria-disabled": disabled === true ? "true" : void 0,
				tabIndex: disabled === true ? -1 : 0,
				onClick: choose,
				onKeyDown: (event) => {
					if (event.target !== event.currentTarget || event.key !== "Enter" && event.key !== " ") return;
					event.preventDefault();
					choose();
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dshDesktopSettingsChoiceCopy",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dshDesktopSettingsChoiceTitle",
						children: [
							title,
							badge !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsBadge",
								children: badge
							}),
							status !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsBadge",
								children: status
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshDesktopSettingsChoiceBody",
						children: body
					})]
				}), aside]
			});
		}
		function DesktopSettingsSelect({ value, options, disabled, ariaLabel, onChange }) {
			const [open, setOpen] = (0, react.useState)(false);
			const selected = options.find((option) => option.value === value) ?? options[0];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
				open,
				onClose: () => {
					setOpen(false);
				},
				items: options.map((option) => ({
					id: option.value,
					label: option.label
				})),
				selectedId: value,
				onSelect: (id) => {
					setOpen(false);
					if (id !== value) onChange(id);
				},
				align: "end",
				portal: true,
				anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "dshDesktopSettingsSelect",
					"aria-label": ariaLabel,
					"aria-haspopup": "menu",
					"aria-expanded": open,
					disabled,
					onClick: () => {
						setOpen((current) => !current);
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: selected?.label ?? value }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutlineRegular, { className: "dshDesktopSettingsSelectChevron" })]
				})
			});
		}
		function DesktopSettingsToggleRow({ label, description, titleId, badge, checked, disabled, onChange, expander }) {
			const generatedId = (0, react.useId)();
			const labelId = titleId ?? generatedId;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshDesktopSettingsToggleRow",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dshDesktopSettingsToggleCopy",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dshDesktopSettingsToggleLabel",
						id: labelId,
						children: [label, badge !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshDesktopSettingsBadge",
							children: badge
						})]
					}), description !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshDesktopSettingsToggleDescription",
						children: description
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshDesktopSettingsToggleControl",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						role: "switch",
						className: "dshDesktopSettingsToggle",
						"aria-checked": checked,
						"aria-labelledby": labelId,
						disabled,
						onClick: () => {
							onChange(!checked);
						},
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshDesktopSettingsToggleKnob",
							"aria-hidden": "true"
						})
					}), expander !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "dshDesktopSettingsExpander",
						"aria-label": expander.label,
						title: expander.label,
						"aria-expanded": expander.open,
						"aria-controls": expander.controls,
						onClick: expander.onToggle,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutlineRegular, { size: 12 })
					})]
				})]
			});
		}
		//#endregion
		//#region src/client/desktop-settings/general-tab.tsx
		/** The General tab of the Desktop settings page. */
		/** The General tab: window presentation, notifications and updates. */
		function DesktopSettingsGeneralTab({ model }) {
			const { t, platform, version, desktopSettings, capabilities, presentationRows, tabSections, desktop, notifications, busy, restart, sidebarFooterOpen, setSidebarFooterOpen, sidebarFooterRegionId, notificationsOpen, setNotificationsOpen, notificationsRegionId, updateCheck, runPreference, settingsWritable, notificationsWritable, mode, notificationValue, setMode, setMaterial, setNotification, runUpdateCheck } = model;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
					"aria-labelledby": "dsh-desktop-presentation-title",
					heading: t("presentationTitle"),
					description: capabilities?.windowModes !== false && t("presentationIntro"),
					children: [
						desktop.status === "unavailable" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsNotice",
							children: t("readOnly")
						}),
						capabilities?.windowModes !== false && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshDesktopSettingsList",
							role: "radiogroup",
							"aria-labelledby": "dsh-desktop-presentation-title",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Choice, {
									title: t("compatibilityMode"),
									body: t("compatibilityModeBody"),
									selected: mode === "compatibility",
									disabled: !settingsWritable || busy !== void 0 || restart !== "none",
									action: () => {
										setMode("compatibility");
									},
									status: mode === "compatibility" ? t("selected") : void 0
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Choice, {
									title: t("extendedMode"),
									body: platform === "linux" ? t("extendedUnavailableLinux") : t("extendedModeBody"),
									selected: mode === "extended",
									disabled: platform === "linux" || !settingsWritable || busy !== void 0 || restart !== "none",
									action: () => {
										setMode("extended");
									},
									status: mode === "extended" ? t("selected") : void 0
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Choice, {
									title: t("advancedMode"),
									body: platform === "linux" ? t("advancedUnavailableLinux") : t("advancedModeBody"),
									selected: mode === "advanced",
									disabled: platform === "linux" || !settingsWritable || busy !== void 0 || restart !== "none",
									action: () => {
										setMode("advanced");
									},
									status: mode === "advanced" ? t("selected") : void 0
								})
							]
						}),
						presentationRows,
						platform === "darwin" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshDesktopSettingsMaterialField",
							"data-desktop-material-row": "",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "dshDesktopSettingsMaterialCopy",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshDesktopSettingsChoiceTitle",
									children: t("windowMaterial")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshDesktopSettingsChoiceBody",
									children: t("windowMaterialBody")
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsSelect, {
								value: desktop.value?.macosMaterial ?? "transparent",
								ariaLabel: t("windowMaterial"),
								disabled: !settingsWritable || restart !== "none",
								options: [{
									value: "off",
									label: t("windowMaterialOff")
								}, {
									value: "transparent",
									label: t("windowMaterialTransparent")
								}],
								onChange: setMaterial
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshDesktopSettingsExpandableGroup",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
								label: t("sidebarFooterCompat"),
								description: t("sidebarFooterCompatBody"),
								checked: desktop.value?.sidebarFooterCompat !== false,
								disabled: !settingsWritable || restart !== "none",
								onChange: (checked) => {
									runPreference(async () => {
										await desktopSettings.set("sidebarFooterCompat", checked);
									});
								},
								expander: {
									open: sidebarFooterOpen,
									controls: sidebarFooterRegionId,
									label: t("sidebarFooterCompat"),
									onToggle: () => {
										setSidebarFooterOpen((open) => !open);
									}
								}
							}), sidebarFooterOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								id: sidebarFooterRegionId,
								className: "dshDesktopSettingsExpandedRows",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
									label: t("sidebarFooterBalanced"),
									description: t("sidebarFooterBalancedBody"),
									checked: desktop.value?.sidebarFooterBalanced !== false,
									disabled: desktop.value?.sidebarFooterCompat === false || !settingsWritable || restart !== "none",
									onChange: (checked) => {
										runPreference(async () => {
											await desktopSettings.set("sidebarFooterBalanced", checked);
										});
									}
								})
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
							label: t("topbarRestart"),
							description: t("topbarRestartBody"),
							checked: desktop.value?.topbarRestart !== false,
							disabled: !settingsWritable || restart !== "none",
							onChange: (checked) => {
								runPreference(async () => {
									await desktopSettings.set("topbarRestart", checked);
								});
							}
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
					"aria-labelledby": "dsh-desktop-notifications-title",
					heading: t("notificationsTitle"),
					children: [notifications.status === "unavailable" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsNotice",
						children: t("readOnly")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsExpandableGroup",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
							label: t("notificationsEnabled"),
							description: t("notificationsIntro"),
							checked: notificationValue.enabled,
							disabled: !notificationsWritable,
							onChange: (checked) => {
								setNotification("enabled", checked);
							},
							expander: {
								open: notificationsOpen,
								controls: notificationsRegionId,
								label: t("notificationsTitle"),
								onToggle: () => {
									setNotificationsOpen((open) => !open);
								}
							}
						}), notificationsOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							id: notificationsRegionId,
							className: "dshDesktopSettingsExpandedRows",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
									label: t("turnCompletion"),
									checked: notificationValue.notifyOnTurnCompletion,
									disabled: !notificationValue.enabled || !notificationsWritable,
									onChange: (checked) => {
										setNotification("notifyOnTurnCompletion", checked);
									}
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
									label: t("turnFailure"),
									checked: notificationValue.notifyOnTurnFailure,
									disabled: !notificationValue.enabled || !notificationsWritable,
									onChange: (checked) => {
										setNotification("notifyOnTurnFailure", checked);
									}
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
									label: t("scheduleCompletion"),
									checked: notificationValue.notifyOnScheduleCompletion,
									disabled: !notificationValue.enabled || !notificationsWritable,
									onChange: (checked) => {
										setNotification("notifyOnScheduleCompletion", checked);
									}
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
									label: t("scheduleFailure"),
									checked: notificationValue.notifyOnScheduleFailure,
									disabled: !notificationValue.enabled || !notificationsWritable,
									onChange: (checked) => {
										setNotification("notifyOnScheduleFailure", checked);
									}
								}),
								capabilities?.jobNotifications !== false && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
									label: t("jobCompletion"),
									checked: notificationValue.notifyOnJobCompletion,
									disabled: !notificationValue.enabled || !notificationsWritable,
									onChange: (checked) => {
										setNotification("notifyOnJobCompletion", checked);
									}
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
									label: t("jobFailure"),
									checked: notificationValue.notifyOnJobFailure,
									disabled: !notificationValue.enabled || !notificationsWritable,
									onChange: (checked) => {
										setNotification("notifyOnJobFailure", checked);
									}
								})] })
							]
						})]
					})]
				}),
				capabilities?.updates !== false && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
					"aria-labelledby": "dsh-desktop-updates-title",
					heading: t("updatesTitle"),
					description: t("updatesIntro"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsUpdateRow",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dshDesktopSettingsChoiceCopy",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsChoiceTitle",
								children: t("currentVersion")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsChoiceBody",
								children: `v${version}`
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshDesktopSettingsButton",
							disabled: updateCheck === "checking",
							onClick: runUpdateCheck,
							children: t(updateCheck === "checking" ? "checkingForUpdates" : "checkForUpdates")
						})]
					}), updateCheck === "failed" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsError",
						role: "alert",
						children: t("checkForUpdatesError")
					})]
				}),
				tabSections?.general
			] });
		}
		//#endregion
		//#region src/client/desktop-settings/market-options.tsx
		function RepositoryLink({ href, children }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
				className: "dshDesktopSettingsChoiceLink",
				href,
				target: "_blank",
				rel: "noopener noreferrer",
				onClick: (event) => {
					event.stopPropagation();
				},
				children
			});
		}
		var MARKET_OPTIONS = [
			{
				id: "disabled",
				title: "marketDisabled",
				body: "marketDisabledBody"
			},
			{
				id: "community-market",
				title: "communityMarket",
				body: "communityMarketBody"
			},
			{
				id: "dsh-market",
				title: "dshMarket",
				body: "dshMarketBody"
			}
		];
		var COMMUNITY_MARKET_URL = "https://github.com/anywhere-labs/deepseek-harness-desktop/tree/master/dsh-community-market";
		var DSH_MARKET_URL = "https://github.com/dsh-market/dsh-market";
		var AWESOME_DSH_PLUGIN_URL = "https://github.com/awesome-dsh-plugin/awesome-dsh-plugin";
		function marketTitle(option, t) {
			if (option.id === "community-market") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RepositoryLink, {
				href: COMMUNITY_MARKET_URL,
				children: t(option.title)
			});
			if (option.id === "dsh-market") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RepositoryLink, {
				href: DSH_MARKET_URL,
				children: t(option.title)
			});
			return t(option.title);
		}
		function marketBody(option, t) {
			if (option.id !== "dsh-market") return t(option.body);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				t(option.body),
				" ",
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(RepositoryLink, {
					href: AWESOME_DSH_PLUGIN_URL,
					children: "awesome-dsh-plugin"
				})
			] });
		}
		//#endregion
		//#region src/client/desktop-settings/profiles-tab.tsx
		/** The Profiles & data tab of the Desktop settings page. */
		function profileState(profile, t) {
			if (!profile.exists || !profile.webCapable || !profile.selectable) return t("profileUnavailable");
			return t("profileReady");
		}
		/** The Profiles & data tab: Profiles, the plugin market and Agents Anywhere. */
		function DesktopSettingsProfilesTab({ model }) {
			const { t, capabilities, tabSections, view, profileName, setProfileName, busy, loadFailed, aaStatus, restart, pendingProfileDelete, setPendingProfileDelete, load, profileBusy, createProfile, selectProfile, deleteProfile, selectAa, selectMarket } = model;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
					"aria-labelledby": "dsh-desktop-profile-title",
					heading: t("profileTitle"),
					description: t("profileIntro"),
					children: [
						busy === "load" && view === void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsHint",
							children: t("loading")
						}),
						loadFailed && view === void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsError",
							role: "alert",
							children: t("unavailable")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshDesktopSettingsButton",
							onClick: () => {
								load();
							},
							children: t("retry")
						})] }),
						view !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshDesktopSettingsList",
							role: "radiogroup",
							"aria-labelledby": "dsh-desktop-profile-title",
							children: view.profiles.map((profile) => {
								const current = profile.name === view.current;
								const deleteAction = profile.deletable && !current && restart === "none" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshDesktopSettingsChoiceAside",
									onClick: (event) => {
										event.stopPropagation();
									},
									children: pendingProfileDelete === profile.name ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshDesktopSettingsDeleteConfirm",
										role: "group",
										"aria-label": t("confirmDeleteProfile"),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshDesktopSettingsDeleteWarning",
											children: t("deleteProfileWarning")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "dshDesktopSettingsDeleteActions",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "dshDesktopSettingsButton dshDesktopSettingsButtonDanger",
												disabled: profileBusy,
												onClick: () => {
													deleteProfile(profile.name);
												},
												children: busy === "delete-profile" ? t("deletingProfile") : t("confirmDeleteProfile")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
												disabled: profileBusy,
												onClick: () => {
													setPendingProfileDelete(void 0);
												},
												children: t("cancelDeleteProfile")
											})]
										})]
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
										disabled: profileBusy,
										onClick: () => {
											setPendingProfileDelete(profile.name);
										},
										children: t("deleteProfile")
									})
								}) : void 0;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Choice, {
									title: profile.name,
									body: profileState(profile, t),
									selected: current,
									disabled: !profile.selectable || profileBusy || restart !== "none",
									action: () => {
										selectProfile(profile.name);
									},
									status: current ? t("activeProfile") : void 0,
									aside: deleteAction
								}, profile.name);
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
							className: "dshDesktopSettingsForm",
							onSubmit: createProfile,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "dshDesktopSettingsField",
								children: [t("profileName"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "dshDesktopSettingsInput",
									value: profileName,
									maxLength: 128,
									autoComplete: "off",
									placeholder: t("profileNamePlaceholder"),
									disabled: profileBusy || restart !== "none",
									onChange: (event) => {
										setProfileName(event.currentTarget.value);
									}
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "dshDesktopSettingsButton",
								disabled: profileName.trim().length === 0 || profileBusy || restart !== "none",
								children: busy === "create-profile" ? t("creatingProfile") : t("create")
							})]
						})] })
					]
				}),
				capabilities?.pluginSelectors !== false && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
					"aria-labelledby": "dsh-desktop-market-title",
					heading: t("marketTitle"),
					description: t("marketIntro"),
					children: [
						view?.market.legacyDefaulted === true && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsNotice",
							children: t("legacyMarketNotice")
						}),
						view !== void 0 && view.market.requested !== view.market.effective && restart === "none" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsNotice",
							role: "status",
							children: t("marketLoadFailed")
						}),
						view !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshDesktopSettingsList",
							role: "radiogroup",
							"aria-labelledby": "dsh-desktop-market-title",
							children: MARKET_OPTIONS.filter((option) => capabilities?.markets === void 0 || capabilities.markets.includes(option.id)).map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Choice, {
								title: marketTitle(option, t),
								badge: option.id === "community-market" ? t("beta") : void 0,
								body: marketBody(option, t),
								selected: view.market.requested === option.id,
								reselectable: view.market.requested === option.id && view.market.requested !== view.market.effective,
								disabled: capabilities?.featuresReadOnly === true || busy !== void 0 || restart !== "none",
								action: () => {
									selectMarket(option.id);
								},
								status: view.market.requested === option.id && view.market.requested !== view.market.effective ? t("retryMarket") : view.market.requested === option.id ? t("selected") : void 0
							}, option.id))
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
					"aria-labelledby": "dsh-desktop-aa-title",
					heading: t("aaTitle"),
					description: t("aaIntro"),
					children: [
						view?.aa?.requested === true && !view.aa.effective && restart === "none" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsNotice",
							role: "status",
							children: t("aaLoadFailed")
						}),
						aaStatus === "saving" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsNotice",
							role: "status",
							children: t("aaSaving")
						}),
						aaStatus === "failed" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsError",
							role: "alert",
							children: t("aaSaveFailed")
						}),
						aaStatus === "saved" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsSuccess",
							role: "status",
							children: t(restart === "restarting" ? "restarting" : restart === "required" ? "restartRequired" : "aaSaved")
						}),
						view !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshDesktopSettingsList",
							role: "radiogroup",
							"aria-labelledby": "dsh-desktop-aa-title",
							children: [false, true].map((enabled) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Choice, {
								title: t(enabled ? "aaEnabled" : "aaDisabled"),
								badge: enabled ? t("beta") : void 0,
								body: t(enabled ? "aaEnabledBody" : "aaDisabledBody"),
								selected: (view.aa?.requested ?? false) === enabled,
								reselectable: enabled && view.aa?.requested === true && !view.aa.effective,
								disabled: capabilities?.featuresReadOnly === true || busy !== void 0 || restart !== "none",
								action: () => {
									selectAa(enabled);
								},
								status: enabled && view.aa?.requested === true && !view.aa.effective ? t("retryAa") : (view.aa?.requested ?? false) === enabled ? t("selected") : void 0
							}, String(enabled)))
						})
					]
				})] }),
				tabSections?.profiles
			] });
		}
		//#endregion
		//#region node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var mergeClasses$1 = (...classes) => classes.filter((className, index, array) => {
			return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
		}).join(" ").trim();
		//#endregion
		//#region node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var toKebabCase$1 = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
		//#endregion
		//#region node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var toCamelCase$1 = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
		//#endregion
		//#region node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var toPascalCase$1 = (string) => {
			const camelCase = toCamelCase$1(string);
			return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
		};
		//#endregion
		//#region node_modules/lucide-react/dist/esm/defaultAttributes.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var defaultAttributes$1 = {
			xmlns: "http://www.w3.org/2000/svg",
			width: 24,
			height: 24,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2,
			strokeLinecap: "round",
			strokeLinejoin: "round"
		};
		//#endregion
		//#region node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var hasA11yProp$1 = (props) => {
			for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
			return false;
		};
		//#endregion
		//#region node_modules/lucide-react/dist/esm/context.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var LucideContext$1 = (0, react.createContext)({});
		var useLucideContext$1 = () => (0, react.useContext)(LucideContext$1);
		//#endregion
		//#region node_modules/lucide-react/dist/esm/Icon.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var Icon$1 = (0, react.forwardRef)(({ color, size, strokeWidth, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => {
			const { size: contextSize = 24, strokeWidth: contextStrokeWidth = 2, absoluteStrokeWidth: contextAbsoluteStrokeWidth = false, color: contextColor = "currentColor", className: contextClass = "" } = useLucideContext$1() ?? {};
			const calculatedStrokeWidth = absoluteStrokeWidth ?? contextAbsoluteStrokeWidth ? Number(strokeWidth ?? contextStrokeWidth) * 24 / Number(size ?? contextSize) : strokeWidth ?? contextStrokeWidth;
			return (0, react.createElement)("svg", {
				ref,
				...defaultAttributes$1,
				width: size ?? contextSize ?? defaultAttributes$1.width,
				height: size ?? contextSize ?? defaultAttributes$1.height,
				stroke: color ?? contextColor,
				strokeWidth: calculatedStrokeWidth,
				className: mergeClasses$1("lucide", contextClass, className),
				...!children && !hasA11yProp$1(rest) && { "aria-hidden": "true" },
				...rest
			}, [...iconNode.map(([tag, attrs]) => (0, react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]);
		});
		//#endregion
		//#region node_modules/lucide-react/dist/esm/createLucideIcon.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var createLucideIcon$1 = (iconName, iconNode) => {
			const Component = (0, react.forwardRef)(({ className, ...props }, ref) => (0, react.createElement)(Icon$1, {
				ref,
				iconNode,
				className: mergeClasses$1(`lucide-${toKebabCase$1(toPascalCase$1(iconName))}`, `lucide-${iconName}`, className),
				...props
			}));
			Component.displayName = toPascalCase$1(iconName);
			return Component;
		};
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var ArrowRight = createLucideIcon$1("arrow-right", [["path", {
			d: "M5 12h14",
			key: "1ays0h"
		}], ["path", {
			d: "m12 5 7 7-7 7",
			key: "xquz4c"
		}]]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var Check = createLucideIcon$1("check", [["path", {
			d: "M20 6 9 17l-5-5",
			key: "1gmf2c"
		}]]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var Copy = createLucideIcon$1("copy", [["rect", {
			width: "14",
			height: "14",
			x: "8",
			y: "8",
			rx: "2",
			ry: "2",
			key: "17jyea"
		}], ["path", {
			d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
			key: "zix9uf"
		}]]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var LifeBuoy$1 = createLucideIcon$1("life-buoy", [
			["circle", {
				cx: "12",
				cy: "12",
				r: "10",
				key: "1mglay"
			}],
			["path", {
				d: "m4.93 4.93 4.24 4.24",
				key: "1ymg45"
			}],
			["path", {
				d: "m14.83 9.17 4.24-4.24",
				key: "1cb5xl"
			}],
			["path", {
				d: "m14.83 14.83 4.24 4.24",
				key: "q42g0n"
			}],
			["path", {
				d: "m9.17 14.83-4.24 4.24",
				key: "bqpfvv"
			}],
			["circle", {
				cx: "12",
				cy: "12",
				r: "4",
				key: "4exip2"
			}]
		]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var LoaderCircle = createLucideIcon$1("loader-circle", [["path", {
			d: "M21 12a9 9 0 1 1-6.219-8.56",
			key: "13zald"
		}]]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var RefreshCw$1 = createLucideIcon$1("refresh-cw", [
			["path", {
				d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
				key: "v9h5vc"
			}],
			["path", {
				d: "M21 3v5h-5",
				key: "1q7to0"
			}],
			["path", {
				d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
				key: "3uifl3"
			}],
			["path", {
				d: "M8 16H3v5",
				key: "1cv678"
			}]
		]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var RotateCw$1 = createLucideIcon$1("rotate-cw", [["path", {
			d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",
			key: "1p45f6"
		}], ["path", {
			d: "M21 3v5h-5",
			key: "1q7to0"
		}]]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var X = createLucideIcon$1("x", [["path", {
			d: "M18 6 6 18",
			key: "1bl5f8"
		}], ["path", {
			d: "m6 6 12 12",
			key: "d8bk6v"
		}]]);
		//#endregion
		//#region src/client/desktop-settings/access-tab.tsx
		/** The Browser access tab of the Desktop settings page. */
		var LAN_STATE_LOCALE_KEYS = {
			inactive: "lanStatusInactive",
			starting: "lanStatusStarting",
			ready: "lanStatusReady",
			failed: "lanStatusFailed"
		};
		function DesktopBrowserUrl({ url, api, t, onOpen }) {
			const [busy, setBusy] = (0, react.useState)(false);
			const [copied, setCopied] = (0, react.useState)(false);
			const [failed, setFailed] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (!copied) return;
				const timer = setTimeout(() => setCopied(false), 2e3);
				return () => clearTimeout(timer);
			}, [copied]);
			const link = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
				href: url,
				onClick: onOpen,
				target: "_blank",
				rel: "noopener noreferrer",
				children: url
			});
			if (!api.copyBrowser) return link;
			const copy = async () => {
				setBusy(true);
				setFailed(false);
				setCopied(false);
				try {
					await api.copyBrowser(url);
					setCopied(true);
				} catch {
					setFailed(true);
				} finally {
					setBusy(false);
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshDesktopSettingsUrlRow",
				children: [link, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "dshDesktopSettingsUrlCopy",
					disabled: busy,
					"aria-label": `${t("copyBrowserUrl")} ${new URL(url).host}`,
					title: t(copied ? "browserUrlCopied" : "copyBrowserUrl"),
					onClick: () => {
						copy();
					},
					children: copied ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Check, { size: 16 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Copy, { size: 16 })
				})]
			}), failed && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "dshDesktopSettingsError",
				children: t("operationFailed")
			})] });
		}
		/** The Browser access tab: browser and LAN access, their URLs and the LAN certificate. */
		function DesktopSettingsAccessTab({ model }) {
			const { t, api, capabilities, browserActions, tabSections, view, setConfirmLan, settingsWritable, browserAccess, mode, networkExposure, openBrowser, setBrowserAccess, setNetworkExposure } = model;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
				"aria-labelledby": "dsh-desktop-web-title",
				heading: t("webTitle"),
				description: t("webIntro"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
						label: t("openBrowser"),
						description: capabilities?.browserAccessLockedReason,
						checked: browserAccess,
						disabled: capabilities?.browserAccessLocked === true || !desktopBrowserAccessAvailable(mode) || !settingsWritable,
						onChange: setBrowserAccess
					}),
					capabilities?.browserAccessLocked !== true && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsNotice",
						children: t("browserCompatibilityNotice")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
						label: t("lanAccess"),
						badge: t("beta"),
						checked: networkExposure === "lan",
						disabled: !browserAccess || !settingsWritable,
						onChange: (checked) => {
							if (checked && capabilities?.nativeLanConfirmation !== true) setConfirmLan(true);
							else if (checked) setNetworkExposure("lan");
							else setNetworkExposure("loopback");
						}
					}),
					view !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsLanStatus",
						"data-state": view.web.lanState,
						role: "status",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dshDesktopSettingsChoiceTitle",
							children: [t("lanStatus"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsBadge",
								children: t(LAN_STATE_LOCALE_KEYS[view.web.lanState])
							})]
						}), view.web.lanError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dshDesktopSettingsChoiceBody",
							children: [
								t("lanError"),
								": ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: view.web.lanError })
							]
						})]
					}),
					desktopBrowserUrlsShouldRender(browserAccess, networkExposure) && view !== void 0 && view.web.localUrl !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsUrls",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsChoiceTitle",
								children: t("browserUrls")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopBrowserUrl, {
								url: view.web.localUrl,
								api,
								t,
								onOpen: (event) => openBrowser(event, view.web.localUrl)
							}, view.web.localUrl),
							view.web.lanUrls.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsChoiceTitle",
								children: t("lanHttpsUrls")
							}),
							view.web.lanUrls.map((url) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopBrowserUrl, {
								url,
								api,
								t,
								onOpen: (event) => openBrowser(event, url)
							}, url))
						]
					}),
					browserActions,
					networkExposure === "lan" && view !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsNotice",
						children: t("lanTrustNotice")
					}), (view.web.lanCaFingerprint !== null || view.web.lanCaUrls.length > 0) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsUrls",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsChoiceTitle",
								children: t("lanCaTitle")
							}),
							view.web.lanCaFingerprint !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "dshDesktopSettingsLanFingerprint",
								children: [
									t("lanCaFingerprint"),
									": ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: view.web.lanCaFingerprint })
								]
							}),
							view.web.lanCaUrls.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsChoiceBody",
								children: t("lanCaDownloads")
							}),
							view.web.lanCaUrls.map((url) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
								href: url,
								target: "_blank",
								rel: "noopener noreferrer",
								children: url
							}, url))
						]
					})] })
				]
			}), tabSections?.access] });
		}
		//#endregion
		//#region src/client/desktop-settings/diagnostics-tab.tsx
		/** The Diagnostics tab of the Desktop settings page. */
		/** The Diagnostics tab: developer logging and the log level. */
		function DesktopSettingsDiagnosticsTab({ model }) {
			const { t, desktopSettings, capabilities, tabSections, desktop, runPreference, settingsWritable } = model;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [capabilities?.logging !== false && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
				"aria-labelledby": "dsh-desktop-logging-title",
				heading: t("loggingTitle"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
					label: t("developerLogging"),
					description: t("developerLoggingBody"),
					checked: desktop.value?.developerLogging === true,
					disabled: !settingsWritable,
					onChange: (checked) => {
						runPreference(async () => {
							await desktopSettings.set("developerLogging", checked);
						});
					}
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshDesktopSettingsToggleRow",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshDesktopSettingsToggleLabel",
						children: t("logLevel")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsSelect, {
						value: desktop.value?.logLevel ?? "info",
						ariaLabel: t("logLevel"),
						disabled: !settingsWritable,
						options: [
							{
								value: "debug",
								label: "Debug"
							},
							{
								value: "info",
								label: "Info"
							},
							{
								value: "warn",
								label: "Warn"
							},
							{
								value: "error",
								label: "Error"
							}
						],
						onChange: (value) => {
							runPreference(async () => {
								await desktopSettings.set("logLevel", value);
							});
						}
					})]
				})]
			}), tabSections?.diagnostics] });
		}
		//#endregion
		//#region src/client/DesktopSettingsSection.tsx
		var TAB_LOCALE_KEYS = {
			general: "tabGeneral",
			profiles: "tabProfiles",
			access: "tabAccess",
			diagnostics: "tabDiagnostics"
		};
		/** One tab's groups; a hidden tab stays mounted. */
		function DesktopSettingsTabPanel({ tabsId, value, active, children }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				role: "tabpanel",
				id: `${tabsId}-${value}-panel`,
				"aria-labelledby": `${tabsId}-${value}`,
				className: "dshDesktopSettingsTabPanel",
				"data-desktop-settings-tab": value,
				hidden: !active,
				children
			});
		}
		/** Render the Desktop settings page: shared status above four tabs, each mounted while hidden so drafts survive switching. */
		function DesktopSettingsSection(props) {
			const model = useDesktopSettingsSection(props);
			const { t, tabsId, visibleTabs, tab, setTab, operationFailed, aaStatus, restart, confirmLan, setConfirmLan, setNetworkExposure, pendingProfileSwitch, setPendingProfileSwitch, commitProfileSwitch } = model;
			const tabItem = (value) => ({
				value,
				label: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dshDesktopSettingsTabLabel",
					children: t(TAB_LOCALE_KEYS[value])
				}),
				id: `${tabsId}-${value}`,
				panelId: `${tabsId}-${value}-panel`
			});
			const [firstTab, ...restTabs] = visibleTabs;
			const tabItems = [tabItem(firstTab), ...restTabs.map(tabItem)];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshDesktopSettings",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: "dshDesktopSettingsHeader",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: t("title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("intro") })]
					}),
					operationFailed && aaStatus !== "failed" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsError",
						role: "alert",
						children: t("operationFailed")
					}),
					restart !== "none" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsSuccess",
						role: "status",
						children: t(restart === "restarting" ? "restarting" : "restartRequired")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.SegmentedTabs, {
						size: "sm",
						className: "dshDesktopSettingsTabs",
						label: t("tabs"),
						value: tab,
						onChange: setTab,
						items: tabItems
					}),
					visibleTabs.includes("general") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsTabPanel, {
						tabsId,
						value: "general",
						active: tab === "general",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsGeneralTab, { model })
					}),
					visibleTabs.includes("profiles") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsTabPanel, {
						tabsId,
						value: "profiles",
						active: tab === "profiles",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsProfilesTab, { model })
					}),
					visibleTabs.includes("access") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsTabPanel, {
						tabsId,
						value: "access",
						active: tab === "access",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsAccessTab, { model })
					}),
					visibleTabs.includes("diagnostics") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsTabPanel, {
						tabsId,
						value: "diagnostics",
						active: tab === "diagnostics",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsDiagnosticsTab, { model })
					}),
					pendingProfileSwitch !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshDesktopSettingsDialogBackdrop",
						role: "presentation",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshDesktopSettingsDialog",
							role: "alertdialog",
							"aria-modal": "true",
							"aria-labelledby": "dsh-desktop-profile-switch-title",
							"aria-describedby": "dsh-desktop-profile-switch-body",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									id: "dsh-desktop-profile-switch-title",
									children: t("switchProfileTitle").replace("{name}", pendingProfileSwitch)
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									id: "dsh-desktop-profile-switch-body",
									children: t("switchProfileBody")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshDesktopSettingsDialogActions",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
										onClick: () => {
											setPendingProfileSwitch(void 0);
										},
										children: t("switchProfileCancel")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "dshDesktopSettingsButton dshDesktopSettingsButtonDanger",
										onClick: () => {
											commitProfileSwitch(pendingProfileSwitch);
										},
										children: t("switchProfileConfirm")
									})]
								})
							]
						})
					}),
					confirmLan && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshDesktopSettingsDialogBackdrop",
						role: "presentation",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshDesktopSettingsDialog",
							role: "alertdialog",
							"aria-modal": "true",
							"aria-labelledby": "dsh-desktop-lan-warning-title",
							"aria-describedby": "dsh-desktop-lan-warning-body",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									id: "dsh-desktop-lan-warning-title",
									children: t("lanWarningTitle")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									id: "dsh-desktop-lan-warning-body",
									children: t("lanWarningBody")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshDesktopSettingsDialogActions",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
										onClick: () => {
											resolveDesktopLanConfirmation(false, () => {
												setConfirmLan(false);
											}, () => {
												setNetworkExposure("lan");
											});
										},
										children: t("lanCancel")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "dshDesktopSettingsButton dshDesktopSettingsButtonDanger",
										onClick: () => {
											resolveDesktopLanConfirmation(true, () => {
												setConfirmLan(false);
											}, () => {
												setNetworkExposure("lan");
											});
										},
										children: t("lanConfirm")
									})]
								})
							]
						})
					})
				]
			});
		}
		//#endregion
		//#region ../dsh-plugin-desktop/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var mergeClasses = (...classes) => classes.filter((className, index, array) => {
			return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
		}).join(" ").trim();
		//#endregion
		//#region ../dsh-plugin-desktop/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
		//#endregion
		//#region ../dsh-plugin-desktop/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
		//#endregion
		//#region ../dsh-plugin-desktop/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var toPascalCase = (string) => {
			const camelCase = toCamelCase(string);
			return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
		};
		//#endregion
		//#region ../dsh-plugin-desktop/node_modules/lucide-react/dist/esm/defaultAttributes.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var defaultAttributes = {
			xmlns: "http://www.w3.org/2000/svg",
			width: 24,
			height: 24,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2,
			strokeLinecap: "round",
			strokeLinejoin: "round"
		};
		//#endregion
		//#region ../dsh-plugin-desktop/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var hasA11yProp = (props) => {
			for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
			return false;
		};
		//#endregion
		//#region ../dsh-plugin-desktop/node_modules/lucide-react/dist/esm/context.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var LucideContext = (0, react.createContext)({});
		var useLucideContext = () => (0, react.useContext)(LucideContext);
		//#endregion
		//#region ../dsh-plugin-desktop/node_modules/lucide-react/dist/esm/Icon.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var Icon = (0, react.forwardRef)(({ color, size, strokeWidth, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => {
			const { size: contextSize = 24, strokeWidth: contextStrokeWidth = 2, absoluteStrokeWidth: contextAbsoluteStrokeWidth = false, color: contextColor = "currentColor", className: contextClass = "" } = useLucideContext() ?? {};
			const calculatedStrokeWidth = absoluteStrokeWidth ?? contextAbsoluteStrokeWidth ? Number(strokeWidth ?? contextStrokeWidth) * 24 / Number(size ?? contextSize) : strokeWidth ?? contextStrokeWidth;
			return (0, react.createElement)("svg", {
				ref,
				...defaultAttributes,
				width: size ?? contextSize ?? defaultAttributes.width,
				height: size ?? contextSize ?? defaultAttributes.height,
				stroke: color ?? contextColor,
				strokeWidth: calculatedStrokeWidth,
				className: mergeClasses("lucide", contextClass, className),
				...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
				...rest
			}, [...iconNode.map(([tag, attrs]) => (0, react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]);
		});
		//#endregion
		//#region ../dsh-plugin-desktop/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var createLucideIcon = (iconName, iconNode) => {
			const Component = (0, react.forwardRef)(({ className, ...props }, ref) => (0, react.createElement)(Icon, {
				ref,
				iconNode,
				className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
				...props
			}));
			Component.displayName = toPascalCase(iconName);
			return Component;
		};
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var Bug = createLucideIcon("bug", [
			["path", {
				d: "M12 20v-9",
				key: "1qisl0"
			}],
			["path", {
				d: "M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z",
				key: "uouzyp"
			}],
			["path", {
				d: "M14.12 3.88 16 2",
				key: "qol33r"
			}],
			["path", {
				d: "M21 21a4 4 0 0 0-3.81-4",
				key: "1b0z45"
			}],
			["path", {
				d: "M21 5a4 4 0 0 1-3.55 3.97",
				key: "5cxbf6"
			}],
			["path", {
				d: "M22 13h-4",
				key: "1jl80f"
			}],
			["path", {
				d: "M3 21a4 4 0 0 1 3.81-4",
				key: "1fjd4g"
			}],
			["path", {
				d: "M3 5a4 4 0 0 0 3.55 3.97",
				key: "1d7oge"
			}],
			["path", {
				d: "M6 13H2",
				key: "82j7cp"
			}],
			["path", {
				d: "m8 2 1.88 1.88",
				key: "fmnt4t"
			}],
			["path", {
				d: "M9 7.13V6a3 3 0 1 1 6 0v1.13",
				key: "1vgav8"
			}]
		]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var ChevronDown = createLucideIcon("chevron-down", [["path", {
			d: "m6 9 6 6 6-6",
			key: "qrunsl"
		}]]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var LifeBuoy = createLucideIcon("life-buoy", [
			["circle", {
				cx: "12",
				cy: "12",
				r: "10",
				key: "1mglay"
			}],
			["path", {
				d: "m4.93 4.93 4.24 4.24",
				key: "1ymg45"
			}],
			["path", {
				d: "m14.83 9.17 4.24-4.24",
				key: "1cb5xl"
			}],
			["path", {
				d: "m14.83 14.83 4.24 4.24",
				key: "q42g0n"
			}],
			["path", {
				d: "m9.17 14.83-4.24 4.24",
				key: "bqpfvv"
			}],
			["circle", {
				cx: "12",
				cy: "12",
				r: "4",
				key: "4exip2"
			}]
		]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var RefreshCw = createLucideIcon("refresh-cw", [
			["path", {
				d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
				key: "v9h5vc"
			}],
			["path", {
				d: "M21 3v5h-5",
				key: "1q7to0"
			}],
			["path", {
				d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
				key: "3uifl3"
			}],
			["path", {
				d: "M8 16H3v5",
				key: "1cv678"
			}]
		]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var RotateCw = createLucideIcon("rotate-cw", [["path", {
			d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",
			key: "1p45f6"
		}], ["path", {
			d: "M21 3v5h-5",
			key: "1q7to0"
		}]]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var SquareTerminal = createLucideIcon("square-terminal", [
			["path", {
				d: "m7 11 2-2-2-2",
				key: "1lz0vl"
			}],
			["path", {
				d: "M11 13h4",
				key: "1p7l4v"
			}],
			["rect", {
				width: "18",
				height: "18",
				x: "3",
				y: "3",
				rx: "2",
				ry: "2",
				key: "1m3agn"
			}]
		]);
		/**
		* @license lucide-react v1.33.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		var Wrench = createLucideIcon("wrench", [["path", {
			d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
			key: "1ngwbx"
		}]]);
		//#endregion
		//#region ../dsh-plugin-desktop/src/client/DesktopNativeActions.tsx
		/** Shared launcher-backed actions rendered in settings and extended title bars. */
		/** Shared restart-menu order for Settings and the independent Desktop title bar. */
		function DesktopRestartMenuItems({ busy, t, onReload, onRestart, onRestartToRecovery }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "dshDesktopActionMenuItem",
					role: "menuitem",
					disabled: busy,
					onClick: onReload,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(RefreshCw, { "aria-hidden": "true" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("reloadRenderer") })]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "dshDesktopActionMenuItem",
					role: "menuitem",
					disabled: busy,
					onClick: onRestart,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(RotateCw, { "aria-hidden": "true" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("restartDesktop") })]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "dshDesktopActionMenuItem",
					role: "menuitem",
					disabled: busy,
					onClick: onRestartToRecovery,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LifeBuoy, { "aria-hidden": "true" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("restartToRecovery") })]
				})
			] });
		}
		/** Developer menu intentionally owns only the Developer Tools toggle. */
		function DesktopDeveloperMenuItems({ busy, t, onToggleDeveloperTools }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "dshDesktopActionMenuItem",
				role: "menuitem",
				disabled: busy,
				onClick: onToggleDeveloperTools,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Bug, { "aria-hidden": "true" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("toggleDeveloperTools") })]
			});
		}
		function DesktopNativeActions({ api, t, placement, terminalAvailable = true }) {
			const [exportingDiagnostics, setExportingDiagnostics] = (0, react.useState)(false);
			const [opening, setOpening] = (0, react.useState)(false);
			const [restarting, setRestarting] = (0, react.useState)(false);
			const [rendererAction, setRendererAction] = (0, react.useState)();
			const [restartMenuOpen, setRestartMenuOpen] = (0, react.useState)(false);
			const [developerMenuOpen, setDeveloperMenuOpen] = (0, react.useState)(false);
			const [failed, setFailed] = (0, react.useState)();
			const developerMenuRef = (0, react.useRef)(null);
			const restartMenuRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				if (!developerMenuOpen && !restartMenuOpen) return;
				const dismiss = (event) => {
					if (!developerMenuRef.current?.contains(event.target)) setDeveloperMenuOpen(false);
					if (!restartMenuRef.current?.contains(event.target)) setRestartMenuOpen(false);
				};
				const escape = (event) => {
					if (event.key === "Escape") {
						setDeveloperMenuOpen(false);
						setRestartMenuOpen(false);
					}
				};
				document.addEventListener("mousedown", dismiss);
				document.addEventListener("keydown", escape);
				return () => {
					document.removeEventListener("mousedown", dismiss);
					document.removeEventListener("keydown", escape);
				};
			}, [developerMenuOpen, restartMenuOpen]);
			(0, react.useEffect)(() => {
				if (restartMenuOpen) restartMenuRef.current?.querySelector("[role=\"menuitem\"]")?.focus();
			}, [restartMenuOpen]);
			const restartKeys = (event) => {
				const trigger = restartMenuRef.current?.querySelector("[aria-haspopup=\"menu\"]");
				if (event.key === "Escape" && restartMenuOpen) {
					event.preventDefault();
					event.stopPropagation();
					setRestartMenuOpen(false);
					trigger?.focus();
					return;
				}
				if (event.key === "Tab") {
					setRestartMenuOpen(false);
					return;
				}
				if (![
					"ArrowDown",
					"ArrowUp",
					"Home",
					"End"
				].includes(event.key)) return;
				event.preventDefault();
				event.stopPropagation();
				if (!restartMenuOpen) {
					setRestartMenuOpen(true);
					return;
				}
				const items = [...restartMenuRef.current?.querySelectorAll("[role=\"menuitem\"]:not(:disabled)") ?? []];
				const index = items.indexOf(document.activeElement);
				items[event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (index + (event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length]?.focus();
			};
			const busy = exportingDiagnostics || opening || restarting || rendererAction !== void 0;
			const exportDiagnostics = () => {
				if (busy || api.exportDiagnostics === void 0) return;
				setExportingDiagnostics(true);
				setFailed(void 0);
				api.exportDiagnostics().catch(() => {
					setFailed("diagnostics");
				}).finally(() => {
					setExportingDiagnostics(false);
				});
			};
			const open = () => {
				if (busy) return;
				setOpening(true);
				setFailed(void 0);
				api.openTerminal().catch(() => {
					setFailed("terminal");
				}).finally(() => {
					setOpening(false);
				});
			};
			const restart = (recovery = false) => {
				if (busy) return;
				setRestarting(true);
				setRestartMenuOpen(false);
				setFailed(void 0);
				(recovery ? api.restartToRecovery : api.restart)().catch(() => {
					setFailed("restart");
				}).finally(() => {
					setRestarting(false);
				});
			};
			const runRendererAction = (action) => {
				if (busy) return;
				const operation = action === "reload" ? api.reloadRenderer : api.toggleDeveloperTools;
				setRendererAction(action);
				setDeveloperMenuOpen(false);
				setRestartMenuOpen(false);
				setFailed(void 0);
				operation().catch(() => {
					setFailed(action);
				}).finally(() => {
					setRendererAction(void 0);
				});
			};
			const failureKey = failed === "diagnostics" ? "exportDiagnosticsError" : failed === "terminal" ? "openTerminalError" : failed === "restart" ? "restartDesktopError" : failed === "reload" ? "reloadRendererError" : "toggleDeveloperToolsError";
			if (placement === "settings") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshDesktopNativeActions",
				"data-placement": placement,
				children: [
					failed !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshDesktopNativeActionError",
						role: "alert",
						children: t(failureKey)
					}),
					api.exportDiagnostics !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "dshDesktopSettingsHeaderButton",
						disabled: busy,
						onClick: exportDiagnostics,
						children: t(exportingDiagnostics ? "exportingDiagnostics" : "exportDiagnostics")
					}),
					terminalAvailable && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "dshDesktopSettingsHeaderButton",
						disabled: busy,
						onClick: open,
						children: t(opening ? "openingTerminal" : "openTerminal")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopNativeActionMenuAnchor",
						ref: restartMenuRef,
						onKeyDown: restartKeys,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "dshDesktopSettingsHeaderButton",
							"aria-expanded": restartMenuOpen,
							"aria-haspopup": "menu",
							disabled: busy,
							onClick: () => {
								setRestartMenuOpen((value) => !value);
							},
							children: [t(restarting ? "restartingDesktop" : "restartDesktop"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronDown, { "aria-hidden": "true" })]
						}), restartMenuOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshDesktopActionMenu",
							role: "menu",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopRestartMenuItems, {
								busy,
								t,
								onReload: () => {
									runRendererAction("reload");
								},
								onRestart: () => {
									restart();
								},
								onRestartToRecovery: () => {
									restart(true);
								}
							})
						})]
					})
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshDesktopNativeActions",
				"data-placement": placement,
				children: [
					failed !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshDesktopNativeActionError",
						role: "alert",
						children: t(failureKey)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "dshDesktopTitlebarIconButton",
						"aria-label": t("openTerminal"),
						title: t("openTerminal"),
						disabled: busy,
						onClick: open,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SquareTerminal, { "aria-hidden": "true" })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopNativeActionMenuAnchor",
						ref: restartMenuRef,
						onKeyDown: restartKeys,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshDesktopTitlebarIconButton",
							"aria-label": t("restartOptions"),
							"aria-expanded": restartMenuOpen,
							"aria-haspopup": "menu",
							title: t("restartOptions"),
							disabled: busy,
							onClick: () => {
								setDeveloperMenuOpen(false);
								setRestartMenuOpen((value) => !value);
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RotateCw, { "aria-hidden": "true" })
						}), restartMenuOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshDesktopActionMenu",
							role: "menu",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopRestartMenuItems, {
								busy,
								t,
								onReload: () => {
									runRendererAction("reload");
								},
								onRestart: () => {
									restart();
								},
								onRestartToRecovery: () => {
									restart(true);
								}
							})
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopNativeActionMenuAnchor",
						ref: developerMenuRef,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshDesktopTitlebarIconButton",
							"aria-label": t("developerOptions"),
							"aria-expanded": developerMenuOpen,
							"aria-haspopup": "menu",
							title: t("developerOptions"),
							disabled: busy,
							onClick: () => {
								setRestartMenuOpen(false);
								setDeveloperMenuOpen((value) => !value);
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Wrench, { "aria-hidden": "true" })
						}), developerMenuOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshDesktopActionMenu",
							role: "menu",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopDeveloperMenuItems, {
								busy,
								t,
								onToggleDeveloperTools: () => {
									runRendererAction("devtools");
								}
							})
						})]
					})
				]
			});
		}
		//#endregion
		//#region ../dsh-plugin-desktop/src/client/desktop-settings-locales.ts
		/** Desktop-owned settings copy. */
		var zh = {
			language: "zh",
			loggingTitle: "日志",
			developerLogging: "开发者日志",
			developerLoggingBody: "立即记录模型、工具、重试、HTTP、进程通信和界面诊断的元数据，不主动采集提示词、工具参数或响应正文；日志会随诊断 ZIP 导出。会话事件可按序号与官方 Session Log 对照。",
			logLevel: "日志级别",
			remoteControl: "远程控制",
			remoteControlNew: "新功能",
			aaSaving: "正在保存手机连接设置…",
			aaLoadFailed: "手机连接未能启动。选择“重试加载”以重试；如果仍然失败，请检查日志。",
			retryAa: "重试加载",
			aaSaveFailed: "未能保存手机连接设置。请重试。",
			aaSaved: "手机连接设置已保存。",
			aaTitle: "Agents-Anywhere",
			aaIntro: "通过 Agents-Anywhere，在手机或浏览器中访问这台电脑上的 DSH。",
			aaDisabled: "关闭手机连接",
			aaDisabledBody: "不在手机或浏览器中通过 Agents-Anywhere 访问这台电脑。",
			aaEnabled: "开启手机连接",
			aaEnabledBody: "开启后，打开侧边栏中的“手机连接”完成设置。",
			beta: "Beta",
			nav: "桌面设置",
			title: "DSH Desktop 设置",
			intro: "管理 Profile，设置窗口外观、连接方式和通知。",
			pluginSettingsMovedNotice: "插件市场和远程控制设置已移至插件页面。",
			goToPlugins: "前往插件页面",
			loading: "正在读取桌面设置…",
			retry: "重试",
			unavailable: "暂时无法读取桌面设置。",
			operationFailed: "暂时无法完成这项操作，请稍后重试。",
			exportDiagnostics: "导出诊断信息",
			exportingDiagnostics: "正在准备导出…",
			exportDiagnosticsError: "未能准备诊断信息。请重试。",
			openTerminal: "打开 DSH 终端",
			openingTerminal: "正在打开…",
			openTerminalError: "未能打开 DSH 终端。请重试；如果仍然失败，可导出诊断信息排查。",
			updatesTitle: "版本与更新",
			updatesIntro: "查看当前版本，并检查是否有可用的新版本。发现新版本后，Desktop 会引导你下载并安装。",
			currentVersion: "当前版本",
			checkForUpdates: "检查更新",
			checkingForUpdates: "正在检查…",
			checkForUpdatesError: "暂时无法检查更新，请稍后再试。",
			restartDesktop: "重启",
			restartingDesktop: "正在重启…",
			restartOptions: "重启选项",
			restartToRecovery: "重启到恢复模式",
			restartDesktopError: "暂时无法重启 DSH Desktop，请稍后再试。",
			developerOptions: "开发者选项",
			reloadRenderer: "重新加载界面",
			reloadRendererError: "未能重新加载界面。请重试。",
			toggleDeveloperTools: "切换开发者工具",
			toggleDeveloperToolsError: "暂时无法切换开发者工具，请稍后再试。",
			readOnly: "当前设置为只读，无法保存更改。",
			restarting: "选择已保存，DSH Desktop 正在重启以应用改动。",
			restartRequired: "选择已保存，重启 DSH Desktop 后生效。",
			profileTitle: "Profile",
			profileIntro: "Profile 是一套配置环境。选择启动时使用的 Profile，或创建新的 Profile。",
			profileReady: "可使用",
			profileUnavailable: "不适用于桌面版",
			activeProfile: "当前",
			profileName: "Profile 名称",
			profileNamePlaceholder: "例如：work",
			creatingProfile: "正在创建…",
			create: "创建",
			deleteProfile: "删除",
			confirmDeleteProfile: "删除 Profile",
			cancelDeleteProfile: "取消",
			deleteProfileWarning: "将删除此 Profile 的本地配置和插件文件，且无法撤销。",
			deletingProfile: "正在删除…",
			marketTitle: "插件市场",
			marketIntro: "选择一个插件市场。一次只能启用一个。",
			marketDisabled: "关闭插件市场",
			marketDisabledBody: "不加载插件市场界面。",
			communityMarket: "dsh-community-market",
			communityMarketBody: "DSH Desktop 内置的开放插件市场，支持添加和选择自定义插件数据源。",
			dshMarket: "dsh-market",
			dshMarketBody: "社区热门的插件市场，数据来自",
			legacyMarketNotice: "从旧版升级后，插件市场会保持关闭，直到你在这里明确选择。",
			marketLoadFailed: "所选插件市场未能加载。请选择其他市场，或选择“重试加载”。",
			selected: "已选择",
			retryMarket: "重试加载",
			presentationTitle: "窗口模式",
			presentationIntro: "选择窗口布局和桌面操作方式。",
			compatibilityMode: "兼容模式",
			compatibilityModeBody: "使用官方客户端布局，顶部提供独立的桌面控制栏。兼容性最好。",
			extendedMode: "扩展模式",
			extendedModeBody: "在官方内容区域外提供独立顶栏和侧边栏，可搭配玻璃背景。",
			extendedUnavailableLinux: "扩展模式目前支持 macOS 和 Windows。",
			advancedMode: "增强模式",
			advancedModeBody: "使用桌面专用布局，调整侧边栏、内容面板和窗口操作方式。",
			advancedUnavailableLinux: "增强模式目前支持 macOS 和 Windows。",
			switchPresentationMode: "切换窗口模式",
			switchingPresentationMode: "正在保存并准备重启…",
			switchPresentationModeError: "未能切换窗口模式。请重试。",
			windowMaterial: "窗口材质",
			windowMaterialBody: "设置窗口背景效果。更改后需重启应用才能生效。",
			windowMaterialOff: "纯色背景",
			windowMaterialTransparent: "玻璃背景",
			webTitle: "浏览器与局域网",
			webIntro: "允许在浏览器中打开当前 Profile，并选择可访问的设备范围。",
			openBrowser: "允许在浏览器中打开",
			browserCompatibilityNotice: "浏览器访问仅在兼容模式下可用；如需开启，请先选择兼容模式。",
			lanAccess: "局域网访问（需要 HTTPS）",
			lanStatus: "局域网 HTTPS 状态",
			lanStatusInactive: "未开启",
			lanStatusStarting: "正在启动",
			lanStatusReady: "已就绪",
			lanStatusFailed: "启动失败",
			lanError: "错误代码",
			browserUrls: "浏览器访问地址",
			copyBrowserUrl: "复制地址",
			browserUrlCopied: "已复制",
			lanHttpsUrls: "局域网 HTTPS 地址",
			lanTrustNotice: "请在访问设备上安装并信任下方证书。仅跳过浏览器的证书警告，不能保证页面功能正常；部分浏览器仍可能限制相关安全功能。",
			lanCaTitle: "设置信任证书",
			lanCaFingerprint: "本地 CA SHA-256 指纹",
			lanCaDownloads: "在需要访问 DSH Desktop 的设备上下载、安装并信任此证书：",
			lanWarningTitle: "开启局域网访问？",
			lanWarningBody: "同一局域网中，持有访问链接的人可以通过 DSH 操作这台电脑。请仅与可信任的人共享链接。连接使用 HTTPS；访问设备需要安装并信任本机提供的证书。",
			lanCancel: "取消",
			lanConfirm: "开启局域网访问",
			notificationsTitle: "桌面通知",
			notificationsIntro: "在任务完成或失败时接收系统通知。通知不会显示会话内容。",
			notificationsEnabled: "启用桌面通知",
			turnCompletion: "本轮任务完成",
			turnFailure: "本轮任务失败",
			jobCompletion: "后台任务完成",
			jobFailure: "后台任务失败",
			scheduleCompletion: "自动化任务完成",
			scheduleFailure: "自动化任务失败"
		};
		var en = {
			language: "en",
			loggingTitle: "Logging",
			developerLogging: "Developer logging",
			developerLoggingBody: "Trace model, tool, retry, HTTP, IPC and UI metadata immediately. Prompts, tool arguments and response bodies are not collected by these observers. Logs are included in diagnostic ZIP exports. Match session events to the official Session Log by sequence number.",
			logLevel: "Log level",
			remoteControl: "Remote control",
			remoteControlNew: "New feature",
			aaSaving: "Saving phone connection settings…",
			aaLoadFailed: "Phone connection could not start. Select Retry loading to try again. If it still fails, check the logs.",
			retryAa: "Retry loading",
			aaSaveFailed: "Could not save phone connection settings. Please try again.",
			aaSaved: "Phone connection settings saved.",
			aaTitle: "Agents-Anywhere",
			aaIntro: "Use Agents-Anywhere to access DSH on this computer from your phone or a browser.",
			aaDisabled: "Turn off phone connection",
			aaDisabledBody: "Do not use Agents-Anywhere to access this computer from a phone or browser.",
			aaEnabled: "Turn on phone connection",
			aaEnabledBody: "After enabling, open Phone connection in the sidebar to finish setup.",
			beta: "Beta",
			nav: "Desktop settings",
			title: "DSH Desktop settings",
			intro: "Manage Profiles and set up window appearance, connections, and notifications.",
			pluginSettingsMovedNotice: "Plugin market and remote control settings have moved to the Plugins page.",
			goToPlugins: "Go to Plugins",
			loading: "Loading Desktop settings…",
			retry: "Try again",
			unavailable: "Desktop settings are temporarily unavailable.",
			operationFailed: "This action could not be completed. Please try again shortly.",
			exportDiagnostics: "Export Diagnostics",
			exportingDiagnostics: "Preparing export…",
			exportDiagnosticsError: "Could not prepare diagnostics. Please try again.",
			openTerminal: "Open DSH Terminal",
			openingTerminal: "Opening…",
			openTerminalError: "Could not open DSH Terminal. Please try again. If it still fails, export diagnostics to investigate.",
			updatesTitle: "Version and updates",
			updatesIntro: "See the installed version and check whether a newer release is available. When one is found, Desktop guides you through downloading and installing it.",
			currentVersion: "Current version",
			checkForUpdates: "Check for updates",
			checkingForUpdates: "Checking…",
			checkForUpdatesError: "Updates could not be checked just now. Please try again shortly.",
			restartDesktop: "Restart",
			restartingDesktop: "Restarting…",
			restartOptions: "Restart options",
			restartToRecovery: "Restart in Recovery Mode",
			restartDesktopError: "DSH Desktop could not be restarted just now. Please try again shortly.",
			developerOptions: "Developer options",
			reloadRenderer: "Reload interface",
			reloadRendererError: "Could not reload the interface. Please try again.",
			toggleDeveloperTools: "Toggle Developer Tools",
			toggleDeveloperToolsError: "Developer Tools could not be toggled just now. Please try again shortly.",
			readOnly: "These settings are read-only. Changes cannot be saved.",
			restarting: "Your choice was saved. DSH Desktop is restarting to apply the change.",
			restartRequired: "Your choice was saved and will take effect after DSH Desktop restarts.",
			profileTitle: "Profile",
			profileIntro: "A Profile is a configuration environment. Choose the Profile used at startup or create a new one.",
			profileReady: "Available",
			profileUnavailable: "Not compatible with Desktop",
			activeProfile: "Current",
			profileName: "Profile name",
			profileNamePlaceholder: "For example: work",
			creatingProfile: "Creating…",
			create: "Create",
			deleteProfile: "Delete",
			confirmDeleteProfile: "Delete Profile",
			cancelDeleteProfile: "Cancel",
			deleteProfileWarning: "This deletes the Profile’s local configuration and plugin files. This cannot be undone.",
			deletingProfile: "Deleting…",
			marketTitle: "Plugin market",
			marketIntro: "Choose a plugin market. Only one can be enabled at a time.",
			marketDisabled: "Turn off plugin market",
			marketDisabledBody: "Do not load a plugin market interface.",
			communityMarket: "dsh-community-market",
			communityMarketBody: "The open plugin market built into DSH Desktop, with support for custom plugin data sources.",
			dshMarket: "dsh-market",
			dshMarketBody: "A popular community plugin market powered by data from",
			legacyMarketNotice: "After upgrading from an earlier version, the plugin market stays off until you explicitly choose one here.",
			marketLoadFailed: "The selected plugin market could not load. Choose another market or select Retry loading.",
			selected: "Selected",
			retryMarket: "Try loading again",
			presentationTitle: "Window mode",
			presentationIntro: "Choose a window layout and desktop controls.",
			compatibilityMode: "Compatibility mode",
			compatibilityModeBody: "Use the official client layout with an independent Desktop control bar above it. This mode offers the best compatibility.",
			extendedMode: "Extended mode",
			extendedModeBody: "Add an independent titlebar and sidebar around the official content area, with optional glass effects.",
			extendedUnavailableLinux: "Extended mode is currently available on macOS and Windows.",
			advancedMode: "Enhanced mode",
			advancedModeBody: "Use a desktop layout with adjusted sidebars, content panels, and window controls.",
			advancedUnavailableLinux: "Enhanced mode is currently available on macOS and Windows.",
			switchPresentationMode: "Switch window mode",
			switchingPresentationMode: "Saving and preparing to restart…",
			switchPresentationModeError: "Could not switch window mode. Please try again.",
			windowMaterial: "Window material",
			windowMaterialBody: "Set the window background effect. Restart the app to apply changes.",
			windowMaterialOff: "Solid background",
			windowMaterialTransparent: "Glass background",
			webTitle: "Browser and local network",
			webIntro: "Allow browser access to the current Profile and choose which devices can reach it.",
			openBrowser: "Allow opening this Profile in a browser",
			browserCompatibilityNotice: "Browser access is only available in compatibility mode. Select compatibility mode first to enable it.",
			lanAccess: "Local-network access (HTTPS required)",
			lanStatus: "Local-network HTTPS status",
			lanStatusInactive: "Off",
			lanStatusStarting: "Starting",
			lanStatusReady: "Ready",
			lanStatusFailed: "Failed to start",
			lanError: "Error code",
			browserUrls: "Browser addresses",
			copyBrowserUrl: "Copy address",
			browserUrlCopied: "Copied",
			lanHttpsUrls: "Local-network HTTPS addresses",
			lanTrustNotice: "Install and trust the certificate below on each device you use to connect. Bypassing a browser certificate warning does not guarantee that the page will work; some browsers may still restrict security-related features.",
			lanCaTitle: "Trust the certificate",
			lanCaFingerprint: "Local CA SHA-256 fingerprint",
			lanCaDownloads: "Download, install, and trust this certificate on each device that will access DSH Desktop:",
			lanWarningTitle: "Enable local-network access?",
			lanWarningBody: "Anyone on the same local network who has the access link can use DSH to operate this computer. Share the link only with people you trust. Connections use HTTPS; each device must install and trust the certificate provided by this computer.",
			lanCancel: "Cancel",
			lanConfirm: "Enable local-network access",
			notificationsTitle: "Desktop notifications",
			notificationsIntro: "Receive system notifications when tasks finish or fail. Notifications do not show conversation content.",
			notificationsEnabled: "Enable Desktop notifications",
			turnCompletion: "Current turn completed",
			turnFailure: "Current turn failed",
			jobCompletion: "Background job completed",
			jobFailure: "Background job failed",
			scheduleCompletion: "Automation task completed",
			scheduleFailure: "Automation task failed"
		};
		//#endregion
		//#region src/app-icon.ts
		var DESKTOP_APP_ICONS = Object.freeze(["default", "classic"]);
		/**
		* @param icon - A choice.
		* @param zh - Chinese copy.
		* @returns The choice's short name.
		*/
		function appIconLabel(icon, zh) {
			return icon === "classic" ? zh ? "经典" : "Classic" : zh ? "默认" : "Default";
		}
		/**
		* Where a choice shows. On macOS the running app replaces its Dock and menu bar images, while the signed bundle keeps
		* its own icon. Windows and Linux packages are not signed, so the app also points the shortcuts and the desktop entry
		* they installed at the choice; only the program file itself keeps the default.
		* @param platform - `process.platform` of the app.
		* @param zh - Chinese copy.
		*/
		function appIconDescription(platform, zh) {
			if (platform === "darwin") return zh ? "更改程序坞和菜单栏中的图标，立即生效。访达、通知以及应用未运行时的程序坞仍显示默认图标。" : "Changes the icon in the Dock and menu bar right away. Finder, notifications and the Dock while the app is not running keep the default icon.";
			if (platform === "win32") return zh ? "更改开始菜单、桌面和任务栏快捷方式，以及窗口和托盘中的图标，立即生效。程序文件本身仍显示默认图标；为所有用户安装时，开始菜单和桌面快捷方式需要管理员权限，也保持默认。" : "Changes the icon of Start menu, desktop and taskbar shortcuts, windows and the tray right away. The program file itself keeps the default icon; when installed for all users, so do the Start menu and desktop shortcuts, which need administrator rights.";
			return zh ? "更改应用菜单、程序坞、窗口和托盘中的图标，立即生效。AppImage 只更改窗口和托盘中的图标。" : "Changes the icon in the application menu, dock, windows and tray right away. An AppImage changes only the window and tray icons.";
		}
		//#endregion
		//#region build/app-icon-preview.png
		var app_icon_preview_default$1 = "data:image/png;base64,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";
		//#endregion
		//#region build/app-icon-preview-dark.png
		var app_icon_preview_dark_default = "data:image/png;base64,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";
		//#endregion
		//#region build/classic/app-icon-preview.png
		var app_icon_preview_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAsSAAALEgHS3X78AAAgAElEQVR42u2dCXxU9bXHB4KigOw7BERFoVpwQcEFu4gLUkBxRduKVVttaxULlboUNxC1Vru8Vku1fXXDpSr4+h5iW9vSVkX2XSAiBFEWQUBRSDL3ne+Ze+785+bOZJLMJCFkPp+TmTu581/O7/c/5/zXG4tV8+V5nr5fddVVsWuuuSY25soxBSNHjGjMd3Pnzg3uk88H/uxnPyu8++67T//JT35y2a233nrTj3/848kTJkz47c033/ysyKwf/ehHs0UWiRSNHz++WGS7fN4r4sn/PbnXk9948lvvtttu826//XZv4sSJ3h133OHdeeed3l133eXdc8893qRJk7zJkyd79957rzdlyhSV++67z7v/vvu9++8XeeAB74Gw3J/4332I3Gu/Iw3SIk3SJg/yIk/ypgyUhTJRNspIWSkzZacO1IU6+XWbTV2pM3VHB+gCnaAbdISuHL3pOzq9csyVBegYXbu6r5WXm/kVY8Y0uvjiiwuOO+642PDhw/W7B376QMtx48addf31199x7bXXTr/66quLrrjiis8uu+wy75JLLvHkfu+CCy7w5H5v6NCh3llnneWdccYZ3pe//GXv9NNP90477TTvlFNO8QYOHOiddNJJKnwuJ4MGeYOykJNPPrnSUlGakeUJlZc6UBfqRN2oI3WlztQdHaALdIJu0BG6QmfoDh0KQVui0+HnDY+h44tE11eMuaJRFBY18vrSl76k71//+tcbjRo1qvHo0ZfotTC42XXXXTfqW9/61lNSmU1UbsSIEd5Xv/pVVZgU3vviF7/ofeELX4j36dOn9KijjioRKfWlzJc40qcP0sfLJH37In1rWTKXEbE6+WL1tHqXoAt0gm7QEbpCZ+gOHaJLdIpu0TG6Hj16dAzdg4GLSV5fF110kb5/+9vfjknBGksBNPMf/OAHncaMGXOrsHjteeed5w05Y4g3YMAA7+ijj6byJUceeWSpSFzEU+l9pNe7d+8UOQI54ohIOfzwwxOS5v91SqysIunv612u/oFuEoKulBzoEF0OGTLEQ7foGF2jc3R//vnnNwILMHExyhv4F154oTKPz2Kiml9++eUT5HoLJg2TB5OPFGZrJXygXRAPO+wwrxfSq1cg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";
		//#endregion
		//#region src/client/app-icon-previews.tsx
		/** The icons:export thumbnails of each app icon choice, with this variant's own badge. */
		/** Each choice in a light and a dark theme. The classic icon looks the same in both, so it has one image. */
		var APP_ICON_PREVIEWS = Object.freeze({
			default: Object.freeze({
				light: app_icon_preview_default$1,
				dark: app_icon_preview_dark_default
			}),
			classic: Object.freeze({
				light: app_icon_preview_default,
				dark: app_icon_preview_default
			})
		});
		/**
		* A choice's thumbnail in the rendition the system shows for the page's theme, as the macOS Dock does with the layered
		* icon and Windows and Linux do with the Dark rendition.
		* @param props.icon - The choice.
		* @param props.size - Width and height in CSS pixels.
		*/
		function AppIconPreview({ icon, size }) {
			const { light, dark } = APP_ICON_PREVIEWS[icon];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("picture", { children: [dark !== light && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("source", {
				srcSet: dark,
				media: "(prefers-color-scheme: dark)"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
				src: light,
				alt: "",
				width: size,
				height: size,
				draggable: false
			})] });
		}
		//#endregion
		//#region src/client/app-icon-setting.tsx
		/** The app icon row of Desktop settings; setup offers the same choice on its first page. */
		/**
		* The artwork in the Dock, window frames and tray: the default whale tail, or the classic DeepSeek whale. A choice
		* shows at once; Safe Mode keeps the default.
		*/
		function NextAppIconSetting({ state, language, run }) {
			const zh = language.startsWith("zh");
			const labelId = (0, react.useId)();
			const choices = (0, react.useRef)({});
			const [pending, setPending] = (0, react.useState)();
			const [failure, setFailure] = (0, react.useState)("");
			const value = pending ?? state.preferences.appIcon ?? "default";
			const choose = (appIcon) => {
				if (appIcon === value || pending !== void 0) return;
				setPending(appIcon);
				setFailure("");
				run({
					type: "app-icon",
					appIcon
				}).catch((error) => {
					setFailure(error instanceof Error ? error.message : String(error));
				}).finally(() => {
					setPending(void 0);
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshDesktopSettingsUpdateRow",
				"data-next-app-icon": "",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dshDesktopSettingsToggleCopy",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshDesktopSettingsToggleLabel",
							id: labelId,
							children: zh ? "应用图标" : "App icon"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshDesktopSettingsToggleDescription",
							children: state.safeMode ? zh ? "安全模式固定使用默认图标。" : "Safe Mode always shows the default icon." : appIconDescription(state.platform, zh)
						}),
						failure && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							role: "alert",
							className: "dshDesktopSettingsError",
							children: failure
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dshDesktopSettingsIconChoices",
					role: "radiogroup",
					"aria-labelledby": labelId,
					children: DESKTOP_APP_ICONS.map((icon, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						ref: (button) => {
							choices.current[icon] = button;
						},
						type: "button",
						role: "radio",
						className: "dshDesktopSettingsIconChoice",
						"aria-checked": value === icon,
						tabIndex: value === icon ? 0 : -1,
						disabled: state.safeMode,
						onClick: () => {
							choose(icon);
						},
						onKeyDown: (event) => {
							const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
							if (step === 0) return;
							event.preventDefault();
							const next = DESKTOP_APP_ICONS[(index + step + DESKTOP_APP_ICONS.length) % DESKTOP_APP_ICONS.length];
							choices.current[next]?.focus();
							choose(next);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AppIconPreview, {
							icon,
							size: 40
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: appIconLabel(icon, zh) })]
					}, icon))
				})]
			});
		}
		//#endregion
		//#region src/client/permissions.tsx
		/** One official-component dialog for every native permission entry point. */
		function DesktopPermissionsSection({ service, language }) {
			const zh = language.startsWith("zh");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsGroup, {
				"aria-label": zh ? "系统权限" : "System permissions",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshDesktopSettingsUpdateRow",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshDesktopSettingsUpdateSummary",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: zh ? "系统权限" : "System permissions" })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopPermissionsButton, {
						service,
						language,
						className: "dshDesktopSettingsButton"
					})]
				})
			});
		}
		function DesktopPermissionsButton({ service, language, iconOnly = false, disabled = false, label: customLabel, permission, className }) {
			const [open, setOpen] = (0, react.useState)(false);
			const zh = language.startsWith("zh");
			const label = customLabel ?? (zh ? "授权设置" : "Permissions");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: iconOnly ? "ghost" : "outline",
				size: "sm",
				"aria-label": label,
				disabled,
				className: iconOnly ? "dshNextSettingsGear" : className,
				icon: iconOnly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconSettingsOutlineRegular, {}) : void 0,
				onClick: () => {
					setOpen(true);
				},
				children: iconOnly ? null : label
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopPermissionsDialog, {
				open,
				onClose: () => {
					setOpen(false);
				},
				service,
				language,
				permission
			})] });
		}
		function DesktopPermissionsDialog({ open, onClose, service, language, permission }) {
			const zh = language.startsWith("zh");
			const body = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				const dialog = open ? body.current?.closest("[role=\"dialog\"]") : null;
				if (!dialog) return;
				const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
				const buttons = () => [...dialog.querySelectorAll("button:not(:disabled)")];
				const trapTab = (event) => {
					if (event.key !== "Tab") return;
					const targets = buttons();
					const first = targets[0], last = targets.at(-1);
					if (!targets.includes(document.activeElement) || event.shiftKey && document.activeElement === first || !event.shiftKey && document.activeElement === last) {
						event.preventDefault();
						(event.shiftKey ? last : first)?.focus();
					}
				};
				buttons()[0]?.focus();
				document.addEventListener("keydown", trapTab);
				return () => {
					document.removeEventListener("keydown", trapTab);
					previous?.focus({ preventScroll: true });
				};
			}, [open]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
				open,
				onClose,
				title: permission === "microphone" ? zh ? "麦克风权限" : "Microphone permission" : zh ? "系统权限" : "System permissions",
				closeLabel: zh ? "关闭" : "Close",
				className: "dshNextPermissionsDialog",
				description: zh ? "按需授权。更改系统权限后，可能需要重启应用。" : "Grant access when needed. You may need to restart the app after changing system permissions.",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					ref: body,
					children: open && (service ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PermissionDetails, {
						service,
						language,
						permission
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "status",
						children: zh ? "请在运行 DSH 的桌面应用中管理系统权限。" : "Manage system permissions in the desktop app running DSH."
					}))
				})
			});
		}
		function PermissionDetails({ service, language, permission: onlyPermission }) {
			const t = (zh, en) => language.startsWith("zh") ? zh : en;
			const [snapshots, setSnapshots] = (0, react.useState)([]);
			const [busy, setBusy] = (0, react.useState)(false);
			const [failure, setFailure] = (0, react.useState)("");
			const pending = (0, react.useRef)(false);
			const revision = (0, react.useRef)(0);
			(0, react.useEffect)(() => {
				let disposed = false;
				const refresh = () => {
					if (pending.current) return;
					const current = ++revision.current;
					const permissions = onlyPermission ? [onlyPermission] : [
						"microphone",
						"screen",
						"accessibility"
					];
					Promise.all(permissions.map((permission) => service.query(permission))).then((values) => {
						if (!disposed && current === revision.current) {
							setSnapshots(values);
							setFailure("");
						}
					}).catch((error) => {
						if (!disposed && current === revision.current) setFailure(String(error));
					});
				};
				refresh();
				window.addEventListener("focus", refresh);
				return () => {
					disposed = true;
					window.removeEventListener("focus", refresh);
				};
			}, [service, onlyPermission]);
			const perform = async (permission, action) => {
				if (pending.current) return;
				pending.current = true;
				revision.current++;
				setBusy(true);
				setFailure("");
				try {
					await service[action](permission);
					const snapshot = await service.query(permission);
					setSnapshots((values) => values.map((value) => value.permission === permission ? snapshot : value));
				} catch (error) {
					setFailure(error instanceof Error ? error.message : String(error));
				} finally {
					pending.current = false;
					setBusy(false);
				}
			};
			const labels = (permission) => ({
				granted: t("已允许", "Allowed"),
				denied: permission === "microphone" ? t("已拒绝", "Denied") : t("未授权", "Not granted"),
				restricted: t("受系统限制", "Restricted"),
				"not-determined": t("尚未授权", "Not requested"),
				unknown: t("由系统管理", "Managed by the system")
			});
			const guidance = {
				screen: t("开启后 macOS 会要求重新打开应用。", "macOS asks to reopen the app after you turn this on."),
				accessibility: t("若系统设置中已显示开启，请移除本应用后重新添加。", "If System Settings already shows it on, remove the app from the list and add it again.")
			};
			const descriptions = {
				screen: t("用于截图，让 AI 读取屏幕内容。", "Take screenshots so AI can read what is on screen."),
				accessibility: t("允许 Computer Use 操作鼠标和键盘。", "Allow Computer Use to control the mouse and keyboard."),
				microphone: t("允许需要录音的功能使用麦克风。", "Allow features that record audio to use the microphone.")
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshNextPermissionList",
				children: [failure && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "dshDesktopSettingsError",
					children: failure
				}), (onlyPermission ? [onlyPermission] : [
					"screen",
					"accessibility",
					"microphone"
				]).map((permission) => {
					const snapshot = snapshots.find((value) => value.permission === permission);
					const label = {
						microphone: t("麦克风", "Microphone"),
						screen: t("屏幕录制", "Screen recording"),
						accessibility: t("辅助功能", "Accessibility")
					}[permission];
					return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshNextPermissionRow",
						role: "group",
						"aria-label": label,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshNextPermissionCopy",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: label }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "dshDesktopSettingsHint",
									children: descriptions[permission]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "dshNextPermissionStatus",
									role: "status",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.StateDot, { state: snapshot?.status === "granted" ? "done" : snapshot?.status === "denied" || snapshot?.status === "restricted" ? "error" : "idle" }), snapshot ? labels(permission)[snapshot.status] : t("正在读取…", "Loading…")]
								}),
								snapshot?.status === "denied" && permission !== "microphone" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "dshDesktopSettingsHint",
									children: guidance[permission]
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshNextPluginActions",
							children: [snapshot?.canRequest && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								size: "sm",
								disabled: busy,
								onClick: () => {
									perform(permission, "request");
								},
								children: t("请求授权", "Request access")
							}), snapshot?.canOpenSettings && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								size: "sm",
								disabled: busy,
								onClick: () => {
									perform(permission, "openSettings");
								},
								children: t("打开系统设置", "Open system settings")
							})]
						})]
					}, permission);
				})]
			});
		}
		//#endregion
		//#region src/client/desktop-state.ts
		function useDesktopState(adapter) {
			const state = (0, react.useSyncExternalStore)(adapter.subscribe, adapter.getSnapshot, adapter.getSnapshot);
			(0, react.useEffect)(() => {
				adapter.refresh().catch(() => {});
				const timer = setInterval(() => {
					if (!document.hidden) adapter.refresh().catch(() => {});
				}, 2e3);
				return () => clearInterval(timer);
			}, [adapter]);
			return state;
		}
		//#endregion
		//#region src/update-state.ts
		function updateLabel(state, language) {
			const t = (zh, en) => language.toLowerCase().startsWith("zh") ? zh : en;
			switch (state.phase) {
				case "checking": return t("正在检查更新…", "Checking for updates…");
				case "current": return t("已是最新版本", "Up to date");
				case "available": return t(`发现新版本 ${state.version}`, `Update available: ${state.version}`);
				case "downloading": {
					const progress = state.total ? `${Math.min(100, Math.floor((state.received ?? 0) / state.total * 100))}%` : `${Math.floor((state.received ?? 0) / 1048576)} MB`;
					return t(`正在下载更新 ${progress}`, `Downloading update ${progress}`);
				}
				case "preparing": return t("正在准备安装…", "Preparing update…");
				case "ready": return t(`${state.version} 已下载，安装并重启`, `${state.version} downloaded — Install and restart`);
				case "installing": return t("正在安装并重启…", "Installing and restarting…");
				case "error":
					if (state.error === "development") return t("开发环境可检查更新，请使用安装版进行更新。", "Updates can be checked in development. Install a packaged build to update.");
					if (state.error === "unsupported") return t("当前平台暂不支持应用内更新。", "In-app updates are unavailable on this platform.");
					if (state.error === "service") return t("暂时无法获取更新，请稍后重试。", "Updates are temporarily unavailable. Try again later.");
					if (state.error === "download") switch (state.downloadFailure) {
						case "space": return t("磁盘空间不足，无法下载更新。请释放空间后重试。", "Not enough disk space to download the update. Free up space, then retry.");
						case "permission": return t("无法写入更新文件，请检查目录权限后重试。", "Cannot write the update files. Check the folder permissions and retry.");
						case "busy": return t("更新文件正被占用，请关闭占用它的程序后重试。", "An update file is in use. Close the program using it, then retry.");
						case "network": return t("下载更新失败，请检查网络连接后重试。", "Could not download the update. Check your connection and try again.");
						case void 0:
					}
					return t("更新未完成，请重试。", "The update could not be completed. Please retry.");
				default: return t("检查更新", "Check for updates");
			}
		}
		function updateAction(state) {
			if (state.phase === "ready") return "install-update";
			if (state.phase === "available" || state.phase === "error" && state.version && state.error !== "service") return "download-update";
			if ([
				"idle",
				"current",
				"error"
			].includes(state.phase)) return "check-updates";
		}
		/** Bilingual detail for failures that intentionally invalidate an update offer. */
		function updateErrorDetailLabel(state, language) {
			const code = typeof state.detail === "string" ? state.detail : "";
			const t = (zh, en) => language.toLowerCase().startsWith("zh") ? zh : en;
			if (code === "silent_agent_unavailable") return t("受信任静默更新代理尚未就绪；已阻止更新，不会回退到普通 UAC 流程。当前版本保持不变。", "The restricted silent update agent is not ready. The update is blocked and will not fall back to ordinary UAC. Your current version is unchanged.");
			if (code === "trusted_feed_unavailable") return t("未配置可验证的 DSH 受信任更新源；已阻止静默更新。当前版本保持不变。", "No verifiable trusted DSH update source is configured. The silent update is blocked and your current version is unchanged.");
			if (code === "trusted_offer_mismatch") return t("受信任更新包与已签名清单不一致；已阻止安装。当前版本保持不变。", "The trusted update package does not match its signed manifest. Installation was blocked and your current version is unchanged.");
			if (code === "trusted_artifact_missing") return t("受信任更新包尚未就绪；已阻止静默安装。当前版本保持不变。", "The trusted update package is not ready. Silent installation was blocked and your current version is unchanged.");
			if (code === "trusted_artifact_sha256_mismatch" || code === "sha256_mismatch") return t("更新包 SHA256 校验失败；已阻止更新。当前版本保持不变。", "The update package SHA256 check failed. The update was blocked and your current version is unchanged.");
			if (code === "trusted_artifact_size_mismatch" || code === "artifact_size_mismatch") return t("更新包大小与已签名清单不一致；已阻止更新。当前版本保持不变。", "The update package size does not match the signed manifest. The update was blocked and your current version is unchanged.");
			if (code.startsWith("trusted_") || code.startsWith("silent_") || code.startsWith("signature_") || code.startsWith("manifest_") || code.startsWith("guard_") || code === "invalid_signature" || code === "certificate_mismatch") return t(`受信任更新校验或提交未通过（${code}）；已阻止更新。当前版本保持不变，详情已写入更新日志。`, `Trusted update validation or submission failed (${code}). The update was blocked, your current version is unchanged, and details were written to the update log.`);
			return void 0;
		}
		/** Progress copy is owned by the UI so every update stage is localized. */
		function updateProgressLabel(progress, language) {
			const t = (zh, en) => language.toLowerCase().startsWith("zh") ? zh : en;
			switch (progress?.stage) {
				case "registering": return t("正在请求一次 Windows UAC 确认，以注册受限制的 DSH 更新代理…", "Requesting one Windows UAC confirmation to register the restricted DSH update agent…");
				case "trusted-checking": return t("正在验证受信任更新源…", "Checking the trusted update source…");
				case "trusted-available": return t("发现受信任的新版本，等待下载。", "A trusted new version is available and ready to download.");
				case "trusted-downloading": return t("正在下载受信任的新版本…", "Downloading the trusted new version…");
				case "trusted-ready": return t("更新包已下载，并已核对清单中声明的 SHA256；安装前仍须由受限代理验证发行方签名、哈希和 ABI。", "The package has been downloaded and matched against the SHA256 declared in the accompanying manifest. The restricted agent must still verify the publisher signature, hash, and ABI compatibility before installation.");
				case "updating": return t("更新中：正在把更新包提交给受限代理，由代理执行签名、哈希和 ABI 预检…", "Updating: submitting the package to the restricted agent for signature, hash, and ABI preflight checks…");
				case "restarting": return t("正在重启到新版本并保留会话；新版本启动后会自动恢复会话。", "Restarting into the new version while keeping your session. The session will resume automatically after startup.");
				case "health-checking": return t("正在启动新版本并检查健康状态；会话状态已保留，请稍候…", "Starting the new version and checking its health. Your session is preserved; please wait…");
				case "healthy": return t("新版本已通过健康检查，更新完成，会话已恢复。", "The new version passed its health check. Update complete and session restored.");
				case "recovering": return t("新版本未通过健康检查，正在回滚到上一稳定版本并恢复会话…", "The new version failed its health check. Rolling back to the previous stable version and restoring your session…");
				case "recovered": return t("新版本未通过健康检查，已自动回滚到上一稳定版本，会话已保留。", "The new version failed its health check. It was rolled back automatically to the previous stable version and your session was preserved.");
				default: return progress?.label || progress?.stage || "";
			}
		}
		/**
		* Linux has no in-app installer, and Setup would install a second copy instead of replacing a portable one, so both
		* download an update from its release page, which carries every package format.
		*/
		function manualUpdate(state, platform) {
			return platform === "linux" || state.portable === true;
		}
		/** How to install that update by hand: the matching Linux package, or a new portable ZIP in place of this folder. */
		function manualUpdateHint(language, portable = false) {
			const zh = language.toLowerCase().startsWith("zh");
			if (portable) return zh ? "便携版需要手动更新：在发布页下载新的便携版 ZIP，退出应用后解压到新文件夹，用它替换当前文件夹。" : "Portable copies update manually: download the new portable ZIP from the release page, quit the app, and extract it to a new folder that replaces this one.";
			return zh ? "Linux 版需要手动更新：在发布页下载与当前安装方式相同的安装包（deb、AppImage 或 tar.gz）。" : "Linux builds update manually: download the package that matches your installation (deb, AppImage or tar.gz) from the release page.";
		}
		var RELEASES_URL = "https://github.com/anywhere-labs/dsh-desktop/releases";
		function releaseNotesUrl(version) {
			return version ? `${RELEASES_URL}/tag/v${encodeURIComponent(version)}` : RELEASES_URL;
		}
		//#endregion
		//#region src/client/updates.tsx
		function NextUpdateSettings({ state, language, browserOnly = false, displayless = false, run }) {
			const [uacBusy, setUacBusy] = (0, react.useState)(false);
			const [uacError, setUacError] = (0, react.useState)("");
			const update = state.updates;
			if (!update) return null;
			const t = (zh, en) => language.startsWith("zh") ? zh : en;
			const manual = manualUpdate(update, state.platform);
			const action = updateAction(update);
			const uac = state.updateUac;
			const uacOperation = uac?.operation === "registering" || uacBusy;
			const updateDetailLabel = update.phase === "error" ? updateErrorDetailLabel(update, language) : void 0;
			const currentModeLabel = uac?.promptForUac === true ? t("当前更新模式：开启 · 普通 UAC 流程（更新时可能弹出 Windows UAC）。", "Current update mode: On · ordinary UAC (Windows may prompt during an update).") : uac?.silentReady ? t("当前更新模式：关闭 · 受信任静默更新（不弹 UAC，仅限 DSH 自更新）。", "Current update mode: Off · trusted silent update (no UAC prompt; DSH self-update only).") : t("当前更新模式：关闭 · 已阻止（受限更新代理不可用；不会回退到普通 UAC）。", "Current update mode: Off · blocked (the restricted update agent is unavailable; it will not fall back to ordinary UAC).");
			const changeUac = async (promptForUac) => {
				setUacBusy(true);
				setUacError("");
				try {
					await run({
						type: "set-update-uac-mode",
						promptForUac
					});
				} catch (error) {
					const code = error?.code || "";
					setUacError(code === "uac_registration_cancelled" ? t("已取消 Windows UAC 确认，仍保持“开启（普通 UAC）”。", "Windows UAC confirmation was cancelled. “On — ordinary UAC” remains selected.") : String(error?.message || error));
				} finally {
					setUacBusy(false);
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
				"data-next-updates": true,
				heading: t("应用更新", "App updates"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: "dshDesktopSettingsHint",
						children: [
							"DSH NEXT · ",
							state.version,
							displayless && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [" ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsBadge",
								children: t("无头模式", "Headless")
							})] })
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: update.phase === "error" ? "alert" : "status",
						children: updateLabel(update, language)
					}),
					updateDetailLabel && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						"data-next-update-error-detail": true,
						children: updateDetailLabel
					}),
					!browserOnly && uac && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						"data-next-update-current-mode": true,
						className: "dshDesktopSettingsHint",
						role: "status",
						children: currentModeLabel
					}),
					!browserOnly && uac && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						"data-next-update-uac": true,
						style: { display: "grid", gap: "8px", marginTop: "10px" },
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							style: { fontWeight: 600 },
							children: t("更新时弹出 UAC 提示", "Show UAC prompt when updating")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							role: "radiogroup",
							"aria-label": t("更新时弹出 UAC 提示", "Show UAC prompt when updating"),
							className: "dshDesktopSettingsDialogActions",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									variant: "outline",
									size: "sm",
									role: "radio",
									"aria-checked": uac.promptForUac === true,
									"aria-pressed": uac.promptForUac === true,
									className: "dshDesktopSettingsButton",
									style: { fontWeight: uac.promptForUac === true ? 700 : 400 },
									disabled: uacBusy || state.busy || uacOperation || state.platform !== "win32",
									onClick: () => { changeUac(true); },
									children: t("开启 · 普通 UAC", "On · ordinary UAC")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									variant: "outline",
									size: "sm",
									role: "radio",
									"aria-checked": uac.promptForUac === false,
									"aria-pressed": uac.promptForUac === false,
									className: "dshDesktopSettingsButton",
									style: { fontWeight: uac.promptForUac === false ? 700 : 400 },
									disabled: uacBusy || state.busy || uacOperation || state.platform !== "win32",
									onClick: () => { changeUac(false); },
									children: t("关闭 · 受信任静默更新", "Off · trusted silent update")
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							"data-next-update-uac-status": true,
							role: "status",
							children: uac.promptForUac === true ? t("当前模式：开启 · 普通 UAC 流程。更新时正常请求 Windows 用户账户控制确认。", "Current mode: On · ordinary UAC. Updates request the normal Windows User Account Control confirmation.") : uac.silentReady ? t("当前模式：关闭 · 受信任静默更新通道。仅 DSH 自身受信任更新可静默执行。", "Current mode: Off · trusted silent update. Only trusted DSH self-updates may run silently.") : t("当前模式：关闭 · 受信任静默更新已阻止。受限更新代理不可用，不会回退到普通 UAC；当前版本保持不变。", "Current mode: Off · trusted silent update blocked. The restricted update agent is unavailable and DSH will not fall back to ordinary UAC; your current version is unchanged.")
						}), uacOperation && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "status",
							children: updateProgressLabel(uac?.progress || { stage: "registering" }, language)
						}), uac?.progress && !uacOperation && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "status",
							"data-next-update-progress": true,
							children: updateProgressLabel(uac.progress, language)
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsHint",
							children: t("仅控制 DSH 自更新；不关闭系统 UAC；外部程序写入仍受系统检查。", "Controls DSH self-updates only. System UAC stays enabled; writes by other programs remain subject to Windows checks.")
						}), uac.promptForUac === false && uac.silentReady && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsHint",
							children: t("受信任代理只接受 DSH 的已签名更新清单、更新包签名和 SHA256；拒绝任意命令、任意路径、外部程序复用及伪造更新包。", "The restricted agent accepts only DSH's signed update manifest, package signature and SHA256; arbitrary commands, paths, reuse by other programs and forged packages are rejected.")
						}), (uacError || uac?.lastError) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "alert",
							children: uacError || updateErrorDetailLabel({ detail: uac.lastError.code }, language) || uac.lastError.message
						})]
					}),
					!browserOnly && update.phase === "ready" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsHint",
						children: t("安装时会重启应用并中断正在运行的任务，Profile 和会话会保留。", "Installation restarts the app and interrupts running tasks. Profiles and sessions are retained.")
					}),
					!browserOnly && update.phase === "downloading" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
						style: { width: "100%" },
						"aria-label": t("更新下载进度", "Update download progress"),
						max: update.total ?? 1,
						value: update.total ? update.received ?? 0 : void 0
					}),
					browserOnly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsHint",
						children: manual ? manualUpdateHint(language, update.portable) : t("在浏览器中仅支持检查更新与查看发布页，请前往发布页下载更新或在桌面端内安装。", "Browser sessions can check for updates and open the release page. Download updates from the release page or install from the Desktop app.")
					}) : manual ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsHint",
						children: manualUpdateHint(language, update.portable)
					}) : !update.installable && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsHint",
						children: t("应用内安装更新需要使用 macOS 或 Windows 安装版。", "Install a packaged macOS or Windows build to use in-app updates.")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsDialogActions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
							className: "dshDesktopSettingsButton",
							href: releaseNotesUrl(update.version ?? state.version),
							target: "_blank",
							rel: "noopener noreferrer",
							children: t("更新公告", "Release notes")
						}), browserOnly ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [update.phase === "available" && update.version && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
							className: "dshDesktopSettingsButton",
							href: releaseNotesUrl(update.version),
							target: "_blank",
							rel: "noopener noreferrer",
							children: t("前往下载", "Open download page")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							size: "sm",
							className: "dshDesktopSettingsButton",
							disabled: state.busy || update.phase === "checking",
							onClick: () => {
								run({ type: "check-updates" });
							},
							children: t("检查更新", "Check for updates")
						})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							size: "sm",
							className: "dshDesktopSettingsButton",
							disabled: state.busy || !action || action !== "check-updates" && !update.installable && !manual,
							onClick: () => {
								if (action) run({ type: action });
							},
							children: action === "install-update" ? t("安装并重启", "Install and restart") : action === "download-update" ? manual ? t("前往下载", "Open download page") : t("下载更新", "Download update") : t("检查更新", "Check for updates")
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/client/settings.tsx
		/** Mount the existing Desktop page and controls against Next's native adapter. */
		function desktopTranslate(language) {
			const copy = language.startsWith("zh") ? zh : en;
			return (key) => {
				if (key === "title") return language.startsWith("zh") ? "DSH NEXT 设置" : "DSH NEXT settings";
				if (key === "presentationTitle") return language.startsWith("zh") ? "窗口外观" : "Window appearance";
				if (key === "windowMaterialBody") return language.startsWith("zh") ? "设置窗口背景效果，更改后立即生效。" : "Set the window background effect. Changes apply immediately.";
				if (key === "sidebarFooterCompat") return language.startsWith("zh") ? "侧边栏底部图标横向排列" : "Arrange sidebar footer icons in a row";
				if (key === "sidebarFooterCompatBody") return language.startsWith("zh") ? "展开侧边栏时将底部的紧凑图标按钮并排显示在同一行；关闭后恢复逐行纵向排列，更改后立即生效。" : "Place compact icon actions on a single row while the sidebar is expanded. Turn off to stack every item vertically. Changes apply immediately.";
				if (key === "sidebarFooterBalanced") return language.startsWith("zh") ? "多行图标均衡排列" : "Balance multi-row icon layout";
				if (key === "sidebarFooterBalancedBody") return language.startsWith("zh") ? "图标超出单行时自动均分每行数量并按列居中对齐；关闭后按顺序排满换行。" : "Distribute icons evenly across rows and align columns when wrapping. Turn off to wrap greedily in order.";
				if (key === "topbarRestart") return language.startsWith("zh") ? "在顶部栏显示重载与重启按钮" : "Show reload and restart button in top bar";
				if (key === "topbarRestartBody") return language.startsWith("zh") ? "在窗口顶部栏显示快捷按钮，提供热重载、重启与恢复模式入口，更改后立即生效。" : "Show a quick button in the top bar for hot reload, restart, and recovery mode. Changes apply immediately.";
				if (key === "reloadRenderer") return language.startsWith("zh") ? "热重载" : "Hot reload";
				if (key === "reloadRendererError") return language.startsWith("zh") ? "热重载失败。请重试。" : "Hot reload failed. Please try again.";
				if (key === "deleteProfileWarning") return language.startsWith("zh") ? "此 Profile 将移入恢复备份目录。共享的会话和设置会保留。" : "Move this Profile to recovery backups. Shared sessions and settings are retained.";
				if (key === "switchProfileTitle") return language.startsWith("zh") ? "切换到 Profile「{name}」并重启服务？" : "Switch to Profile “{name}” and restart?";
				if (key === "switchProfileBody") return language.startsWith("zh") ? "切换 Profile 会重启插件服务，当前浏览器连接将短暂断开，进行中的任务会中断。" : "Switching Profiles restarts the plugin service. Your browser connection will briefly disconnect and running tasks will be interrupted.";
				if (key === "switchProfileCancel") return language.startsWith("zh") ? "取消" : "Cancel";
				if (key === "switchProfileConfirm") return language.startsWith("zh") ? "切换并重启" : "Switch and restart";
				if (key === "presentationIntro") return language.startsWith("zh") ? "设置当前平台支持的窗口外观。" : "Choose the window appearance supported on this platform.";
				if (key === "browserCompatibilityNotice") return language.startsWith("zh") ? "开关即时生效；关闭访问会断开已有的浏览器连接。" : "Changes take effect immediately. Disabling access disconnects existing browser connections.";
				if (key === "tabs") return language.startsWith("zh") ? "桌面设置分类" : "Desktop settings categories";
				if (key === "tabGeneral") return language.startsWith("zh") ? "通用" : "General";
				if (key === "tabProfiles") return language.startsWith("zh") ? "Profile 与数据" : "Profiles & data";
				if (key === "tabAccess") return language.startsWith("zh") ? "浏览器与局域网" : "Browser access";
				if (key === "tabDiagnostics") return language.startsWith("zh") ? "诊断与恢复" : "Diagnostics";
				return Object.hasOwn(copy, key) ? copy[key] : key;
			};
		}
		function NextDesktopSettings({ adapter, language, onOpenPlugins }) {
			const state = useDesktopState(adapter);
			const t = desktopTranslate(language);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				"data-next-desktop-settings": "",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsSection, {
					t,
					api: adapter.api,
					version: state?.version ?? "",
					platform: state?.platform === "darwin" || state?.platform === "win32" ? state.platform : "linux",
					initialMode: "compatibility",
					setMode: async () => {
						throw new Error("Window modes are not supported in Next");
					},
					desktopSettings: adapter.desktopSettings,
					notificationSettings: adapter.notificationSettings,
					capabilities: {
						logging: false,
						windowModes: false,
						pluginSelectors: false,
						updates: false,
						materialRequiresRestart: false,
						nativeLanConfirmation: true,
						jobNotifications: false
					},
					browserActions: state && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextBrowserActions, {
						adapter,
						state,
						language
					}),
					presentationRows: state && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextAppIconSetting, {
						state,
						language,
						run: (command) => adapter.command(command)
					}),
					tabSections: {
						general: state && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextGeneralOptions, {
							adapter,
							state,
							language
						}),
						profiles: state && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextDataOptions, {
							adapter,
							state,
							language
						}),
						access: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextPluginSettingsNotice, {
							language,
							onOpenPlugins
						}),
						diagnostics: state && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextDiagnosticsOptions, {
							adapter,
							state,
							language
						})
					}
				})
			});
		}
		function NextPluginSettingsNotice({ language, onOpenPlugins }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshDesktopSettingsNotice dshNextPluginSettingsNotice",
				"data-next-plugin-settings-notice": true,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: language.startsWith("zh") ? "插件市场和远程控制设置已移至插件页面。" : "Plugin market and remote control settings have moved to the Plugins page." }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
					variant: "outline",
					size: "sm",
					className: "dshDesktopSettingsButton",
					onClick: onOpenPlugins,
					children: language.startsWith("zh") ? "前往插件页面" : "Go to Plugins"
				})]
			});
		}
		function NextDesktopActions({ adapter, language }) {
			const state = useDesktopState(adapter);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopNativeActions, {
				api: adapter.api,
				t: desktopTranslate(language),
				placement: "settings",
				terminalAvailable: state?.platform === "darwin" || state?.platform === "win32"
			});
		}
		function NextBrowserActions({ adapter, state, language }) {
			const [busy, setBusy] = (0, react.useState)(false);
			const [failure, setFailure] = (0, react.useState)("");
			const run = async () => {
				setBusy(true);
				setFailure("");
				try {
					await adapter.command({ type: "export-ca" });
				} catch (error) {
					setFailure(error instanceof Error ? error.message : String(error));
				} finally {
					setBusy(false);
				}
			};
			if (!state.browserUrl || state.lan?.state !== "ready") return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [failure && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "dshDesktopSettingsError",
				children: failure
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "dshDesktopSettingsDialogActions",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
					disabled: busy || state.busy,
					onClick: () => {
						run();
					},
					children: language.startsWith("zh") ? "导出 CA 证书" : "Export CA certificate"
				})
			})] });
		}
		var DATA_DIRECTORY_FORM_ID = "dsh-next-data-directory-form";
		/**
		* The data directory in use and how it was chosen: a choice made in the app wins over
		* `DSH_DESKTOP_NEXT_HOME`, which wins over `~/.dsh`. Changing or backing up never moves data.
		*/
		function NextDataDirectory({ state, language, unavailable = false, readOnly = false, run, onApply, onBrowse, footerActions }) {
			const t = (cn, en) => language.startsWith("zh") ? cn : en;
			const [editing, setEditing] = (0, react.useState)(false);
			const [draft, setDraft] = (0, react.useState)(state.home);
			const source = state.dataDirectory?.source;
			const environmentHome = state.dataDirectory?.environmentHome ?? null;
			const label = source === "desktop" ? t("应用内选择", "Chosen in app") : source === "environment" ? "DSH_DESKTOP_NEXT_HOME" : source === "default" ? t("默认", "Default") : void 0;
			const overridden = source === "desktop" && environmentHome !== null;
			const openEditor = () => {
				setDraft(state.home);
				setEditing(true);
			};
			const submit = async (event) => {
				event.preventDefault();
				if (!onApply || unavailable) return;
				const target = draft.trim();
				if (target.length === 0) return;
				if (await onApply(target)) setEditing(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshDesktopSettingsUpdateRow",
					"data-next-data-directory": "",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dshDesktopSettingsToggleCopy",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "dshDesktopSettingsToggleLabel",
								children: [t("数据目录", "Data directory"), label && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshDesktopSettingsBadge",
									title: t("优先级：应用内选择 > DSH_DESKTOP_NEXT_HOME > 默认目录", "Precedence: chosen in app > DSH_DESKTOP_NEXT_HOME > default"),
									children: label
								})]
							}),
							editing && !readOnly ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
								id: DATA_DIRECTORY_FORM_ID,
								className: "dshDesktopSettingsDataEditorRow",
								"data-next-data-directory-editor": "",
								onSubmit: (event) => {
									submit(event);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									id: "dsh-next-data-directory-input",
									type: "text",
									"aria-label": t("数据目录", "Data directory"),
									className: "dshDesktopSettingsInput",
									"data-next-data-directory-input": "",
									value: draft,
									maxLength: 32768,
									autoComplete: "off",
									spellCheck: false,
									autoFocus: true,
									disabled: unavailable,
									placeholder: t("输入完整路径（支持 ~），或点击浏览选择", "Enter a full path (supports ~), or browse"),
									onChange: (event) => {
										setDraft(event.currentTarget.value);
									},
									onKeyDown: (event) => {
										if (event.key === "Escape") {
											event.preventDefault();
											setEditing(false);
										}
									}
								}), onBrowse && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
									"data-next-data-directory-browse": "",
									disabled: unavailable,
									onClick: () => {
										onBrowse().then((picked) => {
											if (typeof picked === "string") setDraft(picked);
										});
									},
									children: t("浏览…", "Browse…")
								})]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: "dshDesktopSettingsDataPath",
								children: state.home
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "dshDesktopSettingsToggleDescription",
								children: [overridden && t("应用内选择优先于 DSH_DESKTOP_NEXT_HOME。", "The directory chosen in the app takes precedence over DSH_DESKTOP_NEXT_HOME. "), readOnly ? t("在浏览器中仅支持查看路径。如需切换、备份或重置数据目录，请通过启动环境（DSH_DESKTOP_NEXT_HOME）或桌面客户端操作。", "Directory paths are read-only in the browser. To change, back up, or reset the data directory, configure DSH_DESKTOP_NEXT_HOME or use the Desktop app.") : t("如需重置当前数据目录，请先备份，再到恢复助手中操作。", "To reset this data directory, back it up first, then use the recovery assistant.")]
							})
						]
					}), !readOnly && !editing && (run || onApply) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dshDesktopSettingsRowActions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
							disabled: unavailable,
							onClick: () => {
								if (onApply) openEditor();
								else run?.({ type: "change-data-directory" });
							},
							children: t("切换", "Change")
						}), run && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
							disabled: unavailable,
							onClick: () => run({ type: "backup-data-directory" }),
							children: t("备份", "Back up")
						})]
					})]
				}),
				(footerActions !== void 0 || editing && !readOnly) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshDesktopSettingsToolActions dshDesktopSettingsDataFooter",
					children: [footerActions, editing && !readOnly && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dshDesktopSettingsToolActionsEnd",
						"data-next-data-directory-actions": "",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
							disabled: unavailable,
							onClick: () => {
								setEditing(false);
							},
							children: t("取消", "Cancel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "submit",
							form: DATA_DIRECTORY_FORM_ID,
							className: "dshDesktopSettingsButton",
							"data-next-data-directory-apply": "",
							disabled: unavailable || draft.trim().length === 0,
							children: t("应用并重启", "Apply and restart")
						})]
					})]
				}),
				readOnly && state.recovery?.profileDirectory && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshDesktopSettingsUpdateRow",
					"data-next-profile-directory": "",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dshDesktopSettingsToggleCopy",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshDesktopSettingsToggleLabel",
							children: t("当前 Profile 目录", "Active Profile directory")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
							className: "dshDesktopSettingsDataPath",
							children: state.recovery.profileDirectory
						})]
					})
				})
			] });
		}
		/** One choice for what the Desktop log records; each level's description says what it adds. */
		function NextDiagnosticLevel({ state, language, save }) {
			const t = (cn, en) => language.startsWith("zh") ? cn : en;
			const developer = state.preferences.developerLogging;
			const title = t("诊断级别", "Diagnostic level");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshDesktopSettingsUpdateRow",
				"data-next-diagnostic-level": "",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dshDesktopSettingsToggleCopy",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshDesktopSettingsToggleLabel",
						children: title
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: "dshDesktopSettingsToggleDescription",
						children: [
							developer ? t("在标准级别之外，另记录插件加载与服务注册、事件分发计数、接口请求、模型首包耗时与重试、工具执行的每个环节、子代理与工作流、子进程、渲染长帧和客户端的全部日志，用于排查性能和插件问题。会多占用一些 CPU 和磁盘，排查完请切回标准。会话事件带序号，可与 Session Log 对照。", "Beyond the standard level, also records plugin loading and service registration, event dispatch counts, API requests, time to the model's first chunk and its retries, each step of tool execution, subagents and workflows, child processes, long renderer frames and every client log, for investigating performance and plugin problems. Uses some extra CPU and disk; switch back to Standard when you are done. Session events carry sequence numbers to match them with the Session Log.") : t("记录启动耗时、各类故障、插件和 MCP 服务的错误、插件命令失败时的输出、插件服务卡顿和窗口无响应。开销很小，适合日常使用。", "Records startup timing, failures, plugin and MCP server errors, the output of failed plugin commands, plugin service stalls and unresponsive windows. Costs very little and suits everyday use."),
							" ",
							t("两种级别都不记录聊天正文、提示词或工具的输入输出。日志保留七天，最多占用 200 MiB。", "Neither level records chat content, prompts or tool inputs and outputs. Logs are kept for seven days, up to 200 MiB.")
						]
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsSelect, {
					ariaLabel: title,
					value: developer ? "developer" : "standard",
					disabled: state.safeMode,
					options: [{
						value: "standard",
						label: t("标准", "Standard")
					}, {
						value: "developer",
						label: t("开发者", "Developer")
					}],
					onChange: (choice) => {
						save(choice === "developer");
					}
				})]
			});
		}
		/**
		* How long the Host may take to start before recovery opens (#1569). A limit saved outside the presets,
		* such as one edited by hand, stays listed. Safe Mode applies its own fixed limit.
		*/
		function NextStartupLimit({ state, language, displayless = false, save }) {
			const zh = language.startsWith("zh");
			const t = (cn, en) => zh ? cn : en;
			const value = state.preferences.hostStartupTimeout ?? 120;
			const choices = typeof value === "number" && !HOST_STARTUP_TIMEOUT_PRESETS.includes(value) ? [
				...HOST_STARTUP_TIMEOUT_PRESETS.filter((preset) => preset !== "none" && preset < value),
				value,
				...HOST_STARTUP_TIMEOUT_PRESETS.filter((preset) => preset === "none" || preset > value)
			] : HOST_STARTUP_TIMEOUT_PRESETS;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshDesktopSettingsUpdateRow",
				"data-next-startup-limit": "",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dshDesktopSettingsToggleCopy",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshDesktopSettingsToggleLabel",
						children: hostStartupLimitTitle(zh)
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsToggleDescription",
						children: state.safeMode ? t("安全模式固定使用 60 秒。", "Safe Mode always allows 60 seconds.") : displayless ? t("插件服务需在此时间内就绪，否则无头启动会超时退出。插件较多或机器较慢时可以延长。下次启动插件服务时生效。", "The plugin service must be ready within this time, or headless startup exits on timeout. Allow longer when many plugins are installed or the host is slow. Applies the next time the plugin service starts.") : t("插件服务需在此时间内就绪，否则打开恢复助手。插件较多或电脑较慢时可以延长。下次启动插件服务时生效。", "The plugin service must be ready within this time, or the recovery assistant opens. Allow longer when many plugins are installed or the computer is slow. Applies the next time the plugin service starts.")
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsSelect, {
					ariaLabel: hostStartupLimitTitle(zh),
					value: String(value),
					disabled: state.safeMode,
					options: choices.map((choice) => ({
						value: String(choice),
						label: hostStartupTimeoutLabel(choice, zh)
					})),
					onChange: (choice) => {
						save(choice === "none" ? "none" : Number(choice));
					}
				})]
			});
		}
		/**
		* The command and preference runner of one tab's Next-only groups. A failure shows above those groups, and a running
		* command disables only that tab's buttons.
		*/
		function useDesktopOptions(adapter, state, language) {
			const t = (cn, en) => language.startsWith("zh") ? cn : en;
			const [busy, setBusy] = (0, react.useState)(false);
			const [failure, setFailure] = (0, react.useState)("");
			const runAsync = async (operation) => {
				setBusy(true);
				setFailure("");
				try {
					return await operation();
				} catch (error) {
					setFailure(error instanceof Error ? error.message : String(error));
					return;
				} finally {
					setBusy(false);
				}
			};
			const run = (operation) => runAsync(operation).then(() => {});
			const command = (value) => {
				run(() => adapter.command(value));
			};
			const savePreference = async (patch) => {
				setFailure("");
				try {
					await adapter.savePreferences(patch);
				} catch (error) {
					setFailure(error instanceof Error ? error.message : String(error));
				}
			};
			const action = (type, cn, en) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
				disabled: busy || state.busy,
				onClick: () => {
					command({ type });
				},
				children: t(cn, en)
			}, type);
			return {
				t,
				busy,
				runAsync,
				command,
				savePreference,
				action,
				failureLine: failure && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "dshDesktopSettingsError",
					children: failure
				})
			};
		}
		/** General: background operation, system permissions, the setup wizard and app updates. */
		function NextGeneralOptions({ adapter, state, language }) {
			const { t, busy, command, savePreference, failureLine } = useDesktopOptions(adapter, state, language);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				failureLine,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsGroup, {
					heading: t("后台运行", "Background operation"),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
						label: t("关闭窗口后保持后台运行", "Keep running after closing the window"),
						description: state.trayAvailable ? t("可从托盘重新打开窗口。", "Reopen the window from the tray.") : t("系统托盘不可用，关闭主窗口将退出应用。", "The tray is unavailable; closing the main window quits the application."),
						checked: state.preferences.closeToTray,
						disabled: state.safeMode,
						onChange: (closeToTray) => {
							savePreference({ closeToTray });
						}
					})
				}),
				adapter.bridge.permissions && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopPermissionsSection, {
					service: adapter.bridge.permissions,
					language
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsGroup, {
					"aria-label": t("设置向导", "Setup wizard"),
					"data-next-setup-wizard": "",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsUpdateRow",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshDesktopSettingsUpdateSummary",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("设置向导", "Setup wizard") })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							size: "sm",
							className: "dshDesktopSettingsButton",
							disabled: busy || state.busy || state.safeMode,
							onClick: () => {
								command({ type: "restart-onboarding" });
							},
							children: t("重新打开", "Reopen")
						})]
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextUpdateSettings, {
					state,
					language,
					run: command
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsGroup, {
					heading: t("用户体验改进计划", "User Experience Improvement Program"),
					"data-next-experience-program": "",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsToggleRow, {
						label: t("加入用户体验改进计划", "Join User Experience Improvement Program"),
						description: state.experienceProgramLocked ? t("当前启动环境已通过 DSH_EXPERIENCE_PROGRAM_DISABLED 强制关闭用户体验改进计划。", "Disabled by DSH_EXPERIENCE_PROGRAM_DISABLED in the current environment.") : t("开启后，将接收云端新功能灰测与体验引导，并仅发送匿名的功能触达与使用统计，帮助我们持续改进 DSH Desktop。不会收集对话内容、代码、本地路径或 API Key。更改后立即生效。", "Receive cloud-managed feature previews and send anonymous feature interaction metrics to help improve DSH Desktop. Conversations, code, local paths, and API keys are never collected. Changes apply immediately."),
						checked: !state.safeMode && !state.experienceProgramLocked && state.preferences.experienceProgram !== false,
						disabled: state.safeMode || state.experienceProgramLocked === true,
						onChange: (experienceProgram) => {
							savePreference({ experienceProgram });
						}
					})
				})
			] });
		}
		/** Profiles & data: the data directory beside the Profile list, and the folders to open. */
		function NextDataOptions({ adapter, state, language }) {
			const { t, busy, runAsync, command, action, failureLine } = useDesktopOptions(adapter, state, language);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [failureLine, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsGroup, {
				"aria-label": t("数据目录", "Data directory"),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextDataDirectory, {
					state,
					language,
					unavailable: busy || state.busy || state.safeMode,
					run: command,
					onApply: async (path) => await runAsync(async () => {
						await adapter.command({
							type: "change-data-directory",
							path
						});
						return true;
					}) === true,
					onBrowse: () => runAsync(() => adapter.pickDataDirectory()),
					footerActions: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [action("open-home", "打开数据目录", "Open data directory"), action("open-profile", "打开 Profile 目录", "Open Profile directory")] })
				})
			})] });
		}
		/** Diagnostics: logging and developer tools, then the Host startup limit and the recovery assistant. */
		function NextDiagnosticsOptions({ adapter, state, language }) {
			const { t, command, savePreference, action, failureLine } = useDesktopOptions(adapter, state, language);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				failureLine,
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
					heading: t("诊断", "Diagnostics"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextDiagnosticLevel, {
						state,
						language,
						save: (developerLogging) => {
							savePreference({
								developerLogging,
								logLevel: developerLogging ? "debug" : "info"
							});
						}
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsToolActions",
						children: [action("open-logs", "打开日志目录", "Open log directory"), action("devtools", "开发者工具", "Developer Tools")]
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
					heading: t("恢复", "Recovery"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextStartupLimit, {
						state,
						language,
						save: (hostStartupTimeout) => {
							savePreference({ hostStartupTimeout });
						}
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsUpdateRow",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshDesktopSettingsChoiceCopy",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsChoiceTitle",
								children: t("恢复助手", "Recovery assistant")
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshDesktopSettingsButton",
							onClick: () => {
								command({
									type: "controls",
									page: "recovery"
								});
							},
							children: t("打开恢复助手", "Open recovery assistant")
						})]
					})]
				})
			] });
		}
		//#endregion
		//#region src/service-settings-contract.ts
		var SERVICE_SETTINGS_BASE_ROUTE = "/api/desktop-next/service-settings";
		var SERVICE_SETTINGS_STATE_ROUTE = `${SERVICE_SETTINGS_BASE_ROUTE}/state`;
		var SERVICE_SETTINGS_COMMAND_ROUTE = `${SERVICE_SETTINGS_BASE_ROUTE}/command`;
		var SERVICE_SETTINGS_DIAGNOSTICS_ROUTE = `${SERVICE_SETTINGS_BASE_ROUTE}/diagnostics`;
		var SERVICE_SETTINGS_CA_ROUTE = `${SERVICE_SETTINGS_BASE_ROUTE}/ca`;
		/** Resolve a Host logical API path against the document base so subpath reverse proxies (e.g. `/dsh-beta/`) work. */
		function resolveServiceSettingsUrl(route, baseURI) {
			const base = baseURI ?? (typeof document === "undefined" ? void 0 : document.baseURI);
			if (typeof base === "string" && /^(?:https?|dsh-app):/iu.test(base)) return new URL(route.replace(/^\/+/u, ""), base).href;
			return route;
		}
		//#endregion
		//#region src/client/service-settings-client.ts
		function parseContentDispositionFilename(header) {
			if (!header) return "dsh-diagnostics.json";
			const match = /filename\*=UTF-8''([^;]+)|filename="([^"]+)"|filename=([^;\s]+)/iu.exec(header);
			if (!match) return "dsh-diagnostics.json";
			const raw = match[1] ?? match[2] ?? match[3] ?? "";
			if (!raw) return "dsh-diagnostics.json";
			try {
				return match[1] ? decodeURIComponent(raw) : raw;
			} catch {
				return raw;
			}
		}
		async function readErrorMessage(response) {
			try {
				const body = await response.json();
				if (typeof body?.error === "string" && body.error.trim().length > 0) return body.error;
			} catch {}
			return `Service settings request failed (${String(response.status)})`;
		}
		/** Same-origin authenticated HTTP client for the Host's Service settings routes. */
		var ServiceSettingsClient = class {
			fetchImpl;
			baseURI;
			constructor(fetchImpl = globalThis.fetch.bind(globalThis), baseURI) {
				this.fetchImpl = fetchImpl;
				this.baseURI = baseURI;
			}
			url(route) {
				return resolveServiceSettingsUrl(route, this.baseURI);
			}
			async fetchState() {
				const response = await this.fetchImpl(this.url(SERVICE_SETTINGS_STATE_ROUTE), {
					method: "GET",
					credentials: "same-origin",
					cache: "no-store",
					headers: { Accept: "application/json" }
				});
				if (response.status === 404 || response.status === 405 || response.status === 501) return { available: false };
				if (!response.ok) throw new Error(await readErrorMessage(response));
				const body = await response.json();
				if (!body || body.available !== true) return { available: false };
				return body;
			}
			async runCommand(command) {
				const response = await this.fetchImpl(this.url(SERVICE_SETTINGS_COMMAND_ROUTE), {
					method: "POST",
					credentials: "same-origin",
					headers: {
						Accept: "application/json",
						"Content-Type": "application/json"
					},
					body: JSON.stringify(command)
				});
				if (!response.ok) throw new Error(await readErrorMessage(response));
				return {
					ok: true,
					...(await response.json())?.restartRequired ? { restartRequired: true } : {}
				};
			}
			async downloadDiagnostics() {
				const response = await this.fetchImpl(this.url(SERVICE_SETTINGS_DIAGNOSTICS_ROUTE), {
					method: "POST",
					credentials: "same-origin",
					headers: { Accept: "application/json" }
				});
				if (!response.ok) throw new Error(await readErrorMessage(response));
				const filename = parseContentDispositionFilename(response.headers.get("content-disposition"));
				return {
					blob: await response.blob(),
					filename
				};
			}
			caDownloadUrl() {
				return this.url(SERVICE_SETTINGS_CA_ROUTE);
			}
		};
		/** Copy text in a browser, falling back to `execCommand('copy')` on plain-HTTP origins where `navigator.clipboard` is absent. */
		async function copyTextToClipboard(text) {
			if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") try {
				await navigator.clipboard.writeText(text);
				return;
			} catch {}
			if (typeof document === "undefined" || !document.body) throw new Error("Clipboard is unavailable");
			const textarea = document.createElement("textarea");
			textarea.value = text;
			textarea.readOnly = true;
			textarea.setAttribute("aria-hidden", "true");
			textarea.style.position = "fixed";
			textarea.style.top = "-9999px";
			textarea.style.left = "-9999px";
			textarea.style.opacity = "0";
			document.body.appendChild(textarea);
			try {
				textarea.focus();
				textarea.select();
				textarea.setSelectionRange(0, text.length);
				if (!document.execCommand("copy")) throw new Error("Clipboard copy failed");
			} finally {
				textarea.remove();
			}
		}
		/** Trigger a browser file download from an in-memory Blob. */
		function triggerBrowserDownload(blob, filename) {
			if (typeof document === "undefined" || !document.body || typeof URL.createObjectURL !== "function") return;
			const objectUrl = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = objectUrl;
			link.download = filename;
			link.style.display = "none";
			document.body.appendChild(link);
			try {
				link.click();
			} finally {
				link.remove();
				setTimeout(() => {
					URL.revokeObjectURL(objectUrl);
				}, 1e3);
			}
		}
		var DEFAULT_NOTIFICATIONS = {
			enabled: false,
			notifyOnTurnCompletion: false,
			notifyOnTurnFailure: false,
			notifyOnJobCompletion: false,
			notifyOnJobFailure: false,
			notifyOnScheduleCompletion: false,
			notifyOnScheduleFailure: false
		};
		/**
		* Adapts the browser-safe HTTP `ServiceSettingsClient` to the shared `DesktopSettingsSection`
		* and `useDesktopState` interfaces while enforcing the narrow browser preference allowlist.
		*/
		var ServiceSettingsAdapter = class {
			client;
			current;
			listeners = /* @__PURE__ */ new Set();
			tail = Promise.resolve();
			reading;
			shellSnapshot = this.formSnapshot();
			notificationSnapshot = this.formSnapshot(DEFAULT_NOTIFICATIONS, false);
			constructor(client, initialSnapshot) {
				this.client = client;
				if (initialSnapshot) this.applySnapshot(initialSnapshot);
			}
			getSnapshot = () => this.current?.state;
			getServiceSnapshot = () => this.current;
			getViewSnapshot = () => this.current ? projectSettings(this.current.state, this.current.browserLinks) : void 0;
			subscribe = (listener) => {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			};
			desktopSettings = {
				getSnapshot: () => this.shellSnapshot,
				subscribe: this.subscribe,
				set: (field, value) => this.setShellField(field, value)
			};
			notificationSettings = {
				getSnapshot: () => this.notificationSnapshot,
				subscribe: this.subscribe,
				set: () => Promise.reject(/* @__PURE__ */ new Error("Desktop notifications are unavailable in the browser"))
			};
			formSnapshot(value, writable = false) {
				return {
					status: value ? "ready" : "loading",
					value,
					base: void 0,
					user: void 0,
					revision: void 0,
					writable
				};
			}
			applySnapshot(snapshot) {
				if (JSON.stringify(snapshot) === JSON.stringify(this.current)) return;
				const previous = this.current;
				this.current = snapshot;
				const state = snapshot.state;
				const p = state.preferences;
				const shellWritable = !state.safeMode && !state.busy;
				const nextShell = {
					mode: "compatibility",
					macosMaterial: p.macosMaterial,
					windowsMaterial: p.windowsMaterial,
					linuxMaterial: p.linuxMaterial,
					port: p.port,
					openBrowser: true,
					networkExposure: p.networkExposure,
					developerLogging: p.developerLogging,
					logLevel: p.logLevel,
					sidebarFooterCompat: p.sidebarFooterCompat ?? true,
					sidebarFooterBalanced: p.sidebarFooterBalanced ?? true
				};
				if (!previous || this.shellSnapshot.writable !== shellWritable || JSON.stringify(this.shellSnapshot.value) !== JSON.stringify(nextShell)) this.shellSnapshot = this.formSnapshot(nextShell, shellWritable);
				for (const listener of this.listeners) listener();
			}
			refreshSnapshot = () => this.reading ??= this.client.fetchState().then((result) => {
				if (!result.available) throw new Error("Service settings are unavailable");
				this.applySnapshot(result);
				return result;
			}).finally(() => {
				this.reading = void 0;
			});
			refresh = () => this.refreshSnapshot().then((snapshot) => snapshot.state);
			enqueue(operation) {
				const next = this.tail.then(operation);
				this.tail = next.catch(() => {});
				return next;
			}
			async settle() {
				await this.reading?.catch(() => {});
				return this.refreshSnapshot();
			}
			command = (command, settleAfter = command.type !== "switch" && command.type !== "restart" && command.type !== "restart-app") => this.enqueue(async () => {
				try {
					return await this.client.runCommand(command);
				} finally {
					if (settleAfter) await this.settle().catch(() => {});
				}
			});
			savePreferences = (patch) => this.command({
				type: "preferences",
				preferences: patch
			}, true).then(() => {});
			downloadDiagnostics = () => this.client.downloadDiagnostics();
			caDownloadUrl = () => this.client.caDownloadUrl();
			setShellField(field, value) {
				if (field === "networkExposure" && (value === "loopback" || value === "lan")) return this.savePreferences({ networkExposure: value }).then(() => true);
				if (field === "developerLogging" && typeof value === "boolean") return this.savePreferences({
					developerLogging: value,
					logLevel: value ? "debug" : "info"
				}).then(() => true);
				if (field === "logLevel" && (value === "debug" || value === "info" || value === "warn" || value === "error")) return this.savePreferences({ logLevel: value }).then(() => true);
				return Promise.reject(/* @__PURE__ */ new Error("Unsupported browser service preference"));
			}
			async readSettings() {
				const snapshot = await this.refreshSnapshot();
				return projectSettings(snapshot.state, snapshot.browserLinks);
			}
			api = {
				read: () => this.readSettings(),
				createProfile: async (name) => {
					await this.command({
						type: "create",
						name
					}, true);
					return this.readSettings();
				},
				deleteProfile: async (name) => {
					await this.command({
						type: "delete",
						name
					}, true);
					return this.readSettings();
				},
				selectProfile: async (name) => {
					return {
						accepted: true,
						restartRequired: (await this.command({
							type: "switch",
							name
						}, false)).restartRequired ?? true
					};
				},
				selectMarket: async () => {
					throw new Error("Manage markets in the Plugins page");
				},
				copyBrowser: (url) => copyTextToClipboard(url),
				openTerminal: async () => {
					throw new Error("Terminal is unavailable in the browser");
				},
				restart: async () => {
					await this.command({ type: "restart-app" }, false);
				},
				restartToRecovery: async () => {
					throw new Error("Recovery window is unavailable in the browser");
				},
				reloadRenderer: async () => {
					if (typeof window !== "undefined") window.location.reload();
				},
				toggleDeveloperTools: async () => {
					throw new Error("Developer Tools are unavailable in the browser");
				},
				checkForUpdates: async () => {
					await this.command({ type: "check-updates" }, true);
				},
				exportDiagnostics: async () => {
					const { blob, filename } = await this.downloadDiagnostics();
					triggerBrowserDownload(blob, filename);
				}
			};
		};
		//#endregion
		//#region src/client/service-settings.tsx
		/** Browser-side Service settings section reusing DesktopSettingsSection and its shared controls. */
		function serviceTranslate(language, displayless) {
			const base = desktopTranslate(language);
			const zh = language.startsWith("zh");
			return (key) => {
				if (key === "title") return zh ? "服务设置" : "Service settings";
				if (key === "intro") {
					if (displayless) return zh ? "当前实例运行在无头服务模式。在此管理 Profile、网络访问、服务重启、诊断日志与更新状态。" : "This instance is running in headless service mode. Manage Profiles, network access, service restarts, diagnostics, and updates here.";
					return zh ? "当前正在浏览器中管理此 DSH NEXT 实例。窗口外观、托盘和系统权限等桌面功能请在桌面客户端中调整。" : "You are managing this DSH NEXT instance from a browser. Window appearance, tray, and OS permissions are available in the Desktop app.";
				}
				if (key === "tabs") return zh ? "服务设置分类" : "Service settings categories";
				if (key === "tabDiagnostics") return zh ? "诊断与服务" : "Diagnostics & service";
				if (key === "restarting") return zh ? "正在重启插件服务，连接恢复后请刷新页面…" : "Restarting the plugin service. Refresh this page once the connection returns…";
				if (key === "restartRequired") return zh ? "已提交重启请求。若页面未自动恢复，请稍后刷新页面。" : "Restart requested. Refresh this page shortly if it does not reconnect automatically.";
				return base(key);
			};
		}
		function NextServiceSettings({ adapter, language, onOpenPlugins }) {
			const state = useDesktopState(adapter);
			const snapshot = adapter.getServiceSnapshot();
			const displayless = snapshot?.displayless === true;
			const canExportCa = snapshot?.canExportCa === true;
			const zh = language.startsWith("zh");
			const t = serviceTranslate(language, displayless);
			const browserAccessLockedReason = displayless ? zh ? "无头模式下浏览器访问保持开启，无法在浏览器中关闭。" : "Browser access stays enabled in headless mode and cannot be disabled from the browser." : zh ? "为避免断开当前浏览器会话，无法在浏览器中关闭此开关；如需关闭请在桌面客户端中操作。" : "This switch cannot be disabled from the browser to avoid disconnecting your current session. Disable it from the Desktop app.";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				"data-next-service-settings": "",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsSection, {
					t,
					api: adapter.api,
					initialView: adapter.getViewSnapshot(),
					version: state?.version ?? "",
					platform: state?.platform === "darwin" || state?.platform === "win32" ? state.platform : "linux",
					initialMode: "compatibility",
					setMode: async () => {
						throw new Error("Window modes are unavailable in the browser");
					},
					desktopSettings: adapter.desktopSettings,
					notificationSettings: adapter.notificationSettings,
					capabilities: {
						tabs: [
							"profiles",
							"access",
							"diagnostics"
						],
						logging: false,
						windowModes: false,
						pluginSelectors: false,
						updates: false,
						materialRequiresRestart: false,
						nativeLanConfirmation: false,
						browserAccessLocked: true,
						browserAccessLockedReason,
						confirmProfileSwitch: true,
						jobNotifications: false
					},
					browserActions: state && canExportCa && state.lan?.state === "ready" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshDesktopSettingsDialogActions",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
							className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
							href: adapter.caDownloadUrl(),
							download: "dsh-desktop-ca.crt",
							children: zh ? "导出 CA 证书" : "Export CA certificate"
						})
					}),
					tabSections: {
						profiles: state && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopSettingsGroup, {
							heading: zh ? "数据目录" : "Data directory",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextDataDirectory, {
								state,
								language,
								readOnly: true
							})
						}),
						access: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextPluginSettingsNotice, {
							language,
							onOpenPlugins
						}),
						diagnostics: state && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ServiceDiagnosticsOptions, {
							adapter,
							state,
							language,
							displayless
						})
					}
				})
			});
		}
		function ServiceDiagnosticsOptions({ adapter, state, language, displayless }) {
			const t = (cn, en) => language.startsWith("zh") ? cn : en;
			const [busy, setBusy] = (0, react.useState)(false);
			const [failure, setFailure] = (0, react.useState)("");
			const [status, setStatus] = (0, react.useState)("");
			const [confirmRestart, setConfirmRestart] = (0, react.useState)();
			(0, react.useEffect)(() => {
				if (!confirmRestart) return;
				const onKeyDown = (event) => {
					if (event.key === "Escape") {
						event.preventDefault();
						event.stopPropagation();
						setConfirmRestart(void 0);
					}
				};
				document.addEventListener("keydown", onKeyDown);
				return () => {
					document.removeEventListener("keydown", onKeyDown);
				};
			}, [confirmRestart]);
			const run = async (operation) => {
				setBusy(true);
				setFailure("");
				setStatus("");
				try {
					await operation();
				} catch (error) {
					setFailure(error instanceof Error ? error.message : String(error));
				} finally {
					setBusy(false);
				}
			};
			const executeRestart = async (action) => {
				setConfirmRestart(void 0);
				await run(async () => {
					await adapter.command({ type: action }, false);
					setStatus(action === "restart" ? t("正在重启插件服务，连接恢复后请刷新页面。", "Restarting the plugin service. Refresh this page once the connection returns.") : t("正在重启应用，连接恢复后请刷新页面。", "Restarting the application. Refresh this page once the connection returns."));
				});
			};
			const downloadDiagnostics = async () => {
				await run(async () => {
					const { blob, filename } = await adapter.downloadDiagnostics();
					triggerBrowserDownload(blob, filename);
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				failure && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "dshDesktopSettingsError",
					children: failure
				}),
				status && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					role: "status",
					className: "dshDesktopSettingsSuccess",
					children: status
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
					heading: t("服务控制", "Service control"),
					"data-next-service-control": "",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshDesktopSettingsUpdateRow",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dshDesktopSettingsToggleCopy",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshDesktopSettingsToggleLabel",
								children: t("页面与服务重启", "Page and service restart")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dshDesktopSettingsToggleDescription",
								children: t("刷新当前浏览器界面，或重启后台插件服务 / 整个服务进程。重启期间连接会短暂中断。", "Reload the browser UI, or restart the background plugin service or entire service process. Your connection will briefly disconnect during restarts.")
							})]
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsToolActions",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
								disabled: busy,
								onClick: () => {
									if (typeof window !== "undefined") window.location.reload();
								},
								children: t("刷新页面", "Reload page")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
								disabled: busy || state.busy,
								onClick: () => {
									setConfirmRestart("restart");
								},
								children: t("重启插件服务", "Restart plugin service")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
								disabled: busy || state.busy,
								onClick: () => {
									setConfirmRestart("restart-app");
								},
								children: t("重启应用", "Restart application")
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DesktopSettingsGroup, {
					heading: t("诊断", "Diagnostics"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextDiagnosticLevel, {
							state,
							language,
							save: (developerLogging) => {
								run(() => adapter.savePreferences({
									developerLogging,
									logLevel: developerLogging ? "debug" : "info"
								}));
							}
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextStartupLimit, {
							state,
							language,
							displayless,
							save: (hostStartupTimeout) => {
								run(() => adapter.savePreferences({ hostStartupTimeout }));
							}
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshDesktopSettingsUpdateRow",
							"data-next-service-diagnostics-export": "",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "dshDesktopSettingsToggleCopy",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshDesktopSettingsToggleLabel",
									children: t("导出诊断信息", "Export diagnostics")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "dshDesktopSettingsToggleDescription",
									children: t("生成不包含聊天正文或密钥的诊断 JSON 文件并通过浏览器下载。", "Generate a diagnostics JSON file without chat contents or secrets and download it in your browser.")
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
								disabled: busy || state.busy,
								onClick: () => {
									downloadDiagnostics();
								},
								children: t("下载诊断信息", "Download diagnostics")
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(NextUpdateSettings, {
					state,
					language,
					browserOnly: true,
					displayless,
					run: (command) => {
						if (command.type === "check-updates") run(async () => {
							await adapter.command({ type: "check-updates" }, true);
						});
					}
				}),
				confirmRestart && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshDesktopSettingsDialogBackdrop",
					role: "presentation",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopSettingsDialog",
						role: "alertdialog",
						"aria-modal": "true",
						"aria-labelledby": "dsh-service-restart-title",
						"aria-describedby": "dsh-service-restart-body",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								id: "dsh-service-restart-title",
								children: confirmRestart === "restart" ? t("重启插件服务？", "Restart plugin service?") : t("重启整个应用？", "Restart the application?")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								id: "dsh-service-restart-body",
								children: confirmRestart === "restart" ? t("重启插件服务会中断正在运行的会话任务，并短暂断开浏览器连接。", "Restarting the plugin service interrupts active tasks and briefly disconnects your browser.") : t("重启整个应用会停止当前服务进程并重新拉起，进行中的任务将中断，浏览器需在服务恢复后刷新。", "Restarting the application stops and relaunches the service process. Active tasks will be interrupted and your browser will need to refresh once it returns.")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshDesktopSettingsDialogActions",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dshDesktopSettingsButton dshDesktopSettingsButtonSecondary",
									onClick: () => {
										setConfirmRestart(void 0);
									},
									children: t("取消", "Cancel")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dshDesktopSettingsButton dshDesktopSettingsButtonDanger",
									onClick: () => {
										executeRestart(confirmRestart);
									},
									children: confirmRestart === "restart" ? t("重启插件服务", "Restart plugin service") : t("重启应用", "Restart application")
								})]
							})
						]
					})
				})
			] });
		}
		//#endregion
		//#region src/client/topbar-restart.tsx
		/** Top-bar restart action reusing the Desktop settings restart menu options. */
		/** Same restart-menu order and copy as the Settings header's `DesktopRestartMenuItems`. */
		function desktopRestartMenuItems(t, disabled) {
			return [
				{
					id: "reload",
					label: t("reloadRenderer"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RefreshCw$1, {
						size: 14,
						"aria-hidden": "true"
					}),
					disabled
				},
				{
					id: "restart",
					label: t("restartDesktop"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RotateCw$1, {
						size: 14,
						"aria-hidden": "true"
					}),
					disabled
				},
				{
					id: "recovery",
					label: t("restartToRecovery"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LifeBuoy$1, {
						size: 14,
						"aria-hidden": "true"
					}),
					disabled
				}
			];
		}
		/** Dispatch one restart-menu item through the shared Desktop settings API. */
		function runDesktopRestartAction(api, id) {
			if (id === "reload") return api.reloadRenderer();
			if (id === "recovery") return api.restartToRecovery();
			return api.restart();
		}
		/**
		* Resolve the macOS sidebar `.topStrip` container when the left sidebar is expanded
		* (or open as a drawer), so the topbar restart button can dock next to `[data-sidebar-toggle]`.
		*/
		function resolveMacosSidebarTopStrip(doc) {
			const root = doc.documentElement;
			if (root?.dataset?.platform !== "darwin" || root.hasAttribute("data-windows-titlebar")) return null;
			const frame = doc.querySelector("[data-shell-overlay]")?.parentElement;
			if (!frame || frame.hasAttribute("data-sidebar-collapsed")) return null;
			const topStrip = frame.querySelector("[data-sidebar-toggle]")?.parentElement;
			return topStrip && topStrip.hasAttribute("data-window-drag") ? topStrip : null;
		}
		/** Choose dropdown menu horizontal alignment so the menu stays clear of adjacent controls and window edges. */
		function resolveTopbarRestartAlign(platform, placement, fullscreen) {
			return platform === "darwin" && (placement === "overlay" || fullscreen) ? "start" : "end";
		}
		/**
		* Compact top-bar menu trigger exposing the same reload, restart, and recovery
		* actions as the Settings header's restart menu.
		*/
		function DesktopTopbarRestartAction({ api, t, align, placement = "overlay" }) {
			const [open, setOpen] = (0, react.useState)(false);
			const [busy, setBusy] = (0, react.useState)();
			const [failure, setFailure] = (0, react.useState)();
			const docRoot = typeof document !== "undefined" ? document.documentElement : void 0;
			const resolvedPlatform = docRoot?.dataset?.platform ?? "";
			const resolvedFullscreen = docRoot?.hasAttribute("data-fullscreen") === true;
			const resolvedAlign = align ?? resolveTopbarRestartAlign(resolvedPlatform, placement, resolvedFullscreen);
			const runAction = (id) => {
				if (busy !== void 0) return;
				const kind = id === "reload" ? "reload" : "restart";
				setOpen(false);
				setBusy(kind);
				setFailure(void 0);
				runDesktopRestartAction(api, id).catch(() => {
					setFailure(kind);
				}).finally(() => {
					setBusy(void 0);
				});
			};
			const onTriggerKeyDown = (event) => {
				if (open || busy !== void 0) return;
				if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
				event.preventDefault();
				setOpen(true);
			};
			const label = t("restartOptions");
			const items = desktopRestartMenuItems(t, busy !== void 0);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshDesktopTopbarRestart",
				"data-desktop-topbar-restart": "",
				"data-placement": placement === "sidebar" ? "sidebar" : void 0,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
					open,
					onClose: () => {
						setOpen(false);
					},
					align: resolvedAlign,
					side: "bottom",
					portal: true,
					autoFocus: true,
					listClassName: "dshDesktopTopbarRestartMenu",
					items,
					onSelect: (id) => {
						runAction(id);
					},
					anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
						label,
						side: "bottom",
						align: resolvedAlign === "end" ? "end" : "center",
						delayMs: 500,
						portal: true,
						disabled: open || busy !== void 0,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshDesktopTopbarRestartButton",
							"aria-label": label,
							"aria-haspopup": "menu",
							"aria-expanded": open,
							disabled: busy !== void 0,
							"data-busy": busy !== void 0 || void 0,
							onClick: () => {
								setOpen((value) => !value);
							},
							onKeyDown: onTriggerKeyDown,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RotateCw$1, {
								size: 15,
								"aria-hidden": "true"
							})
						})
					})
				}), failure !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
					text: t(failure === "reload" ? "reloadRendererError" : "restartDesktopError"),
					onDone: () => {
						setFailure(void 0);
					}
				})]
			});
		}
		function readTopbarRestartPlacement(fallbackPlatform) {
			if (typeof document === "undefined") return {
				state: {
					platform: fallbackPlatform,
					fullscreen: false,
					sidebarTopStrip: null
				},
				frame: null,
				windowsTitlebar: false
			};
			const root = document.documentElement;
			const platform = root?.dataset?.platform || fallbackPlatform;
			const fullscreen = root?.hasAttribute("data-fullscreen") === true;
			const windowsTitlebar = root?.hasAttribute("data-windows-titlebar") === true;
			const frame = document.querySelector("[data-shell-overlay]")?.parentElement ?? null;
			return {
				state: {
					platform,
					fullscreen,
					sidebarTopStrip: resolveMacosSidebarTopStrip(document)
				},
				frame,
				windowsTitlebar
			};
		}
		function useTopbarRestartPlacement(fallbackPlatform) {
			const [placement, setPlacement] = (0, react.useState)(() => readTopbarRestartPlacement(fallbackPlatform).state);
			(0, react.useLayoutEffect)(() => {
				if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
				let activeFrame = null;
				let activeSidebarRoot = null;
				let activeSidebarCol = null;
				let discoveryTarget = null;
				let frameObserver;
				let discoveryObserver;
				const syncAndWire = () => {
					const snapshot = readTopbarRestartPlacement(fallbackPlatform);
					setPlacement((current) => current.platform === snapshot.state.platform && current.fullscreen === snapshot.state.fullscreen && current.sidebarTopStrip === snapshot.state.sidebarTopStrip ? current : snapshot.state);
					const topStrip = snapshot.state.sidebarTopStrip;
					const nextSidebarRoot = topStrip?.parentElement ?? null;
					const candidateCol = nextSidebarRoot?.parentElement ?? null;
					const nextSidebarCol = candidateCol !== null && candidateCol !== snapshot.frame ? candidateCol : null;
					if (snapshot.frame !== activeFrame || nextSidebarRoot !== activeSidebarRoot || nextSidebarCol !== activeSidebarCol) {
						frameObserver?.disconnect();
						frameObserver = void 0;
						activeFrame = snapshot.frame;
						activeSidebarRoot = nextSidebarRoot;
						activeSidebarCol = nextSidebarCol;
						if (activeFrame !== null || activeSidebarRoot !== null || activeSidebarCol !== null) {
							frameObserver = new MutationObserver(syncAndWire);
							if (activeFrame !== null) frameObserver.observe(activeFrame, {
								attributes: true,
								attributeFilter: ["data-sidebar-collapsed", "data-sidebar-drawer"],
								childList: true
							});
							if (activeSidebarRoot !== null) frameObserver.observe(activeSidebarRoot, { childList: true });
							if (activeSidebarCol !== null) frameObserver.observe(activeSidebarCol, { childList: true });
						}
					}
					const nextDiscoveryTarget = snapshot.state.platform === "darwin" && !snapshot.windowsTitlebar && (snapshot.frame === null || !snapshot.frame.hasAttribute("data-sidebar-collapsed")) && topStrip === null ? snapshot.frame ?? document.body : null;
					if (nextDiscoveryTarget !== discoveryTarget) {
						discoveryObserver?.disconnect();
						discoveryObserver = void 0;
						discoveryTarget = nextDiscoveryTarget;
						if (discoveryTarget !== null) {
							discoveryObserver = new MutationObserver(syncAndWire);
							discoveryObserver.observe(discoveryTarget, {
								childList: true,
								subtree: true
							});
						}
					}
				};
				const rootObserver = new MutationObserver(syncAndWire);
				if (document.documentElement !== null) rootObserver.observe(document.documentElement, {
					attributes: true,
					attributeFilter: [
						"data-platform",
						"data-fullscreen",
						"data-windows-titlebar"
					]
				});
				syncAndWire();
				return () => {
					rootObserver.disconnect();
					frameObserver?.disconnect();
					discoveryObserver?.disconnect();
				};
			}, [fallbackPlatform]);
			return placement;
		}
		function MountedTopbarRestart({ adapter, language, fallbackPlatform }) {
			const { platform, fullscreen, sidebarTopStrip } = useTopbarRestartPlacement(fallbackPlatform);
			const placement = sidebarTopStrip !== null ? "sidebar" : "overlay";
			const align = resolveTopbarRestartAlign(platform, placement, fullscreen);
			const action = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopTopbarRestartAction, {
				api: adapter.api,
				t: desktopTranslate(language),
				align,
				placement
			});
			return sidebarTopStrip !== null ? (0, react_dom.createPortal)(action, sidebarTopStrip) : action;
		}
		function NextDesktopTopbarRestart({ adapter, language }) {
			const state = useDesktopState(adapter);
			if (state === void 0 || state.preferences.topbarRestart === false) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MountedTopbarRestart, {
				adapter,
				language,
				fallbackPlatform: state.platform
			});
		}
		//#endregion
		//#region src/client/styles.ts
		/** Next-owned surfaces, plus corrections to the official frontend's macOS window drag. */
		var STYLES$3 = `
.dshNextSafeModeNotice{position:absolute;right:16px;bottom:68px;max-width:300px;padding:12px;border:1px solid var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:12px/1.5 system-ui,sans-serif;pointer-events:auto;-webkit-app-region:no-drag}
.dshNextSafeModeNotice p{margin:5px 0 8px}.dshNextSafeModeNotice button{font:inherit;border:1px solid currentColor;border-radius:5px;padding:4px 8px;background:transparent;color:inherit;cursor:pointer}

.dshNextSafeModeNotice .dshNextSafeModeDismiss{float:right;border:0;margin:-4px -4px 0 8px;padding:0 6px;font-size:20px;line-height:24px}

/* Respect the native-material preference without replacing official layout. */
html[data-next-material='off'][data-platform='darwin'] :has(> [data-shell-overlay]) {
  background: var(--dsw-alias-bg-base);
}

/* Keep Settings nav items at their official geometry and scroll with the official l2 gutter. */
body [data-shortcut-modal='settings'] > nav {
  min-height: 0;
}
body [data-shortcut-modal='settings'] > nav > :first-child,
body [data-shortcut-modal='settings'] > nav > :last-child > * {
  flex: none;
}
body [data-shortcut-modal='settings'] > nav > :last-child {
  flex: 1;
  min-height: 0;
  margin-right: -10px;
  padding-right: calc(10px - var(--dsh-scrollbar-width, 5px));
  padding-bottom: 12px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
}

/* rc.2 scopes interactive no-drag regions to chrome rows; use the official scrolling behavior. */
/* The collapsed Plugins head keeps its resting box but paints only its top part, and the content
   below that part is visible, so only the painted part drags. */
html[data-platform='darwin'] [data-plugin-bar][data-natural] [data-window-drag]::after {
  content: '';
  position: absolute;
  inset: var(--plugin-header-paint-height) 0 0;
  pointer-events: none;
  -webkit-app-region: no-drag;
}
`;
		function installWindowStyles() {
			const style = document.createElement("style");
			style.dataset.plugin = "dsh-desktop-next/window-controls";
			style.textContent = STYLES$3;
			document.head.append(style);
			return () => style.remove();
		}
		//#endregion
		//#region src/client/onboarding-style-scope.ts
		/**
		* Root attribute that activates the onboarding-only stylesheet. The Desktop continuation sets it on
		* `<html>` while its content occupies the official onboarding surface, and the client build scopes
		* the sheet to `:root[...]`. A `:root:has(...)` scope instead makes Chromium restyle the whole
		* document after every DOM change, which slows opening and streaming long Sessions.
		*/
		var ONBOARDING_STYLE_ATTRIBUTE = "data-desktop-onboarding-styles";
		//#endregion
		//#region src/client/onboarding.tsx
		/** Continue the official onboarding in the main window after Desktop setup: the account step and a pending restart. */
		function pendingSnapshot(value) {
			return value?.accountPending || value?.restartPending ? value : null;
		}
		/** Mounted onboarding style scopes; the last one to unmount clears the root mark. */
		var styleScopes = 0;
		/** Marks the document root, activating the onboarding-only stylesheet while this element is mounted. */
		function OnboardingStyleScope() {
			(0, react.useLayoutEffect)(() => {
				const root = document.documentElement;
				styleScopes += 1;
				root.setAttribute(ONBOARDING_STYLE_ATTRIBUTE, "");
				return () => {
					styleScopes -= 1;
					if (styleScopes === 0) root.removeAttribute(ONBOARDING_STYLE_ATTRIBUTE);
				};
			}, []);
			return null;
		}
		function registerDesktopOnboarding(ctx) {
			const bridge = window.dshDesktopSetup;
			if (!bridge) return;
			ctx.slots.inject("onboarding.desktop.before", () => ctx.slots.register({
				name: "onboarding.desktop.before",
				inject: () => ({
					bridge,
					zh: ctx.locale.getLocale().active.startsWith("zh")
				})
			}, DesktopOnboarding));
		}
		function DesktopOnboarding({ bridge, zh, renderSurface, renderLoading, renderNext, accountStatus, openLogin }) {
			const [snapshot, setSnapshot] = (0, react.useState)();
			const [error, setError] = (0, react.useState)("");
			const [revision, refresh] = (0, react.useState)(0);
			const [busy, setBusy] = (0, react.useState)(false);
			const surface = (children) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [renderSurface(children), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OnboardingStyleScope, {})] });
			const loading = () => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [renderLoading(), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OnboardingStyleScope, {})] });
			(0, react.useEffect)(() => {
				let disposed = false;
				bridge.read().then((value) => {
					if (disposed) return;
					setError("");
					setSnapshot(pendingSnapshot(value));
				}).catch((cause) => {
					if (!disposed) setError(String(cause));
				});
				return () => {
					disposed = true;
				};
			}, [bridge, revision]);
			(0, react.useEffect)(() => {
				if (!snapshot?.accountPending || accountStatus !== "credential-stored") return;
				let disposed = false;
				bridge.dismissAccount(snapshot.profile).then(async () => {
					const next = snapshot.restartPending ? pendingSnapshot(await bridge.read()) : null;
					if (!disposed) setSnapshot(next);
				}).catch((cause) => {
					if (!disposed) setError(String(cause));
				});
				return () => {
					disposed = true;
				};
			}, [
				bridge,
				snapshot,
				accountStatus
			]);
			if (error) return surface(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				role: "alert",
				style: { padding: 48 },
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: error }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
					onClick: () => {
						setError("");
						setSnapshot(void 0);
						refresh((value) => value + 1);
					},
					children: zh ? "重试" : "Retry"
				})]
			}));
			if (snapshot === void 0) return loading();
			if (snapshot === null) return renderNext();
			if (!snapshot.accountPending) {
				const apply = async () => {
					if (busy || !bridge.applyPending) return;
					setBusy(true);
					try {
						await bridge.applyPending(snapshot.profile);
						setSnapshot(null);
					} catch (cause) {
						setError(String(cause));
					} finally {
						setBusy(false);
					}
				};
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [renderNext(), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
					tone: "success",
					holdMs: 8e3,
					text: zh ? "桌面设置已保存，下次重启后生效。" : "Desktop settings saved. They will take effect after restarting.",
					actions: [{
						label: zh ? "立即重启" : "Restart now",
						onClick: () => {
							apply();
						}
					}],
					onDone: () => {
						setSnapshot(null);
					}
				})] });
			}
			if (accountStatus === "credential-stored") return loading();
			const dismiss = async (login) => {
				if (busy) return;
				setBusy(true);
				try {
					await bridge.dismissAccount(snapshot.profile);
					const next = snapshot.restartPending ? pendingSnapshot(await bridge.read()) : null;
					setSnapshot(next);
					if (login) openLogin();
				} catch (cause) {
					setError(String(cause));
				} finally {
					setBusy(false);
				}
			};
			return surface(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
				className: "dshDesktopAccountSetup",
				"aria-labelledby": "desktop-account-title",
				"aria-busy": busy,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
						id: "desktop-account-title",
						children: zh ? "桌面设置已完成" : "Desktop setup is complete"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: zh ? `登录 DeepSeek，开始使用 Profile「${snapshot.profile}」。` : `Sign in to DeepSeek to get started with Profile “${snapshot.profile}”.` }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: zh ? "登录后，如当前 Profile 尚未完成官方引导，将继续进行设置。你也可以在登录窗口中选择使用 API Key，或稍后登录。" : "After sign-in, any unfinished official setup for this Profile will continue. You can also choose an API key in the sign-in dialog, or sign in later." }),
					accountStatus === "error" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						children: zh ? "暂时无法读取登录状态，可以稍后在账号菜单中登录。" : "Account status is unavailable. You can sign in later from the account menu."
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshDesktopAccountActions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "primary",
							disabled: busy || accountStatus !== "signed-out",
							onClick: () => {
								dismiss(true);
							},
							children: zh ? "登录 DeepSeek" : "Sign in to DeepSeek"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: busy,
							onClick: () => {
								dismiss(false);
							},
							children: zh ? "暂时跳过" : "Not now"
						})]
					})
				] })
			}));
		}
		//#endregion
		//#region ../dsh-community-market/src/client/api.ts
		async function readJson(response) {
			const value = await response.json();
			if (!response.ok) throw new MarketApiError(typeof value.error === "string" ? value.error : `request failed: ${response.status}`, response.status, typeof value.code === "string" ? value.code : void 0, typeof value.details === "string" ? value.details : void 0);
			return value;
		}
		/** HTTP facts used to localize safe Client-facing Market failures. */
		var MarketApiError = class extends Error {
			status;
			code;
			details;
			constructor(message, status, code, details) {
				super(message);
				this.status = status;
				this.code = code;
				this.details = details;
				this.name = "MarketApiError";
			}
		};
		async function readMarketState(signal) {
			return await readJson(await fetch("/api/community-market/state", {
				cache: "no-store",
				...signal === void 0 ? {} : { signal }
			}));
		}
		//#endregion
		//#region src/client/computer-use-command-ui.tsx
		var COMPUTER_USE_COMMAND_NAME = "computer-use";
		function isOrderedSubsequence(target, query) {
			if (query.length === 0) return true;
			if (query.length > target.length) return false;
			let queryIndex = 0;
			for (let index = 0; index < target.length && queryIndex < query.length; index += 1) if (target.charAt(index) === query.charAt(queryIndex)) queryIndex += 1;
			return queryIndex === query.length;
		}
		function ComputerUseCommandIcon({ size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				className,
				viewBox: "0 0 16 16",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg",
				"aria-hidden": "true",
				stroke: "currentColor",
				strokeWidth: 1,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6.53 2.43L7.02 4.24" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12.05 3.88L10.72 5.21" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.49 6.45L4.32 6.94" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3.96 11.97L5.29 10.64" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M7.99 7.9L14.24 9.84L11.14 11.12L9.89 14.15Z" })
				]
			});
		}
		function ComputerUsePluginArtwork({ size = 36, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				className,
				viewBox: "0 0 36 36",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("g", {
					stroke: "url(#dsh-next-computer-use-art)",
					strokeWidth: 2.2,
					strokeLinecap: "round",
					strokeLinejoin: "round",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M14.9 7.93L15.73 11.01" }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M24.29 10.4L22.02 12.66" }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8.03 14.77L11.14 15.6" }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M10.53 24.15L12.79 21.89" }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
							d: "M17.38 17.23L28.01 20.53L22.74 22.7L20.61 27.86Z",
							fill: "url(#dsh-next-computer-use-art)",
							fillOpacity: .2
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
					id: "dsh-next-computer-use-art",
					x1: "8",
					y1: "8",
					x2: "28",
					y2: "28",
					gradientUnits: "userSpaceOnUse",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", { stopColor: "#54ECE7" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#658EFF"
					})]
				}) })]
			});
		}
		function computerUseCommandCopy(zh) {
			return zh ? {
				label: "电脑操作（Next）",
				description: "开启或关闭 Computer Use（Next）"
			} : {
				label: "Computer Use (Next)",
				description: "Enable or disable Computer Use (Next)"
			};
		}
		function enrichComputerUseCandidate(candidate, zh) {
			if (candidate.name !== COMPUTER_USE_COMMAND_NAME) return candidate;
			const copy = computerUseCommandCopy(zh);
			return {
				...candidate,
				label: copy.label,
				description: copy.description,
				icon: ComputerUseCommandIcon
			};
		}
		function enrichComputerUseCandidates(candidates, zh) {
			let changed = false;
			const next = candidates.map((candidate) => {
				const enriched = enrichComputerUseCandidate(candidate, zh);
				if (enriched !== candidate) changed = true;
				return enriched;
			});
			return changed ? next : candidates;
		}
		function decorateCommandTriggerSource(source, isZh) {
			if (source.trigger !== "/" || source.name !== "command") return () => {};
			const target = source;
			const originalCandidates = target.candidates.bind(source);
			target.candidates = async (session, req) => {
				const zh = isZh();
				const enriched = enrichComputerUseCandidates(await originalCandidates(session, req), zh);
				if (req.query !== "" && !enriched.some((row) => row.name === COMPUTER_USE_COMMAND_NAME)) {
					const lowerLabel = computerUseCommandCopy(zh).label.toLowerCase();
					const lowerQuery = req.query.toLowerCase();
					if (isOrderedSubsequence(lowerLabel, lowerQuery)) {
						const rawTarget = (await originalCandidates(session, {
							...req,
							query: ""
						})).find((row) => row.name === COMPUTER_USE_COMMAND_NAME);
						if (rawTarget !== void 0) {
							const { section: _section, ...withoutSection } = rawTarget;
							const candidate = enrichComputerUseCandidate(withoutSection, zh);
							return lowerLabel.startsWith(lowerQuery) ? [candidate, ...enriched] : [...enriched, candidate];
						}
					}
				}
				return enriched;
			};
			return () => {
				target.candidates = originalCandidates;
			};
		}
		function registerComputerUseCommandUi(ctx) {
			ctx.inject(["inputTriggers", "locale"], (inner) => {
				inner.effect(() => {
					const t = inner.locale.bind("desktop-next");
					const isZh = () => t("language") === "zh";
					const disposers = /* @__PURE__ */ new Set();
					const decorated = /* @__PURE__ */ new WeakSet();
					const attach = (source) => {
						if (decorated.has(source)) return;
						if (source.trigger !== "/" || source.name !== "command") return;
						decorated.add(source);
						const dispose = decorateCommandTriggerSource(source, isZh);
						disposers.add(() => {
							dispose();
							decorated.delete(source);
						});
					};
					const service = inner.inputTriggers;
					for (const existing of service.live?.sources ?? []) attach(existing);
					const originalRegisterSource = service.registerSource.bind(inner.inputTriggers);
					service.registerSource = (src) => {
						attach(src);
						return originalRegisterSource(src);
					};
					return () => {
						service.registerSource = originalRegisterSource;
						for (const dispose of disposers) dispose();
						disposers.clear();
					};
				}, "Decorate /computer-use command trigger row");
			});
		}
		//#endregion
		//#region src/upstream-family/official-computer-use-row.tsx
		/**
		* Built-in official Computer Use on the Computer Use (Next) page, titled after the platform whose provider it loads:
		* a row that switches the official `ui-cua` setting through `configForms`, reports whether that platform provider runs,
		* and opens the built-in official Computer Use page (`pluginNavigation.openItem('ui-cua')`) while enabled. The page leaves
		* the row out on platforms that ship no official provider (such as Linux).
		* src/client/computer-use.tsx consumes it as `useOfficialComputerUse` from src/client/upstream-family.ts.
		*/
		/** Registration id of the built-in official Computer Use settings item and config namespace. */
		var OFFICIAL_ITEM = "ui-cua";
		/** Package providing the built-in official Computer Use UI and runtime group. */
		var OFFICIAL_PACKAGE = "@deepseek-ai/dsh-cua";
		/** The official provider and row title on each supported platform. */
		var PLATFORMS = {
			macos: {
				provider: "@deepseek-ai/dsh-cua-macos",
				title: "macOS Computer Use"
			},
			windows: {
				provider: "@deepseek-ai/dsh-cua-windows",
				title: "Windows Computer Use"
			}
		};
		/** The Host settings route; it reports `officialSupported` and `officialPlatform` beside the command mode. */
		var COMPUTER_USE_SETTINGS_ROUTE$1 = "/api/desktop-next/computer-use";
		var STYLES$2 = `
.dshNextComponentRow[data-opens] .dshNextComponentRowLine { position: relative; margin: -6px -8px; padding: 6px 8px; border-radius: 10px; }
.dshNextComponentRow[data-opens] .dshNextComponentRowLine:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dshNextComponentRowOpen { display: inline-flex; align-items: center; gap: 2px; width: max-content; max-width: 100%; padding: 0; border: 0; background: transparent; color: inherit; text-align: left; font: inherit; cursor: pointer; }
.dshNextComponentRowOpen::after { content: ''; position: absolute; inset: 0; border-radius: 10px; }
.dshNextComponentRowOpen:focus-visible { outline: none; }
.dshNextComponentRowOpen:focus-visible::after { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshNextComponentRowOpenIcon { flex: none; color: var(--dsw-alias-label-tertiary); }
.dshNextComponentRowLine:hover .dshNextComponentRowOpenIcon { color: var(--dsw-alias-label-primary); }
.dshNextComponentRowSwitch { position: relative; z-index: 1; display: inline-flex; flex: none; }
`;
		/**
		* Install the official row's styles for the client's lifetime.
		* @returns disposer that removes them.
		*/
		function installOfficialComputerUseStyles() {
			const style = document.createElement("style");
			style.dataset.plugin = "dsh-desktop-next/official-computer-use";
			style.textContent = STYLES$2;
			document.head.append(style);
			return () => style.remove();
		}
		var officialComputerUseCache = /* @__PURE__ */ new WeakMap();
		function officialComputerUseCacheOf(context) {
			let entry = officialComputerUseCache.get(context);
			if (entry === void 0) {
				entry = {
					config: void 0,
					phases: {},
					platform: void 0,
					supported: false,
					hostRead: false
				};
				officialComputerUseCache.set(context, entry);
			}
			return entry;
		}
		function isOfficialProvider(moduleName) {
			return Object.values(PLATFORMS).some(({ provider }) => provider === moduleName);
		}
		function configFormOf(context) {
			return typeof context.get === "function" ? context.get("configForms")?.get(OFFICIAL_ITEM) : void 0;
		}
		function readFormState(context) {
			const form = configFormOf(context);
			if (form === void 0) return void 0;
			const snapshot = form.getSnapshot();
			return {
				status: snapshot.status,
				enabled: snapshot.value?.enabled === true,
				writable: snapshot.writable
			};
		}
		/**
		* Read the built-in official Computer Use config and provider status for the Computer Use (Next) page and render its row.
		* @param options - the page's context, copy, reload counter and notice callbacks.
		* @returns the row, or undefined outside the page, when `ui-cua` config is unavailable, or until the Host names a
		* supported platform.
		*/
		function useOfficialComputerUse({ context, t, page, revision, onError, onNotice, onChanged }) {
			const cache = officialComputerUseCacheOf(context);
			const [config, setConfig] = (0, react.useState)(() => cache.config ?? readFormState(context));
			const [phases, setPhases] = (0, react.useState)(() => cache.phases);
			const [platform, setPlatform] = (0, react.useState)(() => cache.platform);
			const [supported, setSupported] = (0, react.useState)(() => cache.supported);
			const [busy, setBusy] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				const form = configFormOf(context);
				if (form === void 0) return;
				const sync = () => {
					const next = readFormState(context);
					if (next === void 0) return;
					cache.config = next;
					setConfig(next);
				};
				sync();
				return form.subscribe(sync);
			}, [
				cache,
				context,
				revision
			]);
			(0, react.useEffect)(() => {
				if (!page) return;
				let disposed = false;
				context.remote.pluginManager.listPlugins().then((plugins) => {
					if (disposed) return;
					if (!plugins.ok) throw new Error(plugins.error.message);
					cache.phases = Object.fromEntries(plugins.value.flatMap((item) => isOfficialProvider(item.moduleName) && typeof item.fiberPhase === "string" ? [[item.moduleName, item.fiberPhase]] : []));
					setPhases(cache.phases);
				}).catch((failure) => {
					if (!disposed) onError(String(failure));
				});
				return () => {
					disposed = true;
				};
			}, [
				cache,
				context,
				page,
				revision
			]);
			(0, react.useEffect)(() => {
				if (!page && cache.hostRead || typeof fetch !== "function") return;
				let disposed = false;
				fetch(COMPUTER_USE_SETTINGS_ROUTE$1, { method: "GET" }).then(async (response) => {
					if (!response.ok) return;
					const payload = await response.json();
					if (disposed) return;
					cache.supported = payload?.officialSupported === true;
					cache.platform = payload?.officialPlatform === "macos" || payload?.officialPlatform === "windows" ? payload.officialPlatform : void 0;
					cache.hostRead = true;
					setSupported(cache.supported);
					setPlatform(cache.platform);
				}).catch(() => {});
				return () => {
					disposed = true;
				};
			}, [
				cache,
				page,
				revision
			]);
			if (!page || config === void 0 || config.status === "unavailable" || platform === void 0) return void 0;
			const { provider, title } = PLATFORMS[platform];
			const phase = phases[provider];
			const change = async (enabled) => {
				const form = configFormOf(context);
				if (busy || form === void 0) return;
				setBusy(true);
				onError("");
				onNotice("");
				try {
					if (!await form.set("enabled", enabled)) throw new Error(t("无法更改插件状态。", "Could not change the plugin state."));
					const next = readFormState(context) ?? {
						...config,
						enabled
					};
					cache.config = next;
					setConfig(next);
				} catch (failure) {
					onError(failure instanceof Error ? failure.message : String(failure));
				} finally {
					setBusy(false);
					onChanged();
				}
			};
			const active = supported && config.enabled && phase === "active";
			return {
				row: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OfficialComputerUseRow, {
					t,
					platform,
					title,
					enabled: config.enabled,
					phase,
					available: supported,
					disabled: busy || config.status !== "ready" || !config.writable,
					onChange: (enabled) => {
						change(enabled);
					},
					onOpen: () => {
						if (typeof context.get === "function") context.get("pluginNavigation")?.openItem(OFFICIAL_ITEM);
					}
				}),
				componentCount: (commandActive) => {
					const running = [commandActive, active].filter(Boolean).length;
					return [
						t("共 2 个", "2 total"),
						...running > 0 ? [t(`${String(running)} 运行中`, `${String(running)} running`)] : [],
						...running < 2 ? [t(`${String(2 - running)} 已停用`, `${String(2 - running)} off`)] : []
					].join(" · ");
				}
			};
		}
		/** What the row says about the official Computer Use on each platform, and why its switch is locked where it cannot run. */
		function platformCopy(t, platform) {
			return platform === "windows" ? {
				description: t("官方 Computer Use（Windows 内置版）。开启后所有会话都改用它，不再加载 Computer Use（Next）。访问每个应用前会先请你授权；点击、滚动和拖拽会移动系统鼠标，部分输入需要目标窗口在前台。", "Built-in official Computer Use for Windows. When on, every session uses it instead of Computer Use (Next). It asks for your approval before it accesses each app; clicks, scrolls and drags move the system pointer, and some input needs the target window in the foreground."),
				unavailable: t("当前安装包不支持", "Not in this build"),
				reason: t("当前安装包没有带 Windows Computer Use 的辅助程序", "This build does not include the Windows Computer Use helper")
			} : {
				description: t("官方 Computer Use，需要 macOS 14 及以上。开启后所有会话都改用它，不再加载 Computer Use（Next）。访问每个应用前会先请你授权，系统权限在插件详情中设置。", "The official Computer Use, for macOS 14 and later. When on, every session uses it instead of Computer Use (Next). It asks for your approval before it accesses each app; set its system permissions in the plugin details."),
				unavailable: t("当前系统不支持", "Not supported on this system"),
				reason: t("macOS Computer Use 需要 macOS 14 及以上", "macOS Computer Use requires macOS 14 or later")
			};
		}
		/**
		* The switch for built-in official Computer Use, titled after the platform whose provider it loads. Where it cannot run,
		* it stays off and refuses input. While enabled, the whole row opens the official Computer Use settings page in Plugins;
		* the switch keeps its own clicks.
		*/
		function OfficialComputerUseRow({ t, platform, title, enabled: configured, phase, available, disabled, onChange, onOpen }) {
			const copy = platformCopy(t, platform);
			const enabled = available && configured;
			const active = enabled && phase === "active";
			const failed = enabled && !active && phase === "failed";
			const state = !available ? copy.unavailable : !enabled ? t("已关闭", "Off") : active ? t("运行中", "Running") : failed ? t("加载失败", "Failed to load") : t("等待加载", "Waiting to load");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", {
				className: "dshNextComponentRow",
				"data-plugin-row": "official-computer-use",
				...active ? {} : { "data-state": "off" },
				...enabled ? { "data-opens": "" } : {},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshNextComponentRowLine",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshNextComponentRowIcon",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComputerUsePluginArtwork, { size: 30 })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshNextComponentRowMain",
							children: [
								enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "dshNextComponentRowOpen",
									onClick: onOpen,
									"aria-label": t(`查看 ${title} 的插件详情`, `View the ${title} plugin details`),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshNextComponentRowId",
										children: title
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutlineRegular, { className: "dshNextComponentRowOpenIcon" })]
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshNextComponentRowId",
									children: title
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshNextComponentRowModule",
									children: copy.description
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
									className: "dshNextComponentRowModule",
									children: OFFICIAL_PACKAGE
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dshNextComponentRowState",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.StateDot, { state: active ? "done" : failed ? "error" : "idle" }), state]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshNextComponentRowSwitch",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
								label: t(`启用 ${title}`, `Enable ${title}`),
								checked: enabled,
								disabled: !available || disabled,
								title: available ? void 0 : copy.reason,
								onChange
							})
						})
					]
				})
			});
		}
		//#endregion
		//#region src/upstream-family/desktop-settings-icon.tsx
		/** A display glyph sized by the settings shell, which owns the button, the label and the icon wrapper. */
		function IconDesktopSettings({ size }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "1.5",
					y: "2.5",
					width: "13",
					height: "9",
					rx: "1.5",
					stroke: "currentColor",
					strokeWidth: "1.25"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M5 14h6M8 11.5V14",
					stroke: "currentColor",
					strokeWidth: "1.25",
					strokeLinecap: "round"
				})]
			});
		}
		/** A server-stack glyph for the browser-side Service settings section. */
		function IconServiceSettings({ size }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "2",
						y: "2.25",
						width: "12",
						height: "4.5",
						rx: "1.25",
						stroke: "currentColor",
						strokeWidth: "1.25"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "2",
						y: "9.25",
						width: "12",
						height: "4.5",
						rx: "1.25",
						stroke: "currentColor",
						strokeWidth: "1.25"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "4.5",
						cy: "4.5",
						r: "0.75",
						fill: "currentColor"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "4.5",
						cy: "11.5",
						r: "0.75",
						fill: "currentColor"
					})
				]
			});
		}
		/**
		* Show the Desktop display glyph instead of the settings gear in the navigation row of one settings section.
		* @param ctx - client context with the slots service.
		* @param id - id of the Desktop `settings.section` registration.
		*/
		function registerDesktopSettingsIcon(ctx, id) {
			ctx.slots.inject("settings.section.icon", () => ctx.slots.register({
				name: "settings.section.icon",
				id
			}, IconDesktopSettings));
		}
		/**
		* Show the server-stack glyph for the browser-side Service settings section.
		* Returns a disposer so asynchronous browser capability detection can register and unregister cleanly.
		*/
		function registerServiceSettingsIcon(ctx, id) {
			return ctx.slots.inject("settings.section.icon", () => ctx.slots.register({
				name: "settings.section.icon",
				id
			}, IconServiceSettings));
		}
		//#endregion
		//#region src/upstream-family/primitives-icons.ts
		/**
		* Mount the official product icon sprite on a page the official frontend does not render. From dsh 0.2.3-alpha.3 the
		* Client primitives draw each icon as a `<use>` of a `dsw-icon-<glyph>-<weight>` symbol in one document sprite that
		* ui-theme mounts. The Desktop native pages (setup, recovery, startup notices) run no ui-theme, so they mount the
		* sprite of the default artwork here, the way ui-theme does. The primitives these pages render, with their stylesheets,
		* come with the native bundle (`NATIVE_PRIMITIVES` in scripts/upstream-family.ts).
		*/
		//#endregion
		//#region src/client/upstream-family.ts
		function listPluginBundles(pluginManager, options = {}) {
			return pluginManager.listBundles(options);
		}
		//#endregion
		//#region src/client/computer-use.tsx
		/** Configure the shipped provider through the official Plugins slot and manager. */
		var PROVIDER = "@deepseek-ai/dsh-experimental-computer-use-cua-driver-native";
		var COMPUTER_USE_SETTINGS_ROUTE = "/api/desktop-next/computer-use";
		var computerUseCache = /* @__PURE__ */ new WeakMap();
		function getComputerUseCache(context) {
			let entry = computerUseCache.get(context);
			if (!entry) {
				entry = {
					loaded: false,
					row: void 0,
					commandMode: true,
					commandModeLoaded: false
				};
				computerUseCache.set(context, entry);
			}
			return entry;
		}
		function ComputerUseSettings({ context, zh, mode = "overview" }) {
			const t = (chinese, english) => zh ? chinese : english;
			const cache = getComputerUseCache(context);
			const [revision, refresh] = (0, react.useState)(0);
			const [row, setRow] = (0, react.useState)(() => cache.row);
			const [loading, setLoading] = (0, react.useState)(() => !cache.loaded);
			const [busy, setBusy] = (0, react.useState)(false);
			const [commandMode, setCommandMode] = (0, react.useState)(() => cache.commandMode);
			const [commandBusy, setCommandBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const [notice, setNotice] = (0, react.useState)("");
			const official = useOfficialComputerUse?.({
				context,
				t,
				page: mode === "page",
				revision,
				onError: setError,
				onNotice: setNotice,
				onChanged: () => {
					refresh((value) => value + 1);
				}
			});
			(0, react.useEffect)(() => {
				const reload = () => {
					refresh((value) => value + 1);
				};
				const off = context.remote.$on("plugin-manager/changed", reload);
				const reset = context.on("connection/reset", reload);
				window.addEventListener("focus", reload);
				return () => {
					off();
					reset();
					window.removeEventListener("focus", reload);
				};
			}, [context]);
			(0, react.useEffect)(() => {
				let disposed = false;
				if (!cache.loaded) setLoading(true);
				context.remote.pluginManager.listPlugins().then((result) => {
					if (disposed) return;
					if (!result.ok) throw new Error(result.error.message);
					const rows = result.value.filter((item) => item.moduleName === PROVIDER);
					const next = rows.length === 1 ? rows[0] : void 0;
					cache.row = next;
					cache.loaded = true;
					setRow(next);
				}).catch((failure) => {
					if (!disposed) {
						if (!cache.loaded) setRow(void 0);
						setError(String(failure));
					}
				}).finally(() => {
					if (!disposed) setLoading(false);
				});
				return () => {
					disposed = true;
				};
			}, [
				cache,
				context,
				revision
			]);
			(0, react.useEffect)(() => {
				if (mode !== "page" || typeof fetch !== "function") return;
				let disposed = false;
				fetch(COMPUTER_USE_SETTINGS_ROUTE, { method: "GET" }).then(async (response) => {
					if (!response.ok) return;
					const payload = await response.json();
					if (!disposed && payload && typeof payload.commandMode === "boolean") {
						cache.commandMode = payload.commandMode;
						cache.commandModeLoaded = true;
						setCommandMode(payload.commandMode);
					}
				}).catch(() => {});
				return () => {
					disposed = true;
				};
			}, [
				cache,
				mode,
				revision
			]);
			const change = async (enabled) => {
				if (!row || busy || loading) return;
				setBusy(true);
				setError("");
				setNotice("");
				try {
					const result = await context.remote.pluginManager.setPluginEnabled(row.entryId, enabled);
					if (!result.ok) throw new Error(result.error.message);
					const change = result.value;
					if (change.application === "failed") throw new Error(change.error?.diagnostic ?? t("无法更改插件状态。", "Could not change the plugin state."));
					if (change.application === "restart-required") setNotice(t("已保存，请重启后台服务以应用。", "Saved. Restart the background service to apply."));
					if (change.application === "overridden") setNotice(t("已保存，但当前配置覆盖了此开关。", "Saved, but another configuration overrides this switch."));
					const next = {
						...row,
						enabled
					};
					cache.row = next;
					setRow(next);
				} catch (failure) {
					setError(failure instanceof Error ? failure.message : String(failure));
				} finally {
					setBusy(false);
					refresh((value) => value + 1);
				}
			};
			const changeCommandMode = async (nextMode) => {
				if (busy || commandBusy || loading) return;
				setCommandBusy(true);
				setError("");
				setNotice("");
				try {
					const response = await fetch(COMPUTER_USE_SETTINGS_ROUTE, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({ commandMode: nextMode })
					});
					if (!response.ok) throw new Error(t("无法保存 Computer Use（Next）命令模式设置。", "Could not save the Computer Use (Next) command mode setting."));
					const payload = await response.json();
					const resolved = payload && typeof payload.commandMode === "boolean" ? payload.commandMode : nextMode;
					cache.commandMode = resolved;
					cache.commandModeLoaded = true;
					setCommandMode(resolved);
					setNotice(resolved ? t("已开启按需命令加载（/computer-use）。", "On-demand command loading (/computer-use) enabled.") : t("已关闭按需命令加载，Computer Use（Next）工具将在所有会话中常驻。", "On-demand command loading disabled; Computer Use (Next) tools remain active across sessions."));
				} catch (failure) {
					setError(failure instanceof Error ? failure.message : String(failure));
				} finally {
					setCommandBusy(false);
				}
			};
			const status = loading ? t("正在读取…", "Loading…") : !row ? t("当前 Profile 中不可用", "Unavailable in this Profile") : !row.enabled ? t("已停用", "Disabled") : row.fiberPhase === "active" ? t("运行中", "Running") : row.fiberPhase === "failed" ? t("加载失败", "Failed to load") : t("等待加载", "Waiting to load");
			const commandSwitchLabel = t("按需命令加载（/computer-use）", "On-demand command loading (/computer-use)");
			const commandActive = Boolean(row?.enabled && commandMode);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshNextComputerUse",
				"data-next-computer-use": true,
				children: [
					mode !== "page" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshNextPluginActions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopPermissionsButton, {
							service: window.desktopNext?.permissions,
							language: zh ? "zh" : "en",
							label: t("权限设置", "Permission settings")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
							label: t("启用 Computer Use（Next）", "Enable Computer Use (Next)"),
							checked: row?.enabled ?? false,
							disabled: loading || busy || !row || row.readOnlyReason !== void 0,
							onChange: (enabled) => {
								change(enabled);
							}
						})]
					}) }),
					mode === "page" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshDesktopSettingsHint",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: PROVIDER })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							role: "status",
							className: "dshNextPermissionStatus",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.StateDot, { state: row?.enabled && row.fiberPhase === "active" ? "done" : row?.fiberPhase === "failed" ? "error" : "idle" }), status]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: "dshNextComponentSection",
							"data-next-computer-use-options": true,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshNextComponentSectionHead",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
									className: "dshNextComponentSectionTitle",
									children: t("包含的组件", "Components")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshNextComponentSectionCount",
									children: official?.componentCount(commandActive) ?? (commandActive ? t("共 1 个 · 1 运行中", "1 total · 1 running") : t("共 1 个 · 1 已停用", "1 total · 1 off"))
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("ul", {
								className: "dshNextComponentRows",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", {
									className: "dshNextComponentRow",
									"data-plugin-row": "computer-use-command",
									...commandActive ? {} : { "data-state": "off" },
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshNextComponentRowLine",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshNextComponentRowIcon",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComputerUsePluginArtwork, { size: 30 })
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "dshNextComponentRowMain",
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshNextComponentRowId",
														children: commandSwitchLabel
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshNextComponentRowModule",
														children: t("默认开启：普通会话不常驻加载 Computer Use（Next）工具与系统提示词，避免占用上下文；需要时可在会话中通过 /computer-use 命令手动加载（/computer-use off 关闭）。若关闭此项，则恢复在所有会话中常驻加载。官方 Computer Use 运行时，会话改由它提供，不再出现这个命令。", "Enabled by default: Computer Use (Next) tools and guidance are not loaded into sessions by default to save context; run /computer-use in a session to load them on demand (/computer-use off to unload). Turn off to keep them resident in all sessions. While the official Computer Use runs, it serves the sessions and this command is not offered.")
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
														className: "dshNextComponentRowModule",
														children: "computer-use"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
														className: "dshNextComponentRowModule",
														children: PROVIDER
													})
												]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "dshNextComponentRowState",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.StateDot, { state: commandActive ? "done" : "idle" }), commandActive ? t("运行中", "Running") : t("已关闭", "Off")]
											}),
											row?.enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
												label: commandSwitchLabel,
												checked: commandMode,
												disabled: loading || busy || commandBusy,
												onChange: (enabled) => {
													changeCommandMode(enabled);
												}
											}) : null
										]
									})
								}), official?.row]
							})]
						}),
						window.desktopNext?.permissions ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PermissionDetails, {
							service: window.desktopNext.permissions,
							language: zh ? "zh" : "en"
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("请在运行 DSH 的桌面应用中管理系统权限。", "Manage system permissions in the desktop app running DSH.") })
					] }),
					notice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
						text: notice,
						onDone: () => {
							setNotice("");
						}
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
						text: error,
						onDone: () => {
							setError("");
						}
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshNextPluginActions",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							size: "sm",
							onClick: () => {
								setError("");
								refresh((value) => value + 1);
							},
							children: t("重试", "Retry")
						})
					})
				]
			});
		}
		//#endregion
		//#region src/client/official-plugin-snapshot.ts
		/**
		* Read the bundles the official plugin manager store last listed. Its rows join each bundle row with the live plugin entry,
		* whose fiber phase they carry as `phase`.
		* @param context - the client context.
		* @returns the listed bundles, or undefined while the store is unavailable or has not listed yet.
		*/
		function readOfficialBundles(context) {
			try {
				const get = context.get;
				if (typeof get !== "function") return void 0;
				const slots = get.call(context, "slots");
				const mainEntries = slots?._core?.entries?.("main");
				const overlayEntries = slots?._core?.entries?.("shell.overlay");
				const snapshot = (mainEntries?.find((item) => item.options?.key === "plugins") ?? overlayEntries?.find((item) => item.options?.id === "plugin-manager.refresh-toast"))?.inject?.()?.hooks?.pluginManager?.getSnapshot?.();
				if ((snapshot?.status === "ready" || snapshot?.status === "error") && Array.isArray(snapshot.packages)) return [...snapshot.packages];
			} catch {}
		}
		//#endregion
		//#region src/upstream-family-labels.ts
		/**
		* Official names that differ between the DSH releases Next and Beta follow. Like
		* src/upstream-family.ts, this file is a declared difference between the variants
		* (scripts/verify-desktop-variants.mjs); it stays free of imports because renderer bundles use it.
		*/
		var BETA_ON_DEMAND = { sidechat: "@deepseek-ai/dsh-client-ui-sidechat" };
		/** Official experimental Execution Host bundle (SSH remote execution), surfaced in Desktop's Beta plugins group. */
		var OFFICIAL_ENVIRONMENT_BUNDLE = "@deepseek-ai/dsh-client-ui-exec-host";
		/** Official experimental IM bundle (Feishu / Lark, QQ and Telegram bots), shipped by Desktop in Beta plugins. */
		var OFFICIAL_IM_BUNDLE = "@deepseek-ai/dsh-im-bundle";
		/** How the official `@deepseek-ai/dsh-experimental-plugin-market-bundle` presents itself in its locale files. */
		var OFFICIAL_PLUGIN_INDEX = {
			title: {
				zh: "自定义插件索引",
				en: "Custom plugin indexes"
			},
			description: {
				zh: "在插件页添加“发现”标签页，从你添加的插件索引中浏览和安装插件。",
				en: "Adds a Discover tab to Plugins, where you browse and install plugins from plugin indexes you add."
			}
		};
		/**
		* The official OAR subagent provider. Desktop ships it as an optional bundle whose rows are the README's Codex and
		* Claude Code example, with Claude Code accepting file edits instead of running read-only
		* (`patches/dsh-experimental-subagent-oar@<version>.patch`), and lists it among the Beta plugins. Each provider row's
		* configuration page offers these launch choices; the shipped one equals the row the patch declares.
		*/
		var OFFICIAL_OAR_SUBAGENTS = {
			bundle: "@deepseek-ai/dsh-experimental-subagent-oar",
			rows: [{
				id: "experimental-subagent-oar-codex",
				tag: "Codex",
				title: {
					zh: "Codex 沙箱",
					en: "Codex sandbox"
				},
				presets: [
					{
						id: "read-only",
						title: {
							zh: "只读",
							en: "Read only"
						},
						description: {
							zh: "命令在只读沙箱里运行，不能修改文件。",
							en: "Runs commands in a read-only sandbox, so it cannot change files."
						},
						launchArgs: ["-c", "sandbox_mode=\"read-only\""]
					},
					{
						id: "workspace-write",
						title: {
							zh: "可写工作区",
							en: "Workspace write"
						},
						description: {
							zh: "可以修改任务目录里的文件并在沙箱里运行命令，写不了任务目录以外的位置，默认也不能联网。这是官方示例的配置。",
							en: "Changes files in the task directory and runs commands in a sandbox that cannot write elsewhere and has no network access by default. This is the official example."
						},
						launchArgs: ["-c", "sandbox_mode=\"workspace-write\""],
						shipped: true
					},
					{
						id: "danger-full-access",
						title: {
							zh: "不限制",
							en: "Full access"
						},
						description: {
							zh: "不使用沙箱，可以运行任何命令、修改任何文件，DSH 的沙箱也不约束它。只在你信任任务时使用。",
							en: "Runs without a sandbox, so it can run any command and change any file, and the DSH sandbox does not confine it. Use it only for tasks you trust."
						},
						launchArgs: ["-c", "sandbox_mode=\"danger-full-access\""],
						unrestricted: true
					}
				]
			}, {
				id: "experimental-subagent-oar-claude",
				tag: "Claude Code",
				title: {
					zh: "Claude Code 权限",
					en: "Claude Code permissions"
				},
				presets: [
					{
						id: "dontAsk",
						title: {
							zh: "只读",
							en: "Read only"
						},
						description: {
							zh: "可以读文件、运行只读命令；需要确认的操作一律拒绝，除非 Claude Code 自己的设置已预先放行。这是官方示例的配置。",
							en: "Reads files and runs read-only commands. Anything that would ask for approval is refused unless the Claude Code settings pre-approve it. This is the official example."
						},
						launchArgs: [
							"--permission-mode",
							"dontAsk",
							"--permission-prompts",
							"none"
						]
					},
					{
						id: "acceptEdits",
						title: {
							zh: "可改文件",
							en: "Edit files"
						},
						description: {
							zh: "还能修改任务目录里的文件，并使用 mkdir、touch、mv、cp 等常见文件命令；其他需要确认的命令仍会被拒绝。",
							en: "Also changes files in the task directory and uses common file commands such as mkdir, touch, mv and cp. Other commands that would ask for approval are still refused."
						},
						launchArgs: [
							"--permission-mode",
							"acceptEdits",
							"--permission-prompts",
							"none"
						],
						shipped: true
					},
					{
						id: "auto",
						title: {
							zh: "自动审核",
							en: "Auto review"
						},
						description: {
							zh: "由 Claude Code 的分类器在每个操作前审核，放行的直接执行，其余拒绝。需要你的 Claude 账号可以使用 auto 模式。",
							en: "The Claude Code classifier reviews each action before it runs; approved actions run and the rest are refused. Your Claude account must be able to use auto mode."
						},
						launchArgs: [
							"--permission-mode",
							"auto",
							"--permission-prompts",
							"none"
						]
					},
					{
						id: "bypassPermissions",
						title: {
							zh: "完全放行",
							en: "Bypass permissions"
						},
						description: {
							zh: "跳过权限检查，几乎可以运行任何命令、修改任何文件，DSH 的沙箱也不约束它。只在你信任任务时使用。",
							en: "Skips permission checks, so it can run almost any command and change almost any file, and the DSH sandbox does not confine it. Use it only for tasks you trust."
						},
						launchArgs: [
							"--permission-mode",
							"bypassPermissions",
							"--permission-prompts",
							"none"
						],
						unrestricted: true
					}
				]
			}]
		};
		//#endregion
		//#region src/client/market-toggle/markets.ts
		var COMMUNITY_MARKET = "dsh-community-market";
		var DSH_MARKET = "dshmarket";
		var OFFICIAL_MARKET = "@deepseek-ai/dsh-experimental-plugin-market-bundle";
		var BUILT_IN_MARKET_SOURCES = [
			{
				key: "dsh-1024store",
				bundle: COMMUNITY_MARKET,
				providerId: "com.deepseek1024.catalog",
				title: {
					zh: "DSH 1024Store（社区插件市场）",
					en: "DSH 1024Store (Community Market)"
				},
				description: {
					zh: "社区插件市场内置源，提供经过策展的插件目录与版本索引。",
					en: "Built-in Community Market provider with curated plugin listings and version metadata."
				},
				homepage: "https://deepseek1024.com",
				defaultSyncUrl: "https://deepseek1024.com/api/v2/plugins",
				sources: [{
					url: "https://deepseek1024.com/api/v2/plugins",
					label: {
						zh: "1024Store V2 插件目录源",
						en: "1024Store V2 catalog endpoint"
					},
					tags: [{
						zh: "默认源",
						en: "Default"
					}, {
						zh: "社区市场 V2",
						en: "Community V2"
					}]
				}, {
					url: "https://deepseek1024.com/api/v1/registry",
					label: {
						zh: "1024Store V1 注册表源",
						en: "1024Store V1 registry endpoint"
					},
					tags: [{
						zh: "备用源",
						en: "Mirror"
					}, {
						zh: "Registry V1",
						en: "Registry V1"
					}]
				}]
			},
			{
				key: "dshfind",
				bundle: COMMUNITY_MARKET,
				providerId: "com.dshfind.catalog",
				title: {
					zh: "dshfind（社区插件市场）",
					en: "dshfind (Community Market)"
				},
				description: {
					zh: `社区插件市场内置源，提供已适配“${OFFICIAL_PLUGIN_INDEX.title.zh}”格式（format 1）的插件目录索引源。`,
					en: `Built-in Community Market provider with a plugin directory index source adapted for the "${OFFICIAL_PLUGIN_INDEX.title.en}" format (format 1).`
				},
				homepage: "https://dshfind.com",
				defaultSyncUrl: "https://api.dshfind.com/market/dsh-index.json",
				sources: [
					{
						url: "https://api.dshfind.com/market/v1/plugins",
						label: {
							zh: "dshfind 市场目录源",
							en: "dshfind market catalog endpoint"
						},
						tags: [{
							zh: "默认源",
							en: "Default"
						}, {
							zh: "Market V1",
							en: "Market V1"
						}]
					},
					{
						url: "https://api.dshfind.com/market/manifest.json",
						label: {
							zh: "dshfind 市场 Manifest 源",
							en: "dshfind market manifest endpoint"
						},
						tags: [{
							zh: "Manifest 源",
							en: "Manifest"
						}]
					},
					{
						url: "https://api.dshfind.com/v1/catalog",
						label: {
							zh: "dshfind 全量快照目录源",
							en: "dshfind full catalog snapshot"
						},
						tags: [{
							zh: "快照源",
							en: "Snapshot"
						}, {
							zh: "Catalog V1",
							en: "Catalog V1"
						}]
					},
					{
						url: "https://api.dshfind.com/market/dsh-index.json",
						label: {
							zh: "dshfind 索引源（DSH 插件目录）",
							en: "dshfind index source (DSH Plugin Directory)"
						},
						tags: [{
							zh: "全量索引",
							en: "Full index"
						}, {
							zh: "format 1",
							en: "format 1"
						}],
						format1: true
					}
				]
			},
			{
				key: "dshmarket",
				bundle: DSH_MARKET,
				title: {
					zh: "dsh-market（Awesome DSH Plugin）",
					en: "dsh-market (Awesome DSH Plugin)"
				},
				description: {
					zh: `第三方插件市场，提供已适配“${OFFICIAL_PLUGIN_INDEX.title.zh}”格式（format 1）的国内 CDN 与 GitHub Pages 索引源。`,
					en: `Third-party plugin market with China CDN and GitHub Pages index sources adapted for the "${OFFICIAL_PLUGIN_INDEX.title.en}" format (format 1).`
				},
				homepage: "https://awesome-dsh-plugin.com",
				defaultSyncUrl: "https://cdn.jsdelivr.net/gh/realguan/dsh-plugin-market@dist/dsh-index.json",
				sources: [{
					url: "https://cdn.jsdelivr.net/gh/realguan/dsh-plugin-market@dist/dsh-index.json",
					label: {
						zh: "dsh-market 索引源（jsDelivr CDN 国内加速）",
						en: "dsh-market index source (jsDelivr CDN China mirror)"
					},
					tags: [{
						zh: "国内推荐",
						en: "China CDN"
					}, {
						zh: "format 1",
						en: "format 1"
					}],
					format1: true,
					region: "china"
				}, {
					url: "https://realguan.github.io/dsh-plugin-market/dsh-index.json",
					label: {
						zh: "dsh-market 索引源（GitHub Pages 国际源）",
						en: "dsh-market index source (GitHub Pages Global)"
					},
					tags: [{
						zh: "国际源 Global",
						en: "Global"
					}, {
						zh: "format 1",
						en: "format 1"
					}],
					format1: true,
					region: "global"
				}]
			}
		];
		/**
		* Built-in markets currently displayed and configurable for the official plugin index bundle
		* (`@deepseek-ai/dsh-experimental-plugin-market-bundle`), narrowed to the `format: 1` `dsh-index.json` endpoints they publish.
		* Quick configuration adds the default source of each; `dshmarket` stays first because it is the fallback selection.
		*/
		var OFFICIAL_CONFIGURABLE_MARKET_SOURCES = ["dshmarket", "dshfind"].flatMap((key) => BUILT_IN_MARKET_SOURCES.filter((item) => item.key === key)).map((item) => ({
			...item,
			sources: item.sources.filter((source) => source.format1 === true)
		}));
		//#endregion
		//#region src/client/market-toggle/active-source.ts
		/** Resolve the market source in use and the index URLs that quick configuration syncs for it. */
		/**
		* Read dshmarket's download region from `GET /dsh-market/status`, or `undefined` while that route is unavailable.
		*
		* dshmarket has no settings route for the region: the status route reports it as `region`, and
		* `POST /dsh-market/region` changes it.
		*/
		async function readDshMarketRegion(signal) {
			try {
				const response = await fetch("/dsh-market/status", {
					cache: "no-store",
					...signal === void 0 ? {} : { signal }
				});
				if (!response.ok) return void 0;
				const payload = await response.json();
				return payload.region === "global" || payload.region === "china" ? payload.region : void 0;
			} catch {
				return;
			}
		}
		/** Resolve which of the 3 built-in markets and source endpoints is currently active on Desktop. */
		function resolveActiveMarketSource(rows, preferred = COMMUNITY_MARKET, runtime = {}) {
			const community = rows.find((row) => row.name === COMMUNITY_MARKET);
			const dshMarket = rows.find((row) => row.name === DSH_MARKET);
			const enabledBundle = dshMarket?.enabled && !community?.enabled ? DSH_MARKET : community?.enabled ? COMMUNITY_MARKET : dshMarket?.enabled ? DSH_MARKET : null;
			if ((enabledBundle ?? preferred) === "dshmarket") {
				const region = runtime.dshMarketRegion ?? "china";
				return {
					enabled: enabledBundle !== null,
					bundle: enabledBundle,
					marketKey: "dshmarket",
					desktopActiveUrl: enabledBundle ? region === "global" ? "https://awesome-dsh-plugin.com/plugins.json" : "https://mirrors.cloud.tencent.com/npm/dsh-plugin-catalog/latest" : null,
					syncUrl: region === "global" ? "https://realguan.github.io/dsh-plugin-market/dsh-index.json" : "https://cdn.jsdelivr.net/gh/realguan/dsh-plugin-market@dist/dsh-index.json",
					region
				};
			}
			const enabledCommunity = runtime.communitySources?.find((source) => source.enabled);
			const isDshfind = enabledCommunity?.builtInProviderKey === "dshfind" || enabledCommunity?.providerId === "com.dshfind.catalog";
			const marketKey = isDshfind ? "dshfind" : "dsh-1024store";
			const defaultUrl = isDshfind ? "https://api.dshfind.com/market/v1/plugins" : "https://deepseek1024.com/api/v2/plugins";
			const endpoint = enabledCommunity?.endpoint?.trim();
			const activeUrl = endpoint && URL.canParse(endpoint) ? endpoint : defaultUrl;
			return {
				enabled: enabledBundle !== null,
				bundle: enabledBundle,
				marketKey,
				desktopActiveUrl: enabledBundle ? activeUrl : null,
				syncUrl: isDshfind ? "https://api.dshfind.com/market/dsh-index.json" : activeUrl
			};
		}
		/** Resolve the primary sync URL and endpoints for a specific built-in market key. */
		function resolveMarketSourceByKey(marketKey, runtime = {}) {
			if (marketKey === "dshmarket") {
				const region = runtime.dshMarketRegion ?? "china";
				return {
					marketKey: "dshmarket",
					desktopActiveUrl: region === "global" ? "https://awesome-dsh-plugin.com/plugins.json" : "https://mirrors.cloud.tencent.com/npm/dsh-plugin-catalog/latest",
					syncUrl: region === "global" ? "https://realguan.github.io/dsh-plugin-market/dsh-index.json" : "https://cdn.jsdelivr.net/gh/realguan/dsh-plugin-market@dist/dsh-index.json",
					region
				};
			}
			const providerId = marketKey === "dshfind" ? "com.dshfind.catalog" : "com.deepseek1024.catalog";
			const matched = runtime.communitySources?.find((source) => source.builtInProviderKey === marketKey || source.providerId === providerId);
			const defaultUrl = marketKey === "dshfind" ? "https://api.dshfind.com/market/v1/plugins" : "https://deepseek1024.com/api/v2/plugins";
			const endpoint = matched?.endpoint?.trim();
			const url = endpoint && URL.canParse(endpoint) ? endpoint : defaultUrl;
			return {
				marketKey,
				desktopActiveUrl: url,
				syncUrl: marketKey === "dshfind" ? "https://api.dshfind.com/market/dsh-index.json" : url
			};
		}
		function deduplicateUrls(candidates) {
			const seen = /* @__PURE__ */ new Set();
			const result = [];
			for (const raw of candidates) {
				const trimmed = raw.trim();
				if (!trimmed || !URL.canParse(trimmed)) continue;
				const key = new URL(trimmed).href;
				if (seen.has(key)) continue;
				seen.add(key);
				result.push(trimmed);
			}
			return result;
		}
		/**
		* Quick configuration selects the index of the market in use when that market publishes one, and otherwise
		* (no market enabled, or 1024Store) the `dshmarket` index for the current region.
		*/
		function quickConfigurationUrl(resolution, runtime) {
			return resolution.enabled && OFFICIAL_CONFIGURABLE_MARKET_SOURCES.some((item) => item.key === resolution.marketKey) ? resolution.syncUrl : resolveMarketSourceByKey("dshmarket", runtime).syncUrl;
		}
		/**
		* Build the deduplicated list of index URLs for "Quick configuration" (`pluginMarket.setIndexes`): the selected source
		* first, then the default source of every official-configurable market, followed by any existing user URLs.
		*/
		function orderedMarketSourceUrls(resolution, existingUrls = [], runtime = {}) {
			const defaultUrls = OFFICIAL_CONFIGURABLE_MARKET_SOURCES.map((item) => item.key === resolution.marketKey ? resolution.syncUrl : resolveMarketSourceByKey(item.key, runtime).syncUrl);
			return deduplicateUrls([
				quickConfigurationUrl(resolution, runtime),
				...defaultUrls,
				...existingUrls
			]);
		}
		//#endregion
		//#region src/client/market-toggle/official-index.ts
		var PREFETCH_WAIT_TIMEOUT_MS = 2500;
		/**
		* Preload configured market index URLs into the Host `PluginMarket` cache so their titles
		* are immediately available in the Discover source dropdown without selecting each source first.
		*/
		async function prefetchMarketIndexes(pluginMarket, urls, timeoutMs = PREFETCH_WAIT_TIMEOUT_MS) {
			if (typeof pluginMarket.search !== "function" || urls.length === 0) return;
			const preloadAll = Promise.allSettled(urls.map((url) => pluginMarket.search(url, {
				sort: { kind: "index" },
				offset: 0,
				limit: 1
			})));
			if (timeoutMs <= 0) {
				await preloadAll;
				return;
			}
			let timer;
			try {
				await Promise.race([preloadAll, new Promise((resolve) => {
					timer = setTimeout(resolve, timeoutMs);
				})]);
			} finally {
				if (timer !== void 0) clearTimeout(timer);
			}
		}
		async function applyOfficialIndexes(remote, syncedUrl, configuredUrls, existingUrls, officialBundleEnabled) {
			let application = "applied";
			if (!officialBundleEnabled) {
				const enableResult = await remote.pluginManager.setBundleEnabled(OFFICIAL_MARKET, true);
				if (!enableResult.ok) throw new Error(enableResult.error.message);
				application = enableResult.value.application;
				if (application === "failed" || application === "cancelled") throw new Error(enableResult.value.error?.diagnostic ?? `Could not enable the official "${OFFICIAL_PLUGIN_INDEX.title.en}".`);
			}
			if (existingUrls.length > 0 && existingUrls[0] !== syncedUrl) {
				const primeResult = await remote.pluginMarket.setIndexes([syncedUrl]);
				if (!primeResult.ok) throw new Error(primeResult.error.message);
			}
			const saveResult = await remote.pluginMarket.setIndexes(configuredUrls);
			if (!saveResult.ok) throw new Error(saveResult.error.message);
			await prefetchMarketIndexes(remote.pluginMarket, configuredUrls);
			return {
				application,
				syncedUrl,
				configuredUrls
			};
		}
		/**
		* Quick-configure the default source of every official-configurable built-in market into the official plugin index
		* bundle (`@deepseek-ai/dsh-experimental-plugin-market-bundle`), selecting the source of the market in use as the active index.
		*/
		async function importMarketSourcesToOfficial(remote, resolution, officialBundleEnabled, runtime = {}) {
			const existingResult = await remote.pluginMarket.listIndexes();
			const existingUrls = existingResult.ok ? existingResult.value.map((item) => item.url) : [];
			const configuredUrls = orderedMarketSourceUrls(resolution, existingUrls, runtime);
			return await applyOfficialIndexes(remote, quickConfigurationUrl(resolution, runtime), configuredUrls, existingUrls, officialBundleEnabled);
		}
		/**
		* Enable the official plugin index bundle (`@deepseek-ai/dsh-experimental-plugin-market-bundle`),
		* configure the `format: 1` sources of a single built-in market, and select its default source as the active index.
		*/
		async function configureSingleMarketToOfficial(remote, marketKey, runtime, officialBundleEnabled) {
			const target = resolveMarketSourceByKey(marketKey, runtime);
			const marketDef = OFFICIAL_CONFIGURABLE_MARKET_SOURCES.find((item) => item.key === marketKey);
			const marketUrls = marketDef ? marketDef.sources.map((source) => source.url) : [];
			const existingResult = await remote.pluginMarket.listIndexes();
			const existingUrls = existingResult.ok ? existingResult.value.map((item) => item.url) : [];
			const configuredUrls = deduplicateUrls([
				target.syncUrl,
				...marketUrls,
				...existingUrls
			]);
			return await applyOfficialIndexes(remote, target.syncUrl, configuredUrls, existingUrls, officialBundleEnabled);
		}
		/**
		* Remove all configured sources belonging to a single built-in market from the official plugin index bundle.
		*/
		async function removeMarketSourcesFromOfficial(remote, marketKey) {
			const marketDef = BUILT_IN_MARKET_SOURCES.find((item) => item.key === marketKey);
			const urlsToRemove = new Set(marketDef ? marketDef.sources.map((source) => source.url) : []);
			const existingResult = await remote.pluginMarket.listIndexes();
			const remainingUrls = (existingResult.ok ? existingResult.value.map((item) => item.url) : []).filter((url) => !urlsToRemove.has(url));
			const saveResult = await remote.pluginMarket.setIndexes(remainingUrls);
			if (!saveResult.ok) throw new Error(saveResult.error.message);
			return remainingUrls;
		}
		/**
		* Configure or unconfigure a specific sub-source endpoint URL in the official plugin index bundle.
		*/
		async function toggleMarketEndpointInOfficial(remote, endpointUrl, enable, officialBundleEnabled) {
			const existingResult = await remote.pluginMarket.listIndexes();
			const existingUrls = existingResult.ok ? existingResult.value.map((item) => item.url) : [];
			if (!enable) {
				const remainingUrls = existingUrls.filter((url) => url !== endpointUrl);
				const saveResult = await remote.pluginMarket.setIndexes(remainingUrls);
				if (!saveResult.ok) throw new Error(saveResult.error.message);
				return {
					application: "applied",
					syncedUrl: remainingUrls[0] ?? "",
					configuredUrls: remainingUrls
				};
			}
			return await applyOfficialIndexes(remote, endpointUrl, deduplicateUrls([endpointUrl, ...existingUrls]), existingUrls, officialBundleEnabled);
		}
		//#endregion
		//#region src/client/market-toggle.ts
		/** Map the Plugins-page switch and source configuration to official bundle-manager and plugin-market operations. */
		function editable(row) {
			return row.readOnlyReason === void 0 && row.error === void 0;
		}
		/** Disabling both handles older Profiles with two selected markets; enabling prefers the last choice. */
		function marketToggleTargets(rows, preferred, enable) {
			const markets = rows.filter((row) => row.name === "dsh-community-market" || row.name === "dshmarket");
			if (!enable) {
				const active = markets.filter((row) => row.enabled);
				return active.every(editable) ? active.map((row) => row.name) : [];
			}
			const preferredRow = markets.find((row) => row.name === preferred && editable(row));
			const fallback = markets.find((row) => editable(row));
			return preferredRow ? [preferredRow.name] : fallback ? [fallback.name] : [];
		}
		//#endregion
		//#region src/launch-presets.ts
		/** Host route reading (GET) and applying (POST `{ row, preset }`) the launch choices. */
		var LAUNCH_PRESETS_ROUTE = "/api/desktop-next/launch-presets";
		//#endregion
		//#region src/client/launch-presets.tsx
		/** Launch choices on the official Plugins page: one configuration page per bundle row, applied by the Host. */
		/** How soon after a row's page closes its bundle's page must open again to count as returning from it. */
		var RETURN_WINDOW_MS = 1e3;
		/**
		* Per client: where each bundle page was last scrolled, and which bundle's row page closed last. The official page
		* keeps one scroll container for every view, so the short row page clamps it; returning restores the position.
		*/
		var scrollPositions = /* @__PURE__ */ new WeakMap();
		var closedRowPages = /* @__PURE__ */ new WeakMap();
		/**
		* Give each row a configure control on its bundle's page, opening the row's launch choices, and tag the row in the
		* page's component list and on its own page with what it runs. Returning from a row's page restores where its
		* bundle's page was scrolled.
		* @param ctx - client context with the Plugins page slots and the Remote.
		* @param bundle - the rows and their choices.
		*/
		function registerLaunchPresets(ctx, bundle) {
			ctx.slots.inject("plugins.row.config", () => {
				const disposers = bundle.rows.map((row) => ctx.slots.register({
					name: "plugins.row.config",
					key: `${bundle.bundle}#${row.id}`,
					locale: "desktop-next",
					inject: () => ({
						context: ctx,
						bundle: bundle.bundle,
						row
					})
				}, LaunchPresetPage));
				return () => {
					for (const dispose of disposers) dispose();
				};
			});
			ctx.slots.inject("plugins.detail.badge", () => ctx.slots.register({
				name: "plugins.detail.badge",
				id: "desktop-next-launch-presets",
				inject: () => ({ bundle })
			}, LaunchPresetRowTag));
			ctx.slots.inject("plugins.detail.section", () => ctx.slots.register({
				name: "plugins.detail.section",
				id: "desktop-next-launch-presets",
				inject: () => ({
					context: ctx,
					bundle
				})
			}, BundlePageAdditions));
		}
		/** The row page's tag naming what the row runs. */
		function LaunchPresetRowTag({ subject, bundle }) {
			if (subject.kind !== "row" || subject.pkg.name !== bundle.bundle) return null;
			const row = bundle.rows.find((item) => item.id === subject.row.rowId);
			return row === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
				className: "dshNextPluginStatusTag",
				tone: "info",
				children: row.tag
			});
		}
		/** A value as a quoted CSS string. */
		function cssString(value) {
			return `"${value.replace(/[\\"]/gu, "\\$&").replace(/\n/gu, "\\A ")}"`;
		}
		/**
		* Style sheet tagging each row in the bundle page's component list, beside the row's title control, as the official
		* info tags look. The official list draws its rows itself and has no slot there; its rows carry `data-plugin-row`.
		* @param bundle - the rows and their tags.
		* @returns rules scoped to the bundle's page.
		*/
		function rowTagStyles(bundle) {
			const selector = (row) => `[data-plugin-detail=${cssString(bundle.bundle)}] [data-plugin-row$=${cssString(row.id)}] button:first-child:not([role="switch"])::after`;
			return [`${bundle.rows.map(selector).join(", ")} { display: inline-flex; align-items: center; height: 18px; margin-left: 6px; padding: 0 7px; border-radius: 999px; font-size: 10px; line-height: 1; font-weight: 500; white-space: nowrap; background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent); color: var(--dsw-alias-state-business-primary); }`, ...bundle.rows.map((row) => `${selector(row)} { content: ${cssString(row.tag)}; }`)].join("\n");
		}
		/**
		* On the bundle's page: the rows' list tags, and its scroll position, recorded while it shows and restored when it
		* opens again from one of its rows' pages.
		*/
		function BundlePageAdditions({ subject, context, bundle }) {
			const anchor = (0, react.useRef)(null);
			const name = bundle.bundle;
			const ours = subject.kind === "bundle" && subject.pkg.name === name;
			(0, react.useEffect)(() => {
				const body = ours ? anchor.current?.closest("[data-plugin-body]") : null;
				if (body === null || body === void 0) return void 0;
				let positions = scrollPositions.get(context);
				if (positions === void 0) scrollPositions.set(context, positions = /* @__PURE__ */ new Map());
				const closed = closedRowPages.get(context);
				closedRowPages.delete(context);
				const top = positions.get(name);
				const returning = closed?.bundle === name && Date.now() - closed.at < RETURN_WINDOW_MS && top !== void 0;
				positions.set(name, returning ? top : body.scrollTop);
				const frame = returning ? requestAnimationFrame(() => {
					body.scrollTop = top;
				}) : void 0;
				const record = () => {
					positions.set(name, body.scrollTop);
				};
				body.addEventListener("scroll", record, { passive: true });
				return () => {
					if (frame !== void 0) cancelAnimationFrame(frame);
					body.removeEventListener("scroll", record);
				};
			}, [
				context,
				name,
				ours
			]);
			return ours ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				ref: anchor,
				hidden: true
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: rowTagStyles(bundle) })] }) : null;
		}
		function LaunchPresetPage({ context, bundle, row, t, view }) {
			const zh = t("language") === "zh";
			if (view === "summary") return zh ? row.title.zh : row.title.en;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LaunchPresetForm, {
				context,
				bundle,
				row,
				zh
			});
		}
		/** The row's choices, staged until saved; the Host reports which one the row runs with. */
		function LaunchPresetForm({ context, bundle, row, zh }) {
			const t = (cn, en) => zh ? cn : en;
			const text = (value) => zh ? value.zh : value.en;
			(0, react.useEffect)(() => () => {
				closedRowPages.set(context, {
					bundle,
					at: Date.now()
				});
			}, [bundle, context]);
			const [state, setState] = (0, react.useState)(void 0);
			const [selected, setSelected] = (0, react.useState)(null);
			const [loading, setLoading] = (0, react.useState)(true);
			const [saving, setSaving] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const [notice, setNotice] = (0, react.useState)("");
			const [revision, refresh] = (0, react.useState)(0);
			(0, react.useEffect)(() => {
				const reload = () => {
					refresh((value) => value + 1);
				};
				const off = context.remote.$on("plugin-manager/changed", reload);
				const reset = context.on("connection/reset", reload);
				return () => {
					off();
					reset();
				};
			}, [context]);
			(0, react.useEffect)(() => {
				const controller = new AbortController();
				fetch(LAUNCH_PRESETS_ROUTE, {
					cache: "no-store",
					signal: controller.signal
				}).then(async (response) => {
					if (!response.ok) throw new Error(t("无法读取当前设置。", "Could not read the current setting."));
					const current = (await response.json()).rows?.find((item) => item.row === row.id);
					setState(current);
					setSelected((staged) => staged ?? current?.preset ?? null);
				}).catch((failure) => {
					if (!controller.signal.aborted) setError(failure instanceof Error ? failure.message : String(failure));
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				});
				return () => {
					controller.abort();
				};
			}, [
				context,
				row.id,
				revision
			]);
			const save = async () => {
				if (selected === null || saving) return;
				setSaving(true);
				setError("");
				setNotice("");
				try {
					const response = await fetch(LAUNCH_PRESETS_ROUTE, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							row: row.id,
							preset: selected
						})
					});
					const payload = await response.json();
					const current = payload.rows?.find((item) => item.row === row.id);
					if (current !== void 0) setState(current);
					if (!response.ok) throw new Error(payload.error === "inactive" ? t("这一行没有运行，开启插件和这一行后才能修改。", "This row is not running. Turn on the plugin and this row to change it.") : payload.error ?? t("无法保存设置。", "Could not save the setting."));
					setNotice(t("已保存，之后委派的任务按新设置启动。", "Saved. Tasks delegated from now on start with this setting."));
				} catch (failure) {
					setError(failure instanceof Error ? failure.message : String(failure));
				} finally {
					setSaving(false);
				}
			};
			const active = state?.active === true;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshNextLaunchPresets",
				"data-next-launch-presets": row.id,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
						className: "dshNextLaunchPresetsTitle",
						children: text(row.title)
					}),
					!loading && !active && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsHint",
						children: t("这一行没有运行，开启插件和这一行后才能修改。", "This row is not running. Turn on the plugin and this row to change it.")
					}),
					active && state.preset === null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshDesktopSettingsHint",
						children: t("这一行正在使用自定义启动参数，选择下面任一项会替换它们。", "This row runs with custom launch arguments; choosing an option below replaces them.")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshNextLaunchPresetChoices",
						role: "radiogroup",
						"aria-label": text(row.title),
						children: row.presets.map((preset) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Choice, {
							title: text(preset.title),
							body: text(preset.description),
							badge: preset.shipped === true ? t("默认", "Default") : preset.unrestricted === true ? t("不受限制", "Unrestricted") : void 0,
							selected: selected === preset.id,
							disabled: !active || saving,
							action: () => {
								setSelected(preset.id);
								setNotice("");
							}
						}, preset.id))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshNextPluginActions",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "primary",
							size: "sm",
							disabled: !active || saving || selected === null || selected === state.preset,
							onClick: () => {
								save();
							},
							children: saving ? t("正在保存…", "Saving…") : t("保存", "Save")
						})
					}),
					notice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "status",
						className: "dshDesktopSettingsHint",
						children: notice
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "dshDesktopSettingsError",
						children: error
					})
				]
			});
		}
		//#endregion
		//#region src/client/plugin-controls.tsx
		/** Desktop choices on the official Plugins overview, using its manager and existing controls. */
		var REMOTE = "@agents-anywhere/dsh-bridge-next";
		var TOKENS_ANYWHERE = "@agents-anywhere/dsh-tokens-anywhere";
		var ORGANIZE = "@agents-anywhere/dsh-organize";
		var AGENT_BRIDGE = "@agents-anywhere/dsh-agent-bridge";
		var COMPUTER_ITEM = "desktop-next-computer-use";
		/** Launch choices of the OAR provider rows, on their configuration pages. */
		var OAR_LAUNCH_PRESETS = OFFICIAL_OAR_SUBAGENTS;
		/** The Beta plugins group on the Plugins page includes OAR subagents, Environment, IM bots and on-demand sidechat. */
		var BETA_PLUGINS_GROUP = "beta";
		var BETA_PLUGIN_BUNDLES = [
			...OAR_LAUNCH_PRESETS === void 0 ? [] : [OAR_LAUNCH_PRESETS.bundle],
			...[OFFICIAL_ENVIRONMENT_BUNDLE],
			...[OFFICIAL_IM_BUNDLE],
			...Object.values(BETA_ON_DEMAND)
		];
		var bundlesCache = /* @__PURE__ */ new WeakMap();
		function getBundlesCache(context) {
			let entry = bundlesCache.get(context);
			if (!entry) {
				const official = readOfficialBundles(context);
				const community = official?.find((row) => row.name === COMMUNITY_MARKET);
				const preferredMarket = (official?.find((row) => row.name === "dshmarket"))?.enabled && !community?.enabled ? DSH_MARKET : COMMUNITY_MARKET;
				entry = {
					loaded: official !== void 0,
					bundles: official ?? [],
					preferredMarket
				};
				bundlesCache.set(context, entry);
			} else if (!entry.loaded) {
				const official = readOfficialBundles(context);
				if (official !== void 0) {
					entry.loaded = true;
					entry.bundles = official;
					const community = official.find((row) => row.name === COMMUNITY_MARKET);
					const market = official.find((row) => row.name === DSH_MARKET);
					if (market?.enabled && !community?.enabled) entry.preferredMarket = DSH_MARKET;
					else if (community?.enabled && !market?.enabled) entry.preferredMarket = COMMUNITY_MARKET;
				}
			}
			return entry;
		}
		function registerPluginControls(ctx) {
			ctx.inject([
				"remote",
				"remote.pluginManager",
				"remote.pluginMarket"
			], (inner) => {
				inner.slots.inject("plugins.overview", () => {
					const dispose = inner.slots.register({
						name: "plugins.overview",
						id: "desktop-next",
						order: 0,
						locale: "desktop-next",
						inject: () => ({ context: inner })
					}, PluginControls);
					const hidden = [
						COMMUNITY_MARKET,
						DSH_MARKET,
						REMOTE,
						TOKENS_ANYWHERE,
						ORGANIZE,
						AGENT_BRIDGE
					].map((key) => inner.slots.register({
						name: "plugins.bundle.hidden",
						key
					}, () => null));
					const group = BETA_PLUGIN_BUNDLES.length === 0 ? () => {} : inner.slots.register({
						name: "plugins.group",
						id: BETA_PLUGINS_GROUP,
						order: 0,
						label: () => inner.locale.bind("desktop-next")("language") === "zh" ? "Beta 插件" : "Beta plugins",
						locale: "desktop-next",
						inject: () => ({ bundles: BETA_PLUGIN_BUNDLES })
					}, BetaPluginsNotice);
					const item = inner.slots.register({
						name: "plugins.item",
						id: COMPUTER_ITEM,
						label: () => inner.locale.bind("desktop-next")("language") === "zh" ? "Computer Use（Next）" : "Computer Use (Next)",
						locale: "desktop-next",
						inject: () => ({ context: inner })
					}, ComputerUseItem);
					const hiddenItem = inner.slots.register({
						name: "plugins.item.hidden",
						key: COMPUTER_ITEM
					}, () => null);
					const actions = inner.slots.register({
						name: "plugins.detail.actions",
						id: COMPUTER_ITEM,
						locale: "desktop-next",
						inject: () => ({ context: inner })
					}, ComputerUseActions);
					return () => {
						group();
						actions();
						hiddenItem();
						item();
						for (const off of hidden) off();
						dispose();
					};
				});
				if (OAR_LAUNCH_PRESETS !== void 0) registerLaunchPresets(inner, OAR_LAUNCH_PRESETS);
			});
		}
		/** The notice the Beta plugins page shows above its cards. */
		function BetaPluginsNotice({ t }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "dshNextBetaPluginsNotice",
				"data-next-beta-plugins-notice": true,
				children: t("language") === "zh" ? "这些插件由官方提供，请按需下载、配置和开启，目前可能还不完善" : "These plugins come from the official DeepSeek Harness releases. Download, configure and enable them as you need them; they may still be incomplete."
			});
		}
		function PluginControls({ context, t: translate, onOpenBundle, onOpenItem }) {
			const zh$1 = translate("language") === "zh";
			const t = (cn, en) => zh$1 ? cn : en;
			const desktopCopy = zh$1 ? zh : en;
			const desktopText = (key) => Object.hasOwn(desktopCopy, key) ? desktopCopy[key] : key;
			const cache = getBundlesCache(context);
			const [bundles, setBundles] = (0, react.useState)(() => cache.bundles);
			const [revision, refresh] = (0, react.useState)(0);
			const [loading, setLoading] = (0, react.useState)(() => !cache.loaded);
			const [busy, setBusy] = (0, react.useState)(false);
			const [preferredMarket, setPreferredMarket] = (0, react.useState)(() => cache.preferredMarket);
			const pending = (0, react.useRef)(false);
			const [error, setError] = (0, react.useState)("");
			const [notice, setNotice] = (0, react.useState)("");
			(0, react.useEffect)(() => {
				const reload = () => {
					refresh((value) => value + 1);
				};
				const off = context.remote.$on("plugin-manager/changed", reload);
				const reset = context.on("connection/reset", reload);
				window.addEventListener("focus", reload);
				return () => {
					off();
					reset();
					window.removeEventListener("focus", reload);
				};
			}, [context]);
			(0, react.useEffect)(() => {
				let disposed = false;
				if (!cache.loaded) setLoading(true);
				listPluginBundles(context.remote.pluginManager).then((result) => {
					if (disposed) return;
					if (!result.ok) throw new Error(result.error.message);
					cache.bundles = result.value;
					cache.loaded = true;
					setBundles(result.value);
				}).catch((failure) => {
					if (!disposed) {
						if (!cache.loaded) setBundles([]);
						setError(String(failure));
					}
				}).finally(() => {
					if (!disposed) setLoading(false);
				});
				return () => {
					disposed = true;
				};
			}, [
				cache,
				context,
				revision
			]);
			const community = bundles.find((row) => row.name === COMMUNITY_MARKET);
			const market = bundles.find((row) => row.name === DSH_MARKET);
			const remoteRow = bundles.find((row) => row.name === REMOTE);
			const tokensRow = bundles.find((row) => row.name === TOKENS_ANYWHERE);
			const organizeRow = bundles.find((row) => row.name === ORGANIZE);
			const agentBridgeRow = bundles.find((row) => row.name === AGENT_BRIDGE);
			(0, react.useEffect)(() => {
				if (community?.enabled && !market?.enabled) {
					cache.preferredMarket = COMMUNITY_MARKET;
					setPreferredMarket(COMMUNITY_MARKET);
				}
				if (market?.enabled && !community?.enabled) {
					cache.preferredMarket = DSH_MARKET;
					setPreferredMarket(DSH_MARKET);
				}
			}, [
				cache,
				community?.enabled,
				market?.enabled
			]);
			const change = async (names, enabled) => {
				if (pending.current || loading) return;
				pending.current = true;
				setBusy(true);
				setError("");
				setNotice("");
				try {
					for (const name of names) {
						const result = await context.remote.pluginManager.setBundleEnabled(name, enabled);
						if (!result.ok) throw new Error(result.error.message);
						const change = result.value;
						if (change.application === "failed" || change.application === "cancelled") throw new Error(change.error?.diagnostic ?? t("无法更改插件状态。", "Could not change the plugin state."));
						if (change.application === "restart-required") setNotice(t("已保存，请重启后台服务以应用。", "Saved. Restart the background service to apply."));
						if (change.application === "overridden") setNotice(t("已保存，但当前配置覆盖了此选择。", "Saved, but another configuration overrides this choice."));
						if (enabled && (name === "dsh-community-market" || name === "dshmarket")) {
							cache.preferredMarket = name;
							setPreferredMarket(name);
						}
					}
				} catch (failure) {
					setError(failure instanceof Error ? failure.message : String(failure));
				} finally {
					pending.current = false;
					setBusy(false);
					refresh((value) => value + 1);
				}
			};
			const bothMarkets = community?.enabled === true && market?.enabled === true;
			const locked = (row) => loading || busy || !row || row.readOnlyReason !== void 0 || row.error !== void 0;
			const activeMarkets = [community, market].flatMap((row) => row?.enabled === true ? [row] : []);
			const marketToggleLocked = loading || busy || marketToggleTargets(bundles, preferredMarket, activeMarkets.length === 0).length === 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshNextPluginControls",
				"data-next-plugin-controls": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "dshDesktopSettingsGroup",
						"data-next-markets": true,
						"aria-labelledby": "next-market-title",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshNextMarketHeader",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									id: "next-market-title",
									children: desktopText("marketTitle")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "dshDesktopSettingsGroupIntro",
									children: desktopText("marketIntro")
								})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshNextPluginActions",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarketSourcesButton, {
										context,
										bundles,
										preferredMarket,
										zh: zh$1,
										disabled: loading || busy,
										onChanged: () => {
											refresh((value) => value + 1);
										}
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
										label: t("启用插件市场", "Enable plugin market"),
										checked: activeMarkets.length > 0,
										disabled: marketToggleLocked,
										onChange: (enabled) => {
											change(marketToggleTargets(bundles, preferredMarket, enabled), enabled);
										}
									})]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dshNextMarketChoices",
								role: "radiogroup",
								"aria-labelledby": "next-market-title",
								children: MARKET_OPTIONS.filter((option) => option.id !== "disabled").map((option) => {
									const isCommunity = option.id === "community-market";
									const row = isCommunity ? community : market;
									return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Choice, {
										title: marketTitle(option, desktopText),
										body: marketBody(option, desktopText),
										badge: isCommunity ? desktopText("beta") : void 0,
										selected: row?.enabled === true && !bothMarkets,
										disabled: locked(row),
										action: () => {
											change([isCommunity ? COMMUNITY_MARKET : DSH_MARKET], true);
										}
									}, option.id);
								})
							}),
							bothMarkets && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								role: "status",
								className: "dshDesktopSettingsHint",
								children: t("当前两个市场均已开启，请选择保留其中一个。", "Both markets are currently enabled. Choose which one to keep.")
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshNextPluginSections",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PluginCard, {
								title: t("远程控制", "Remote Control"),
								description: remoteDescription(t),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BundleArtwork, {
									src: remoteRow?.meta?.icon,
									fallback: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RemoteControlPluginArtwork, { size: 36 })
								}, remoteRow?.meta?.icon),
								onOpen: () => {
									onOpenBundle(REMOTE);
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RemoteControlSettings, {
									context,
									t,
									row: remoteRow,
									loading,
									onChanged: () => {
										refresh((value) => value + 1);
									}
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PluginCard, {
								title: "Tokens Anywhere",
								description: tokensAnywhereDescription(t),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BundleArtwork, {
									src: tokensRow?.meta?.icon,
									fallback: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokensAnywherePluginArtwork, { size: 36 })
								}, tokensRow?.meta?.icon),
								onOpen: () => {
									onOpenBundle(TOKENS_ANYWHERE);
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokensAnywhereSettings, {
									context,
									t,
									row: tokensRow,
									loading,
									onOpen: () => {
										onOpenBundle(TOKENS_ANYWHERE);
									},
									onChanged: () => {
										refresh((value) => value + 1);
									}
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PluginCard, {
								title: t("Computer Use（Next）", "Computer Use (Next)"),
								description: computerDescription(t),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComputerUsePluginArtwork, { size: 36 }),
								onOpen: () => {
									onOpenItem(COMPUTER_ITEM);
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComputerUseSettings, {
									context,
									zh: zh$1
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PluginCard, {
								title: t("插件整理", "Plugin Organize"),
								description: organizeDescription(t),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BundleArtwork, {
									src: organizeRow?.meta?.icon,
									fallback: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OrganizePluginArtwork, { size: 36 })
								}, organizeRow?.meta?.icon),
								onOpen: () => {
									onOpenBundle(ORGANIZE);
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OrganizeSettings, {
									context,
									t,
									row: organizeRow,
									loading,
									onChanged: () => {
										refresh((value) => value + 1);
									}
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PluginCard, {
								title: t("Agent 接入", "Agent Bridge"),
								description: agentBridgeDescription(t),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BundleArtwork, {
									src: agentBridgeRow?.meta?.icon,
									fallback: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AgentBridgePluginArtwork, { size: 36 })
								}, agentBridgeRow?.meta?.icon),
								onOpen: () => {
									onOpenBundle(AGENT_BRIDGE);
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AgentBridgeSettings, {
									context,
									t,
									row: agentBridgeRow,
									loading,
									onOpen: () => {
										onOpenBundle(AGENT_BRIDGE);
									},
									onChanged: () => {
										refresh((value) => value + 1);
									}
								})
							})
						]
					}),
					notice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "status",
						className: "dshDesktopSettingsHint",
						children: notice
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						role: "alert",
						className: "dshDesktopSettingsError",
						children: [
							error,
							" ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								size: "sm",
								disabled: loading || busy,
								onClick: () => {
									setError("");
									refresh((value) => value + 1);
								},
								children: t("重试", "Retry")
							})
						]
					})
				]
			});
		}
		function MarketSourcesButton({ context, bundles, preferredMarket, zh, disabled, onChanged }) {
			const [open, setOpen] = (0, react.useState)(false);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "outline",
				size: "sm",
				disabled,
				onClick: () => {
					setOpen(true);
				},
				children: zh ? "来源配置" : "Source configuration"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MarketSourcesDialog, {
				open,
				onClose: () => {
					setOpen(false);
				},
				context,
				bundles,
				preferredMarket,
				zh,
				onChanged
			})] });
		}
		function MarketSourcesDialog({ open, onClose, context, bundles, preferredMarket, zh, onChanged }) {
			const t = (cn, en) => zh ? cn : en;
			const [runtime, setRuntime] = (0, react.useState)({});
			const [configuredUrls, setConfiguredUrls] = (0, react.useState)([]);
			const [busyKeys, setBusyKeys] = (0, react.useState)([]);
			const pendingKeys = (0, react.useRef)(/* @__PURE__ */ new Set());
			const operations = (0, react.useRef)(Promise.resolve());
			const [error, setError] = (0, react.useState)("");
			const [revision, refresh] = (0, react.useState)(0);
			const busy = (key) => busyKeys.includes(key);
			const communityEnabled = bundles.find((row) => row.name === COMMUNITY_MARKET)?.enabled === true;
			const dshMarketEnabled = bundles.find((row) => row.name === DSH_MARKET)?.enabled === true;
			const officialRow = bundles.find((row) => row.name === OFFICIAL_MARKET);
			const officialEnabled = officialRow?.enabled === true;
			const officialLocked = officialRow !== void 0 && (officialRow.readOnlyReason !== void 0 || officialRow.error !== void 0);
			(0, react.useEffect)(() => {
				if (!open) return void 0;
				const reload = () => {
					refresh((value) => value + 1);
				};
				const offMarket = context.remote.$on("plugin-market/changed", reload);
				const offManager = context.remote.$on("plugin-manager/changed", reload);
				return () => {
					offMarket();
					offManager();
				};
			}, [context, open]);
			(0, react.useEffect)(() => {
				if (!open) return void 0;
				let disposed = false;
				const controller = new AbortController();
				const loadRuntime = async () => {
					const nextRuntime = {};
					if (communityEnabled) try {
						nextRuntime.communitySources = (await readMarketState(controller.signal)).sources;
					} catch {}
					if (dshMarketEnabled) {
						const region = await readDshMarketRegion(controller.signal);
						if (region !== void 0) nextRuntime.dshMarketRegion = region;
					}
					if (!disposed) setRuntime(nextRuntime);
					if (officialEnabled) {
						const indexes = await context.remote.pluginMarket.listIndexes();
						if (!disposed) setConfiguredUrls(indexes.ok ? indexes.value.map((item) => item.url) : []);
					} else if (!disposed) setConfiguredUrls([]);
				};
				loadRuntime();
				return () => {
					disposed = true;
					controller.abort();
				};
			}, [
				open,
				communityEnabled,
				dshMarketEnabled,
				officialEnabled,
				context,
				revision
			]);
			const resolution = resolveActiveMarketSource(bundles, preferredMarket, runtime);
			const activeMarketDef = BUILT_IN_MARKET_SOURCES.find((item) => item.key === resolution.marketKey) ?? BUILT_IN_MARKET_SOURCES[0];
			const configuredSet = new Set(configuredUrls);
			/**
			* Mark only the clicked control busy. Operations still run one at a time: each reads the configured index list and
			* writes it back whole, so two running together would drop one of the changes.
			*/
			const run = (key, operation) => {
				if (pendingKeys.current.has(key)) return;
				pendingKeys.current.add(key);
				setBusyKeys([...pendingKeys.current]);
				setError("");
				operations.current = operations.current.then(operation).catch((failure) => {
					setError(failure instanceof Error ? failure.message : String(failure));
				}).finally(() => {
					pendingKeys.current.delete(key);
					setBusyKeys([...pendingKeys.current]);
					refresh((value) => value + 1);
				});
			};
			const handleToggleOfficialMarket = (enabled) => {
				run("official-toggle", async () => {
					const result = await context.remote.pluginManager.setBundleEnabled(OFFICIAL_MARKET, enabled);
					if (!result.ok) throw new Error(result.error.message);
					const change = result.value;
					if (change.application === "failed" || change.application === "cancelled") throw new Error(change.error?.diagnostic ?? t("无法更改插件状态。", "Could not change the plugin state."));
					if (!enabled) setConfiguredUrls([]);
					onChanged();
				});
			};
			const handleImport = () => {
				run("all", async () => {
					const result = await importMarketSourcesToOfficial(context.remote, resolution, officialEnabled, runtime);
					setConfiguredUrls([...result.configuredUrls]);
					reloadDiscoverIndexesIfMounted(context);
					onChanged();
				});
			};
			const handleConfigureSingle = (marketKey, currentlyConfigured) => {
				run(marketKey, async () => {
					if (currentlyConfigured) {
						const nextUrls = await removeMarketSourcesFromOfficial(context.remote, marketKey);
						setConfiguredUrls([...nextUrls]);
						onChanged();
					} else {
						const result = await configureSingleMarketToOfficial(context.remote, marketKey, runtime, officialEnabled);
						setConfiguredUrls([...result.configuredUrls]);
						reloadDiscoverIndexesIfMounted(context);
						onChanged();
					}
				});
			};
			const handleToggleEndpoint = (endpointUrl, enable) => {
				run(endpointUrl, async () => {
					const result = await toggleMarketEndpointInOfficial(context.remote, endpointUrl, enable, officialEnabled);
					setConfiguredUrls([...result.configuredUrls]);
					if (enable) reloadDiscoverIndexesIfMounted(context);
					onChanged();
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
				open,
				onClose,
				title: t("来源配置", "Source configuration"),
				closeLabel: t("关闭", "Close"),
				className: "dshNextPermissionsDialog",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshNextPermissionList",
					"data-next-market-sources-dialog": true,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshNextMarketSourceNotice",
							role: "note",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshNextMarketSourceNoticeCopy",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconWarningOutlineRegular, {
									size: 14,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(`“快速配置”会自动开启官方的“${OFFICIAL_PLUGIN_INDEX.title.zh}”插件，配置下方各插件市场的默认源，并选中当前所用插件市场对应的源；未开启插件市场或其没有对应源时，选中 dsh-market 默认源。`, `"Quick configuration" automatically enables the official "${OFFICIAL_PLUGIN_INDEX.title.en}" plugin, configures the default source of each plugin market below, and selects the source of the plugin market you use; when no plugin market is enabled or it has no adapted source, the dsh-market default source is selected.`) })]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "primary",
								size: "sm",
								disabled: busy("all"),
								onClick: () => {
									handleImport();
								},
								children: busy("all") ? t("正在配置…", "Configuring…") : t("快速配置", "Quick configuration")
							})]
						}),
						error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "dshDesktopSettingsError",
							children: error
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshNextPermissionRow",
							role: "group",
							"aria-label": t("当前插件市场状态", "Current plugin market status"),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshNextPermissionCopy",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshNextMarketSourceTitle",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("当前使用的插件市场", "Currently active plugin market") }),
										resolution.enabled && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, { children: zh ? activeMarketDef.title.zh : activeMarketDef.title.en }),
										resolution.enabled && activeMarketDef.bundle === "dsh-community-market" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, { children: "Beta" }),
										officialEnabled && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
											tone: "info",
											children: t(`官方${OFFICIAL_PLUGIN_INDEX.title.zh}`, `${OFFICIAL_PLUGIN_INDEX.title.en} (official)`)
										})
									]
								}), officialEnabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "dshNextPermissionStatus",
									role: "status",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.StateDot, { state: "done" }), t(`已开启官方“${OFFICIAL_PLUGIN_INDEX.title.zh}”插件（已配置 ${String(configuredUrls.length)} 个索引源）`, `Official "${OFFICIAL_PLUGIN_INDEX.title.en}" plugin enabled (${String(configuredUrls.length)} index sources configured)`)]
								}) : !resolution.enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "dshDesktopSettingsHint",
									children: t("当前没有配置插件市场", "No plugin market is currently configured")
								}) : null]
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshNextPermissionRow",
							role: "group",
							"aria-label": t(`官方${OFFICIAL_PLUGIN_INDEX.title.zh}配置`, `Official "${OFFICIAL_PLUGIN_INDEX.title.en}" configuration`),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dshNextPermissionCopy",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshNextMarketSourceHeaderMain",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "dshNextMarketSourceTitle",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t(OFFICIAL_PLUGIN_INDEX.title.zh, OFFICIAL_PLUGIN_INDEX.title.en) }),
												officialRow?.version && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, { children: `v${officialRow.version}` }),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
													tone: "info",
													children: t("实验性", "Experimental")
												})
											]
										}),
										officialEnabled && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
											className: "dshNextMarketSourceUrl",
											children: "@deepseek-ai/dsh-experimental-plugin-market-bundle"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "dshDesktopSettingsHint",
											children: officialEnabled ? t(OFFICIAL_PLUGIN_INDEX.description.zh, OFFICIAL_PLUGIN_INDEX.description.en) : t(`开启右侧开关或点击上方“快速配置”以启用官方“${OFFICIAL_PLUGIN_INDEX.title.zh}”，启用后可在下方配置与管理内置插件源。`, `Turn on the switch on the right or click "Quick configuration" above to enable the official "${OFFICIAL_PLUGIN_INDEX.title.en}" and manage built-in sources below.`)
										})
									]
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dshNextPluginActions",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
									label: t(`启用官方${OFFICIAL_PLUGIN_INDEX.title.zh}`, `Enable the official "${OFFICIAL_PLUGIN_INDEX.title.en}"`),
									checked: officialEnabled,
									disabled: busy("official-toggle") || officialLocked,
									onChange: (enabled) => {
										handleToggleOfficialMarket(enabled);
									}
								})
							})]
						}),
						officialEnabled && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshNextMarketSourceSectionHeader",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dshNextMarketSourceHeaderMain",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t(`可供官方“${OFFICIAL_PLUGIN_INDEX.title.zh}”配置的插件源`, `Plugin sources available for the official "${OFFICIAL_PLUGIN_INDEX.title.en}"`) })
							})
						}),
						officialEnabled && OFFICIAL_CONFIGURABLE_MARKET_SOURCES.map((marketDef) => {
							const isCurrentMarket = resolution.enabled && resolution.marketKey === marketDef.key;
							const isMarketConfigured = marketDef.sources.some((source) => configuredSet.has(source.url));
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dshNextPermissionRow",
								role: "group",
								"aria-label": zh ? marketDef.title.zh : marketDef.title.en,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshNextPermissionCopy",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshNextMarketSourceHeader",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "dshNextMarketSourceHeaderMain",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "dshNextMarketSourceTitle",
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: zh ? marketDef.title.zh : marketDef.title.en }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, { children: marketDef.bundle === "dsh-community-market" ? t("社区插件市场", "Community Market") : t("dsh-market", "dsh-market") }),
													marketDef.bundle === "dsh-community-market" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, { children: "Beta" }),
													isCurrentMarket && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
														tone: "info",
														children: t("当前使用", "In use")
													}),
													isMarketConfigured && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
														tone: "success",
														children: t("已配置", "Configured")
													})
												]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
												className: "dshDesktopSettingsHint",
												children: zh ? marketDef.description.zh : marketDef.description.en
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "dshNextPluginActions",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
												variant: "outline",
												size: "sm",
												disabled: busy(marketDef.key),
												className: isMarketConfigured ? "dshNextMarketRemoveBtn" : void 0,
												onClick: () => {
													handleConfigureSingle(marketDef.key, isMarketConfigured);
												},
												children: busy(marketDef.key) ? t("正在处理…", "Processing…") : isMarketConfigured ? t("重置", "Reset") : t("添加", "Add")
											})
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "dshNextMarketSourceEndpoints",
										children: marketDef.sources.map((source) => {
											const isConfigured = configuredSet.has(source.url);
											return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "dshNextMarketSourceItem",
												"data-market-source-url": source.url,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: "dshNextMarketSourceItemMain",
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														className: "dshNextMarketSourceTitle",
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: zh ? source.label.zh : source.label.en }), isConfigured && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
															tone: "success",
															children: t("已配置", "Configured")
														})]
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
														className: "dshNextMarketSourceUrl",
														children: source.url
													})]
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
													variant: "outline",
													size: "sm",
													disabled: busy(source.url),
													className: isConfigured ? "dshNextMarketRemoveBtn" : void 0,
													onClick: () => {
														handleToggleEndpoint(source.url, !isConfigured);
													},
													children: busy(source.url) ? t("正在处理…", "Processing…") : isConfigured ? t("删除配置", "Remove configuration") : t("配置此源", "Configure source")
												})]
											}, source.url);
										})
									})]
								})
							}, marketDef.key);
						})
					]
				})
			});
		}
		var remoteDescription = (t) => t("通过 Agents Anywhere 从手机或其他设备连接。启用后，在侧边栏的“远程控制”中完成配对。", "Connect from your phone or another device with Agents Anywhere. After enabling, pair it from Remote Control in the sidebar.");
		var tokensAnywhereDescription = (t) => t("登录 Tokens Anywhere 账户，自动配置模型，查看余额和用量。", "Sign in to your Tokens Anywhere account to get its models set up and see your balance and usage.");
		var computerDescription = (t) => t("让 AI 查看屏幕、操作鼠标和键盘，支持 macOS、Windows 和 Linux。截图理解需要支持图片输入的模型。", "Let AI view the screen and control the mouse and keyboard on macOS, Windows and Linux. Understanding screenshots requires a model with image input.");
		var organizeDescription = (t) => t("在插件页添加“整理”标签页，支持自定义分类、拖拽归类排序与一键启停。", "Adds an Organize tab to Plugins with custom categories, drag-and-drop grouping, and quick toggles.");
		var agentBridgeDescription = (t) => t("通过 ACP 与原生 AAP v0.1 协议，让外部应用、脚本和 Agents Anywhere 共用 DSH 会话、模型与工具。", "Connect external apps, scripts and Agents Anywhere to DSH sessions, models and tools over ACP and native AAP v0.1.");
		function BundleArtwork({ src, fallback, size = 36 }) {
			const [failedSource, setFailedSource] = (0, react.useState)();
			return src === void 0 || src === failedSource ? fallback : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
				className: "dshNextPluginIconImage",
				src,
				width: size,
				height: size,
				alt: "",
				onError: () => {
					setFailedSource(src);
				}
			});
		}
		function RemoteControlPluginArtwork({ size }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 36 36",
				fill: "none",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M18 6.5C20.6 6.5 22.1 7.6 22.1 10.2V16.9A2.8 2.8 0 0 0 24.9 19.7H29.374A11.5 11.5 0 1 1 18 6.5Z",
						fill: "url(#dsh-remote-control-overview-body)",
						fillOpacity: "0.85"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M23.7 10.3L28.9 18.1H24.9A1.2 1.2 0 0 1 23.7 16.9V10.3Z",
						fill: "url(#dsh-remote-control-overview-flap)"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M12.2 12.6L16.3 16L12.2 19.4",
						fill: "none",
						stroke: "#FFFFFF",
						strokeWidth: "2.3",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M15.8 21.5H20.8",
						fill: "none",
						stroke: "#FFFFFF",
						strokeWidth: "2.3",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
						id: "dsh-remote-control-overview-body",
						x1: "18",
						y1: "6.5",
						x2: "18",
						y2: "29.5",
						gradientUnits: "userSpaceOnUse",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", { stopColor: "#7AC2FF" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
							offset: "1",
							stopColor: "#4A65E8"
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
						id: "dsh-remote-control-overview-flap",
						x1: "23.7",
						y1: "10.3",
						x2: "28.9",
						y2: "18.1",
						gradientUnits: "userSpaceOnUse",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", { stopColor: "#5CE2EE" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
							offset: "1",
							stopColor: "#2BB5D6"
						})]
					})] })
				]
			});
		}
		function TokensAnywherePluginArtwork({ size }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 36 36",
				fill: "none",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M9.5 9.6L16.7 16.3L9.5 23.0",
						stroke: "url(#tokens-anywhere-overview-chevron)",
						strokeWidth: "4.5",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "14.5",
						y: "25.3",
						width: "14.3",
						height: "3.5",
						rx: "1.4",
						fill: "url(#tokens-anywhere-overview-bar)"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
						id: "tokens-anywhere-overview-chevron",
						x1: "8",
						y1: "8",
						x2: "19",
						y2: "25",
						gradientUnits: "userSpaceOnUse",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", { stopColor: "#7AC2FF" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
							offset: "1",
							stopColor: "#4A65E8"
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
						id: "tokens-anywhere-overview-bar",
						x1: "14.5",
						y1: "27",
						x2: "28.8",
						y2: "27",
						gradientUnits: "userSpaceOnUse",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", { stopColor: "#5CE2EE" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
							offset: "1",
							stopColor: "#2BB5D6"
						})]
					})] })
				]
			});
		}
		function OrganizePluginArtwork({ size }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 36 36",
				fill: "none",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("g", {
					stroke: "url(#dsh-organize-overview-grad)",
					strokeWidth: "2.1",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "7",
							y: "7",
							width: "9",
							height: "9",
							rx: "2.5",
							fill: "url(#dsh-organize-overview-grad)",
							fillOpacity: "0.18"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "20",
							y: "7",
							width: "9",
							height: "9",
							rx: "2.5"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "7",
							y: "20",
							width: "9",
							height: "9",
							rx: "2.5"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "20",
							y: "20",
							width: "9",
							height: "9",
							rx: "2.5",
							fill: "url(#dsh-organize-overview-grad)",
							fillOpacity: "0.18"
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
					id: "dsh-organize-overview-grad",
					x1: "7",
					y1: "7",
					x2: "29",
					y2: "29",
					gradientUnits: "userSpaceOnUse",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", { stopColor: "#54ECE7" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#658EFF"
					})]
				}) })]
			});
		}
		function AgentBridgePluginArtwork({ size }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 36 36",
				fill: "none",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M14.5 14.7H21.5M14.5 21.3H21.5",
						fill: "none",
						stroke: "url(#dsh-agent-bridge-overview-pins)",
						strokeWidth: "2.6",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M10.2 9H14C15.215 9 16.2 9.98497 16.2 11.2V24.8C16.2 26.015 15.215 27 14 27H10.2C7.8804 27 6 25.1196 6 22.8V13.2C6 10.8804 7.8804 9 10.2 9Z",
						fill: "url(#dsh-agent-bridge-overview-left)"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M22 9H25.8C28.1196 9 30 10.8804 30 13.2V22.8C30 25.1196 28.1196 27 25.8 27H22C20.785 27 19.8 26.015 19.8 24.8V11.2C19.8 9.98497 20.785 9 22 9Z",
						fill: "url(#dsh-agent-bridge-overview-right)"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M9.9 15.3L12.7 18L9.9 20.7",
						fill: "none",
						stroke: "#FFFFFF",
						strokeWidth: "2.1",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M26.1 15.3L23.3 18L26.1 20.7",
						fill: "none",
						stroke: "#FFFFFF",
						strokeWidth: "2.1",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("defs", { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
							id: "dsh-agent-bridge-overview-pins",
							x1: "14.5",
							y1: "18",
							x2: "21.5",
							y2: "18",
							gradientUnits: "userSpaceOnUse",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", { stopColor: "#5877EC" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
								offset: "1",
								stopColor: "#3CC8DF"
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
							id: "dsh-agent-bridge-overview-left",
							x1: "11.1",
							y1: "9",
							x2: "11.1",
							y2: "27",
							gradientUnits: "userSpaceOnUse",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", { stopColor: "#7AC2FF" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
								offset: "1",
								stopColor: "#4A65E8"
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
							id: "dsh-agent-bridge-overview-right",
							x1: "24.9",
							y1: "9",
							x2: "24.9",
							y2: "27",
							gradientUnits: "userSpaceOnUse",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", { stopColor: "#5CE2EE" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
								offset: "1",
								stopColor: "#2BB5D6"
							})]
						})
					] })
				]
			});
		}
		function ComputerUseItem({ context, t, view }) {
			const zh = t("language") === "zh";
			if (view === "summary") return computerDescription((cn, en) => zh ? cn : en);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComputerUseSettings, {
				context,
				zh,
				mode: "page"
			});
		}
		function ComputerUseActions({ context, t, subject }) {
			if (subject.kind !== "item" || subject.id !== COMPUTER_ITEM) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComputerUseSettings, {
				context,
				zh: t("language") === "zh",
				mode: "actions"
			});
		}
		function PluginCard({ title, description, icon, onOpen, children }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshNextPluginCard",
				"data-next-plugin-card": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshNextPluginIcon",
						"aria-hidden": "true",
						children: icon
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshNextPluginCardMain",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshNextPluginCardTitle",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshNextPluginCardOpen",
								"aria-label": `${title} — ${description}`,
								onClick: onOpen,
								children: title
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshNextPluginCardDescription",
							children: description
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshNextPluginCardActions",
						children
					})
				]
			});
		}
		function OrganizeSettings({ context, t, row, loading, onChanged }) {
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const [notice, setNotice] = (0, react.useState)("");
			const change = async (enabled) => {
				if (busy || loading || !row) return;
				setBusy(true);
				setError("");
				setNotice("");
				try {
					const result = await context.remote.pluginManager.setBundleEnabled(ORGANIZE, enabled);
					if (!result.ok) throw new Error(result.error.message);
					const change = result.value;
					if (change.application === "failed" || change.application === "cancelled") throw new Error(change.error?.diagnostic ?? t("无法更改插件状态。", "Could not change the plugin state."));
					if (change.application === "restart-required") setNotice(t("已保存，请重启后台服务以应用。", "Saved. Restart the background service to apply."));
					if (change.application === "overridden") setNotice(t("已保存，但当前配置覆盖了此选择。", "Saved, but another configuration overrides this choice."));
				} catch (failure) {
					setError(failure instanceof Error ? failure.message : String(failure));
				} finally {
					setBusy(false);
					onChanged();
				}
			};
			const openOrganize = () => {
				const tab = document.querySelector("button[role=\"tab\"][id$=\"-dsh-organize\"]");
				if (tab) {
					setError("");
					tab.click();
				} else setError(t("“整理”标签页尚未就绪，请稍后重试。", "Organize tab is not ready yet. Try again shortly."));
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshNextPluginDetail",
				"data-next-dsh-organize": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshNextPluginActions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							size: "sm",
							disabled: !row?.enabled || loading || busy,
							onClick: openOrganize,
							children: t("打开整理", "Open Organize")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
							label: t("启用插件整理", "Enable Plugin Organize"),
							checked: row?.enabled ?? false,
							disabled: loading || busy || !row || row.readOnlyReason !== void 0 || row.error !== void 0,
							onChange: (enabled) => {
								change(enabled);
							}
						})]
					}),
					notice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						role: "status",
						className: "dshDesktopSettingsHint",
						children: notice
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						role: "alert",
						className: "dshDesktopSettingsError",
						children: error
					})
				]
			});
		}
		function AgentBridgeSettings({ context, t, row, loading, onOpen, onChanged }) {
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const [notice, setNotice] = (0, react.useState)("");
			const change = async (enabled) => {
				if (busy || loading || !row) return;
				setBusy(true);
				setError("");
				setNotice("");
				try {
					const result = await context.remote.pluginManager.setBundleEnabled(AGENT_BRIDGE, enabled);
					if (!result.ok) throw new Error(result.error.message);
					const change = result.value;
					if (change.application === "failed" || change.application === "cancelled") throw new Error(change.error?.diagnostic ?? t("无法更改插件状态。", "Could not change the plugin state."));
					if (change.application === "restart-required") setNotice(t("已保存，请重启后台服务以应用。", "Saved. Restart the background service to apply."));
					if (change.application === "overridden") setNotice(t("已保存，但当前配置覆盖了此选择。", "Saved, but another configuration overrides this choice."));
				} catch (failure) {
					setError(failure instanceof Error ? failure.message : String(failure));
				} finally {
					setBusy(false);
					onChanged();
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshNextPluginDetail",
				"data-next-agent-bridge": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshNextPluginActions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							size: "sm",
							disabled: !row?.enabled || loading || busy,
							onClick: onOpen,
							children: t("打开配置", "Open settings")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
							label: t("启用 Agent 接入", "Enable Agent Bridge"),
							checked: row?.enabled ?? false,
							disabled: loading || busy || !row || row.readOnlyReason !== void 0 || row.error !== void 0,
							onChange: (enabled) => {
								change(enabled);
							}
						})]
					}),
					notice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						role: "status",
						className: "dshDesktopSettingsHint",
						children: notice
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						role: "alert",
						className: "dshDesktopSettingsError",
						children: error
					})
				]
			});
		}
		function TokensAnywhereSettings({ context, t, row, loading, onOpen, onChanged }) {
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const [notice, setNotice] = (0, react.useState)("");
			const change = async (enabled) => {
				if (busy || loading || !row) return;
				setBusy(true);
				setError("");
				setNotice("");
				try {
					const result = await context.remote.pluginManager.setBundleEnabled(TOKENS_ANYWHERE, enabled);
					if (!result.ok) throw new Error(result.error.message);
					const change = result.value;
					if (change.application === "failed" || change.application === "cancelled") throw new Error(change.error?.diagnostic ?? t("无法更改插件状态。", "Could not change the plugin state."));
					if (change.application === "restart-required") setNotice(t("已保存，请重启后台服务以应用。", "Saved. Restart the background service to apply."));
					if (change.application === "overridden") setNotice(t("已保存，但当前配置覆盖了此选择。", "Saved, but another configuration overrides this choice."));
				} catch (failure) {
					setError(failure instanceof Error ? failure.message : String(failure));
				} finally {
					setBusy(false);
					onChanged();
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshNextPluginDetail",
				"data-next-tokens-anywhere": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshNextPluginActions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							size: "sm",
							disabled: !row?.enabled || loading || busy,
							onClick: onOpen,
							children: t("打开配置", "Open settings")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
							label: t("启用 Tokens Anywhere", "Enable Tokens Anywhere"),
							checked: row?.enabled ?? false,
							disabled: loading || busy || !row || row.readOnlyReason !== void 0 || row.error !== void 0,
							onChange: (enabled) => {
								change(enabled);
							}
						})]
					}),
					notice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						role: "status",
						className: "dshDesktopSettingsHint",
						children: notice
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						role: "alert",
						className: "dshDesktopSettingsError",
						children: error
					})
				]
			});
		}
		function RemoteControlSettings({ context, t, row, loading, onChanged }) {
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const [notice, setNotice] = (0, react.useState)("");
			const change = async (enabled) => {
				if (busy || loading || !row) return;
				setBusy(true);
				setError("");
				setNotice("");
				try {
					const result = await context.remote.pluginManager.setBundleEnabled(REMOTE, enabled);
					if (!result.ok) throw new Error(result.error.message);
					const change = result.value;
					if (change.application === "failed" || change.application === "cancelled") throw new Error(change.error?.diagnostic ?? t("无法更改插件状态。", "Could not change the plugin state."));
					if (change.application === "restart-required") setNotice(t("已保存，请重启后台服务以应用。", "Saved. Restart the background service to apply."));
					if (change.application === "overridden") setNotice(t("已保存，但当前配置覆盖了此选择。", "Saved, but another configuration overrides this choice."));
				} catch (failure) {
					setError(failure instanceof Error ? failure.message : String(failure));
				} finally {
					setBusy(false);
					onChanged();
				}
			};
			const openPanel = () => {
				const trigger = document.querySelector("[data-slot=\"sidebar.footer.action\"] button[aria-haspopup=\"dialog\"][aria-label=\"远程控制\"], [data-slot=\"sidebar.footer.action\"] button[aria-haspopup=\"dialog\"][aria-label=\"Remote Control\"], [data-slot=\"sidebar.footer.action\"] button[aria-haspopup=\"dialog\"][aria-label=\"Mobile connection\"], [data-slot=\"sidebar.footer.action\"] button[aria-haspopup=\"dialog\"][aria-label=\"手机连接\"], [data-slot=\"sidebar.footer.action\"] button[aria-haspopup=\"dialog\"][aria-label=\"Agents Anywhere\"]");
				if (trigger) {
					setError("");
					trigger.click();
				} else setError(t("远程控制界面尚未就绪，请稍后重试。", "Remote control is not ready yet. Try again shortly."));
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshNextPluginDetail",
				"data-next-remote-control": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshNextPluginActions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							size: "sm",
							disabled: !row?.enabled || loading || busy,
							onClick: openPanel,
							children: t("打开面板", "Open panel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
							label: t("启用远程控制", "Enable remote control"),
							checked: row?.enabled ?? false,
							disabled: loading || busy || !row || row.readOnlyReason !== void 0 || row.error !== void 0,
							onChange: (enabled) => {
								change(enabled);
							}
						})]
					}),
					notice && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						role: "status",
						className: "dshDesktopSettingsHint",
						children: notice
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						role: "alert",
						className: "dshDesktopSettingsError",
						children: error
					})
				]
			});
		}
		function reloadDiscoverIndexesIfMounted(context) {
			try {
				const face = ((context.get("slots")?._core?.entries?.("plugins.tab"))?.find((item) => item.options?.id === "discover"))?.inject?.();
				if (face?.hooks?.discover?.getSnapshot?.().status !== "idle") face?.reload?.();
			} catch {}
		}
		//#endregion
		//#region src/client/plugin-controls-styles.ts
		/** Shared by the official Plugins page and the in-app permission dialog. */
		var STYLES$1 = `
/* The slot anchor uses display:contents, so the page's direct-child width does not reach this flex item. */
.dshNextPluginControls { box-sizing: border-box; width: 100%; max-width: 960px; min-width: 0; display: grid; gap: 32px; color: var(--dsw-alias-label-primary); }
.dshNextPluginControls .dshDesktopSettingsGroup { padding-top: 0; border-top: 0; gap: 12px; }
.dshNextPluginControls h3 { font-size: 14px; line-height: 22px; font-weight: 500; }
.dshNextPluginControls .dshDesktopSettingsHint,
.dshNextPluginControls .dshDesktopSettingsGroupIntro { font-size: 13px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.dshNextPluginControls .dshDesktopSettingsGroupIntro { margin-top: 4px; }
.dshNextMarketHeader { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.dshNextMarketHeader > div { min-width: 0; }
.dshNextMarketHeader > [role="switch"], .dshNextMarketHeader > .dshNextPluginActions { flex: none; flex-wrap: nowrap; }
.dshNextMarketChoices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.dshNextPluginSections { display: grid; gap: 2px; }
.dshNextPluginCard { position: relative; display: flex; align-items: center; min-width: 0; gap: 14px; margin: 0 -8px; padding: 8px; border-radius: 12px; }
.dshNextPluginCard:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dshNextPluginIcon { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 48px; height: 48px; border: .5px solid var(--dsw-alias-border-l3); border-radius: 10px; color: var(--dsw-alias-label-secondary); }
.dshNextPluginIconImage { display: block; object-fit: contain; }
.dshNextPluginCardMain { display: grid; flex: 1; min-width: 0; gap: 4px; }
/* Title row and status tag as the official Plugins cards draw them. */
.dshNextPluginCardTitle { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-width: 0; }
.dshNextPluginStatusTag { height: 18px; padding: 0 7px; font-size: 10px; line-height: 1; }
/* The Beta plugins notice opens the official More page's list, in the type of the Plugins page intro. */
.dshNextBetaPluginsNotice { margin: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.dshNextPluginCardOpen { width: max-content; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 0; border: 0; background: transparent; color: inherit; text-align: left; font: inherit; font-size: 14px; line-height: 20px; font-weight: 500; cursor: pointer; }
.dshNextPluginCardOpen::after { content: ''; position: absolute; inset: 0; border-radius: 12px; }
.dshNextPluginCardOpen:focus-visible { outline: none; }
.dshNextPluginCardOpen:focus-visible::after { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshNextPluginCardDescription { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-tertiary); font-size: 13px; line-height: 18px; }
.dshNextPluginCardActions { position: relative; z-index: 1; flex: none; }
.dshNextPluginCardActions .dshNextPluginDetail, .dshNextPluginCardActions .dshNextComputerUse { display: block; }
.dshNextPluginCardActions .dshNextPluginActions { flex-wrap: nowrap; }
.dshNextPluginDetail, .dshNextComputerUse { display: grid; gap: 12px; }
.dshNextLaunchPresets { display: grid; gap: 12px; max-width: 720px; color: var(--dsw-alias-label-primary); }
.dshNextLaunchPresets p { margin: 0; }
.dshNextLaunchPresetsTitle { margin: 0; font-size: 14px; line-height: 22px; font-weight: 500; }
.dshNextLaunchPresetChoices { display: grid; gap: 8px; }
.dshNextPluginActions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dshNextPluginCardActions [role="status"], .dshNextPluginCardActions [role="alert"] { display: block; max-width: 220px; white-space: normal; }
button.dshNextSettingsGear { width: 28px; padding: 0; }
.dshNextPluginSettingsNotice { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 16px; border: 1px solid var(--dsw-alias-border-l1); }
.dshNextPluginSettingsNotice > span { flex: 1 1 220px; }
.dshNextPluginSettingsNotice > button { flex-shrink: 0; }
.dshNextPluginControls p { margin: 0; }
.dshNextPermissionsDialog[role="dialog"] { width: min(620px, calc(100vw - 48px)); max-height: calc(100dvh - 48px); overflow: hidden; --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2); --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2); }
.dshNextPermissionsDialog[role="dialog"] > div:first-child { min-height: 0; flex: 1; overflow: hidden; }
.dshNextPermissionsDialog[role="dialog"] > div:first-child > div:last-child { min-height: 0; flex: 1; overflow-y: auto; overscroll-behavior: contain; }
.dshNextPermissionList { display: grid; gap: 0; }
.dshNextPermissionRow { display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 18px 0; border-bottom: 1px solid var(--dsw-alias-border-l1); }
.dshNextPermissionRow:last-child { border-bottom: 0; }
.dshNextPermissionCopy { flex: 1; min-width: 0; font-size: 14px; }
.dshNextPermissionRow .dshNextPluginActions { flex-shrink: 0; justify-content: flex-end; max-width: 210px; }
.dshNextPermissionStatus { display: flex; align-items: center; gap: 6px; margin-top: 8px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.dshNextComponentSection { display: flex; flex-direction: column; gap: 12px; margin-top: 12px; }
.dshNextComponentSectionHead { display: flex; align-items: baseline; gap: 10px; }
.dshNextComponentSectionTitle { margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.dshNextComponentSectionCount { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.dshNextComponentRows { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.dshNextComponentRow { padding: 12px 2px; border-bottom: .5px solid var(--dsw-alias-border-l2); }
.dshNextComponentRow:last-child { border-bottom: 0; }
.dshNextComponentRowLine { display: flex; align-items: center; gap: 16px; min-width: 0; }
.dshNextComponentRowIcon { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 40px; height: 40px; border: .5px solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-md, 8px); color: var(--dsw-alias-label-secondary); }
.dshNextComponentRowMain { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
.dshNextComponentRowId { font-size: 13.5px; line-height: 20px; font-weight: 500; color: var(--dsw-alias-label-primary); overflow-wrap: anywhere; }
.dshNextComponentRow[data-state="off"] .dshNextComponentRowId { color: var(--dsw-alias-label-secondary); }
.dshNextComponentRowModule { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); font-size: 11.5px; line-height: 16px; color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere; }
.dshNextComponentRowState { display: inline-flex; flex: none; align-items: center; gap: 6px; font-size: 12.5px; line-height: 18px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
[data-plugin-item-detail="desktop-next-computer-use"] > [data-window-drag] > div > span:first-child > svg { display: none; }
[data-plugin-item-detail="desktop-next-computer-use"] > [data-window-drag] > div > span:first-child::before { content: ''; width: 36px; height: 36px; background: no-repeat center / 36px 36px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36' fill='none'%3E%3Cg stroke='url(%23g)' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M14.9 7.93L15.73 11.01'/%3E%3Cpath d='M24.29 10.4L22.02 12.66'/%3E%3Cpath d='M8.03 14.77L11.14 15.6'/%3E%3Cpath d='M10.53 24.15L12.79 21.89'/%3E%3Cpath d='M17.38 17.23L28.01 20.53L22.74 22.7L20.61 27.86Z' fill='url(%23g)' fill-opacity='0.2'/%3E%3C/g%3E%3Cdefs%3E%3ClinearGradient id='g' x1='8' y1='8' x2='28' y2='28' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%2354ECE7'/%3E%3Cstop offset='1' stop-color='%23658EFF'/%3E%3C/linearGradient%3E%3C/defs%3E%3C/svg%3E"); }
.dshNextMarketSourceSectionHeader { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 0 6px; font-size: 14px; }
.dshNextMarketSourceSectionHeader + .dshNextPermissionRow { padding-top: 12px; }
.dshNextMarketSourceHeader { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.dshNextMarketSourceHeaderMain { display: grid; gap: 4px; flex: 1; min-width: 0; }
.dshNextMarketSourceTitle { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-width: 0; }
.dshNextMarketSourceEndpoints { display: grid; gap: 8px; margin-top: 10px; }
.dshNextMarketSourceItem { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 10px; border-radius: 8px; border: .5px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-module-platform); }
.dshNextMarketSourceItemMain { display: grid; gap: 4px; flex: 1; min-width: 0; }
.dshNextMarketSourceUrl { font-family: var(--ds-font-family-code); font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
button.dshNextMarketRemoveBtn { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); color: var(--dsw-alias-state-error-primary); }
button.dshNextMarketRemoveBtn:hover:not(:disabled) { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 16%, transparent); }
.dshNextMarketSourceNotice { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 8px; padding: 10px 12px; border-radius: var(--dsw-radius-md, 8px); background: var(--dsw-alias-state-warn-tertiary); font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.dshNextMarketSourceNoticeCopy { display: flex; align-items: flex-start; gap: 8px; flex: 1; min-width: 0; }
.dshNextMarketSourceNoticeCopy > svg { flex: none; margin-top: 2px; color: var(--dsw-alias-state-warn-primary); }
.dshNextMarketSourceNotice > button { flex: none; }
@media(max-width: 560px) { .dshNextMarketChoices { grid-template-columns: 1fr; } .dshNextPluginCard { align-items: flex-start; flex-wrap: wrap; } .dshNextPluginCardMain { flex-basis: calc(100% - 68px); } .dshNextPluginCardActions { margin-left: 62px; } .dshNextPermissionRow, .dshNextMarketSourceSectionHeader, .dshNextMarketSourceHeader, .dshNextMarketSourceItem, .dshNextMarketSourceNotice { align-items: flex-start; flex-direction: column; gap: 12px; } .dshNextPermissionRow .dshNextPluginActions { max-width: none; } }
`;
		function installPluginControlsStyles() {
			const style = document.createElement("style");
			style.dataset.plugin = "dsh-desktop-next/plugin-controls";
			style.textContent = STYLES$1;
			document.head.append(style);
			return () => style.remove();
		}
		//#endregion
		//#region src/client/sidechat-guide.tsx
		/**
		* Right-sidebar Start (guide) card for the optional `@deepseek-ai/dsh-client-ui-sidechat` plugin.
		*
		* Earlier upstream releases expose side conversations through `/side` and the Session panel section
		* without adding a guide card on the right-sidebar Start tab. While the sidechat plugin is active
		* and registers no guide entry of its own, Desktop contributes one using the plugin's own `sidechat`
		* locale copy, icon, fork Remote and tab type so users can branch a side conversation directly from
		* the right sidebar, replacing the Start tab in place when creation succeeds.
		*/
		/** Upstream tab kind registered by `@deepseek-ai/dsh-client-ui-sidechat`. */
		var SIDECHAT_KIND = "sidechat";
		/** Canonical resource prefix consumed by `@deepseek-ai/dsh-client-ui-sidechat`. */
		var SIDECHAT_ADDRESS = "dsh-resource://sidechat/session/";
		/** Companion tab-type identity that contributes the guide card without colliding with `sidechat`. */
		var SIDECHAT_GUIDE_ID = "desktop-next:sidechat-guide";
		/** Companion tab kind registered while upstream `sidechat` provides no guide entry of its own. */
		var SIDECHAT_GUIDE_KIND = "desktop-sidechat-guide";
		/** Root overlay slot identity for creation-failure toasts triggered from the guide card. */
		var SIDECHAT_GUIDE_NOTICE_ID = "desktop-next-sidechat-guide-notice";
		var FALLBACK_COPY = {
			zh: {
				"title": "侧栏对话",
				"command.description": "从当前位置分支，在右侧栏继续",
				"loading": "正在打开对话…",
				"createFailed": "无法创建侧栏对话，请稍后再试",
				"noTurn": "当前会话还没有开始的轮次",
				"subagentSource": "子智能体会话不能创建侧栏对话",
				"sideSource": "侧栏对话里不能再创建侧栏对话"
			},
			en: {
				"title": "Side conversation",
				"command.description": "Branch from the current point and continue in the right sidebar",
				"loading": "Opening conversation…",
				"createFailed": "Could not create the side conversation. Try again later.",
				"noTurn": "This session has no started turn",
				"subagentSource": "A subagent conversation cannot start a side conversation.",
				"sideSource": "A side conversation cannot start another side conversation."
			}
		};
		var STYLES = `
.dshNextSidechatGuideEntry {
  display: flex;
  gap: 14px;
  align-items: center;
  box-sizing: border-box;
  width: 380px;
  max-width: 100%;
  min-height: 56px;
  padding: 14px 20px;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  text-align: left;
  background: var(--dsw-alias-bg-layer-1);
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsl-guide-entry-radius);
  cursor: pointer;
}
@media (hover: hover) {
  .dshNextSidechatGuideEntry:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.dshNextSidechatGuideEntry:disabled {
  opacity: 0.65;
  cursor: progress;
}
.dshNextSidechatGuideIcon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  color: var(--dsw-alias-label-secondary);
}
.dshNextSidechatGuideText {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.dshNextSidechatGuideTitle {
  overflow: hidden;
  font-size: 14px;
  line-height: 1.4;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.dshNextSidechatGuideDescription {
  overflow: hidden;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 1.4;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.dshNextSidechatGuideLoading {
  margin: 0;
  padding: 20px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  line-height: 1.5;
}
`;
		function createNoticeStore() {
			let current = null;
			const listeners = /* @__PURE__ */ new Set();
			return {
				getSnapshot: () => current,
				subscribe: (listener) => {
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				},
				set: (next) => {
					current = next;
					for (const listener of [...listeners]) listener();
				}
			};
		}
		/** Increment a trailing fork number while preserving half-width or full-width parentheses. */
		function incrementedTitle(title) {
			const ascii = /^(.*?)\((\d+)\)$/u.exec(title);
			if (ascii?.[1] !== void 0 && ascii[2] !== void 0) return `${ascii[1]}(${BigInt(ascii[2]) + 1n})`;
			const fullWidth = /^(.*?)（(\d+)）$/u.exec(title);
			if (fullWidth?.[1] !== void 0 && fullWidth[2] !== void 0) return `${fullWidth[1]}（${BigInt(fullWidth[2]) + 1n}）`;
			return `${title} (1)`;
		}
		/** Number a forked side conversation after its source, skipping titles already in use. */
		function increasedForkTitle(title, taken) {
			let next = incrementedTitle(title);
			while (taken.has(next)) next = incrementedTitle(next);
			return next;
		}
		/** Read localized copy from the upstream `sidechat` namespace when present, falling back to Desktop zh/en. */
		function readSidechatCopy(locale, key) {
			const resolved = locale.bind("sidechat")(key);
			if (resolved !== key) return resolved;
			return (locale.bind("desktop-next")("language") === "zh" ? FALLBACK_COPY.zh : FALLBACK_COPY.en)[key];
		}
		/** Install styles matching `GuideBody`'s native entry capsules while the sidechat guide card is mounted. */
		function installSidechatGuideStyles() {
			if (typeof document === "undefined") return () => {};
			const style = document.createElement("style");
			style.dataset.plugin = "dsh-desktop-next/sidechat-guide";
			style.textContent = STYLES;
			document.head.append(style);
			return () => style.remove();
		}
		/** Host and Client share one tsconfig, so cast `ctx.sessions` to the Client `ISessions` contract. */
		function clientSessions(ctx) {
			return ctx.sessions;
		}
		/** Forks via `remote.sidechat.fork`, numbers the title, waits for listing, and opens in place of the Start tab. */
		var SidechatGuideControl = class {
			ctx;
			notice = createNoticeStore();
			serial = 0;
			closed = false;
			inFlight = /* @__PURE__ */ new Set();
			waiting = /* @__PURE__ */ new Set();
			constructor(ctx) {
				this.ctx = ctx;
			}
			async launch(sessionId, replaceTab) {
				if (this.closed) return false;
				const key = `${sessionId}:${replaceTab ?? ""}`;
				if (this.inFlight.has(key)) return false;
				const origin = clientSessions(this.ctx).list.getSnapshot().byId[sessionId]?.origin;
				if (origin === "subagent" || origin === "side") {
					this.notice.set({
						serial: ++this.serial,
						key: origin === "subagent" ? "subagentSource" : "sideSource"
					});
					return false;
				}
				this.inFlight.add(key);
				try {
					return await this.create(sessionId, replaceTab);
				} finally {
					this.inFlight.delete(key);
				}
			}
			dismiss() {
				this.notice.set(null);
			}
			dispose() {
				this.closed = true;
				for (const release of this.waiting) release();
				this.waiting.clear();
			}
			async create(sessionId, replaceTab) {
				const sourceTitle = clientSessions(this.ctx).list.getSnapshot().byId[sessionId]?.title;
				let result;
				try {
					const sidechatRemote = this.ctx.remote.sidechat;
					if (sidechatRemote === void 0) {
						this.notice.set({
							serial: ++this.serial,
							key: "createFailed"
						});
						return false;
					}
					result = await sidechatRemote.fork({ sessionId });
				} catch (error) {
					if (this.closed) return false;
					this.ctx.logger.error("Side conversation creation failed", error);
					this.notice.set({
						serial: ++this.serial,
						key: "createFailed"
					});
					return false;
				}
				if (this.closed) return false;
				if (result.ok) return await this.open(result.value.sessionId, sessionId, sourceTitle, replaceTab);
				const { error } = result;
				if (error.code === "session/workspace-attach-failed" && error.details?.sessionId !== void 0) {
					this.ctx.logger.error("Side conversation setup failed after creation", error);
					return await this.open(error.details.sessionId, sessionId, sourceTitle, replaceTab);
				}
				const unavailable = error.code === "session/fork-unavailable";
				this.notice.set({
					serial: ++this.serial,
					key: unavailable ? "noTurn" : "createFailed"
				});
				if (!unavailable) this.ctx.logger.error("Side conversation creation failed", error);
				return false;
			}
			async open(childId, mainSessionId, sourceTitle, replaceTab) {
				if (sourceTitle !== void 0) {
					const list = clientSessions(this.ctx).list.getSnapshot();
					const taken = new Set(list.ids.flatMap((id) => list.byId[id]?.title ?? []));
					try {
						const renamed = await this.ctx.remote.session.rename({
							sessionId: childId,
							title: increasedForkTitle(sourceTitle, taken)
						});
						if (this.closed) return false;
						if (!renamed.ok) this.ctx.logger.error("Side conversation setup failed after creation", renamed.error);
					} catch (error) {
						if (this.closed) return false;
						this.ctx.logger.error("Side conversation setup failed after creation", error);
					}
				}
				await this.listed(childId);
				if (this.closed) return false;
				this.ctx.sidebarRight.openResourceIn(mainSessionId, `${SIDECHAT_ADDRESS}${encodeURIComponent(childId)}`, {
					kind: SIDECHAT_KIND,
					...replaceTab === void 0 ? {} : { replaceTab }
				});
				return true;
			}
			listed(childId) {
				const { list } = clientSessions(this.ctx);
				if (list.getSnapshot().byId[childId] !== void 0) return Promise.resolve();
				return new Promise((resolve) => {
					const release = () => {
						unsubscribe();
						this.waiting.delete(release);
						resolve();
					};
					const unsubscribe = list.subscribe(() => {
						if (list.getSnapshot().byId[childId] !== void 0) release();
					});
					this.waiting.add(release);
				});
			}
		};
		/** Guide card on the right-sidebar Start tab, styled identically to native `EntryBox` capsules. */
		function SidechatGuideEntry({ title, description, kind, sessionId, useTabInfo, launch }) {
			const { tab } = useTabInfo();
			const [busy, setBusy] = (0, react.useState)(false);
			const alive = (0, react.useRef)(true);
			(0, react.useEffect)(() => {
				alive.current = true;
				return () => {
					alive.current = false;
				};
			}, []);
			const onClick = (0, react.useCallback)(() => {
				if (busy) return;
				setBusy(true);
				launch(sessionId, tab.id).finally(() => {
					if (alive.current) setBusy(false);
				});
			}, [
				busy,
				launch,
				sessionId,
				tab.id
			]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "dshNextSidechatGuideEntry",
				"data-sidebar-right-guide-entry": kind,
				disabled: busy,
				"aria-busy": busy || void 0,
				onClick,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dshNextSidechatGuideIcon",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCompareSplitOutlineRegular, { size: description === void 0 ? 22 : 26 })
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dshNextSidechatGuideText",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshNextSidechatGuideTitle",
						children: title
					}), description !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshNextSidechatGuideDescription",
						children: description
					})]
				})]
			});
		}
		/** Fallback tab body if `openTab('desktop-sidechat-guide')` is invoked programmatically (e.g. from a menu action). */
		function SidechatGuideLauncherTab({ sessionId, useTabInfo, launch, loadingText }) {
			const { tab } = useTabInfo();
			const started = (0, react.useRef)(false);
			(0, react.useEffect)(() => {
				if (started.current) return;
				started.current = true;
				let active = true;
				launch(sessionId, tab.id).then((opened) => {
					if (!opened && active) tab.actions.openTab("guide", { replaceTab: true });
				});
				return () => {
					active = false;
				};
			}, [
				launch,
				sessionId,
				tab.actions,
				tab.id
			]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "dshNextSidechatGuideLoading",
				role: "status",
				children: loadingText()
			});
		}
		/** Root overlay Toast matching upstream `SidechatToast` for failures triggered from the Start card. */
		function SidechatGuideToast({ useNotice, dismiss, resolveText }) {
			const notice = useNotice((value) => value);
			return notice === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
				text: resolveText(notice.key),
				onDone: dismiss
			}, notice.serial);
		}
		function mountSidechatGuide(ctx) {
			const disposeStyles = installSidechatGuideStyles();
			const control = new SidechatGuideControl(ctx);
			const disposeNotice = ctx.slots.inject("shell.overlay", () => ctx.slots.register({
				name: "shell.overlay",
				id: SIDECHAT_GUIDE_NOTICE_ID,
				inject: () => ({
					hooks: { notice: control.notice },
					dismiss: () => {
						control.dismiss();
					},
					resolveText: (key) => readSidechatCopy(ctx.locale, key)
				})
			}, SidechatGuideToast));
			const disposeEntry = ctx.slots.inject("sidebar.right.tab.guide.entry", () => ctx.slots.register({
				name: "sidebar.right.tab.guide.entry",
				key: SIDECHAT_GUIDE_ID,
				inject: () => ({ launch: (sessionId, replaceTab) => control.launch(sessionId, replaceTab) })
			}, SidechatGuideEntry));
			const disposeTab = ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
				name: "sidebar.right.pane.tab",
				key: SIDECHAT_GUIDE_ID,
				inject: () => ({
					launch: (sessionId, replaceTab) => control.launch(sessionId, replaceTab),
					loadingText: () => readSidechatCopy(ctx.locale, "loading")
				})
			}, SidechatGuideLauncherTab));
			const disposeType = ctx.sidebarRightTabs.register({
				id: SIDECHAT_GUIDE_ID,
				kind: SIDECHAT_GUIDE_KIND,
				title: () => readSidechatCopy(ctx.locale, "title"),
				guide: [{
					id: "open",
					order: 70,
					title: () => readSidechatCopy(ctx.locale, "title"),
					description: () => readSidechatCopy(ctx.locale, "command.description"),
					icon: _deepseek_ai_dsh_client_ui_primitives.IconCompareSplitOutlineRegular
				}]
			});
			return () => {
				disposeType();
				disposeTab();
				disposeEntry();
				disposeNotice();
				control.dispose();
				disposeStyles();
			};
		}
		/**
		* Watch for the optional sidechat plugin and expose a Start-tab entry whenever `sidechat` is active
		* without declaring a guide entry of its own.
		* @param ctx - Desktop client context.
		*/
		function registerSidechatGuide(ctx) {
			ctx.inject([
				"remote",
				"remote.sidechat",
				"remote.session",
				"sidebarRight",
				"sidebarRightTabs",
				"sessions",
				"slots",
				"locale"
			], (inner) => {
				inner.effect(() => {
					let disposeGuide;
					let reconciling = false;
					let dirty = false;
					const reconcile = () => {
						if (reconciling) {
							dirty = true;
							return;
						}
						reconciling = true;
						try {
							do {
								dirty = false;
								const sidechat = inner.sidebarRightTabs.get(SIDECHAT_KIND);
								const needed = sidechat !== void 0 && (sidechat.guide?.length ?? 0) === 0;
								if (needed && disposeGuide === void 0) disposeGuide = mountSidechatGuide(inner);
								else if (!needed && disposeGuide !== void 0) {
									const dispose = disposeGuide;
									disposeGuide = void 0;
									dispose();
								}
							} while (dirty);
						} finally {
							reconciling = false;
						}
					};
					const unsubscribe = inner.sidebarRightTabs.subscribe(reconcile);
					reconcile();
					return () => {
						unsubscribe();
						const dispose = disposeGuide;
						disposeGuide = void 0;
						dispose?.();
					};
				}, "Sidechat right-sidebar guide entry");
			});
		}
		//#endregion
		//#region src/client/directory-picker.ts
		/**
		* Workspace directory selection in the Desktop window, aligned with upstream Desktop.
		*
		* Next hands every sampled LAN address to the Host as a trusted authority so LAN access
		* can be switched on later without a Host restart. Upstream's adaptive `directory-picker`
		* row reads that trust as "remote browsers may be present" and mounts the in-app browsing
		* panel for every browser it serves. Upstream Desktop declares no trusted hosts, so on macOS
		* and Windows its window receives the native chooser. This occupant restores that behaviour
		* for the Desktop window alone: it shadows whichever flow the Host mounted (registered at the
		* default priority 0; the lowest live entry of a single hole renders) with a renderless
		* driver over the preload bridge, so the system folder dialog opens immediately. Ordinary
		* browsers reached through local or LAN access have no bridge and keep the Host's panel.
		*
		* The Desktop window on Linux keeps the Host's flow too. Electron opens the system folder
		* dialog there through the desktop's file-chooser portal, and a missing or failing portal
		* backend (Hyprland's own portal has no file chooser) comes back as an ordinary
		* cancellation: shadowing would hide the working panel behind a dialog that never appears,
		* and Add workspace would do nothing (#1719).
		*
		* The driver mirrors upstream `@deepseek-ai/dsh-client-ui-directory-picker-native` (MIT),
		* whose published Loader entry registers only at the default priority.
		*/
		/** Preload bridge of the Desktop document; the official native flow consumes the same name. */
		var DESKTOP_DIRECTORY_PICKER_GLOBAL = "__DSH_DIRECTORY_PICKER__";
		/** The ui-workspace directory-flow holes: the conversation empty-state picker and the sidebar browser. */
		var DIRECTORY_FLOW_HOLES = [
			"conversation.hero.workspace.directoryFlow",
			"sidebar.workspaces.directoryFlow",
			"workspace.picker.directoryFlow"
		];
		/**
		* Read the Desktop preload bridge; absent in ordinary browsers and in the shell window.
		* @param target - Global object to read (the window in production).
		* @returns The bridge when it exposes `pick`, otherwise undefined.
		*/
		function desktopDirectoryPicker(target = globalThis) {
			const bridge = target[DESKTOP_DIRECTORY_PICKER_GLOBAL];
			if (typeof bridge !== "object" || bridge === null) return void 0;
			const pick = bridge.pick;
			if (typeof pick !== "function") return void 0;
			return { pick: () => pick.call(bridge) };
		}
		/**
		* Whether the Desktop window shadows the Host-mounted flow with the system folder dialog.
		* @param platform - The document's platform mark (`<html data-platform>`, set by the preload).
		* @returns False on Linux, whose system dialog depends on the desktop's portal; true on macOS,
		* Windows and an unmarked document.
		*/
		function shadowsHostDirectoryFlow(platform) {
			return platform !== "linux";
		}
		/**
		* Renderless flow occupant: each rising `open` edge runs exactly one pick and reports
		* exactly one outcome. The armed ref guards re-renders (busy flips, handler identity
		* changes, a re-created injected face) from launching a second dialog; the owner
		* withdrawing `open` re-arms the next request. Outcomes report through the owner's latest
		* handlers, and an unmounted instance discards its settlement wholesale: the dialog has no
		* abort, so its late answer lands nowhere instead of adopting a path for a dead occupant.
		* @param props - Owner conversation plus the injected pick call.
		* @returns Nothing; the system dialog renders on the host display.
		*/
		function NativeDirectoryFlow(props) {
			const { open, pick } = props;
			const armed = (0, react.useRef)(false);
			const outcome = (0, react.useRef)(props);
			outcome.current = props;
			const alive = (0, react.useRef)(true);
			(0, react.useEffect)(() => {
				alive.current = true;
				return () => {
					alive.current = false;
				};
			}, []);
			(0, react.useEffect)(() => {
				if (!open) {
					armed.current = false;
					return;
				}
				if (armed.current) return;
				armed.current = true;
				pick().then((path) => {
					if (!alive.current) return;
					if (path === null) outcome.current.onCancel();
					else outcome.current.onPicked(path);
				}, (reason) => {
					if (!alive.current) return;
					outcome.current.onError(reason instanceof Error ? reason.message : String(reason));
				});
			}, [open, pick]);
			return null;
		}
		/**
		* Shadow all directory-flow holes with the Desktop occupant. All declarations must be
		* live before the set installs; the generator makes the registrations one effect, so
		* a conflict in a later hole rolls the first back instead of leaving a partial mix.
		* @param ctx - Client root context carrying the slot registry.
		* @param picker - The Desktop preload bridge.
		*/
		function registerDesktopDirectoryPicker(ctx, picker) {
			const injected = () => ({ pick: () => picker.pick() });
			const [hero, sidebar, pickerFlow] = DIRECTORY_FLOW_HOLES;
			ctx.slots.inject(hero, () => ctx.slots.inject(sidebar, () => ctx.slots.inject(pickerFlow, function* () {
				yield ctx.slots.register({
					name: hero,
					inject: injected,
					priority: -1
				}, NativeDirectoryFlow);
				yield ctx.slots.register({
					name: sidebar,
					inject: injected,
					priority: -1
				}, NativeDirectoryFlow);
				yield ctx.slots.register({
					name: pickerFlow,
					inject: injected,
					priority: -1
				}, NativeDirectoryFlow);
			})));
		}
		//#endregion
		//#region src/client/settings-requests.tsx
		/** Native settings actions reuse the official sidebar trigger and permission dialog. */
		function SettingsRequests({ t }) {
			const [permissionsOpen, setPermissionsOpen] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				let observer;
				const dispose = window.desktopNext?.onOpenSettings?.((page) => {
					observer?.disconnect();
					if (page === "permissions") {
						if (!document.querySelector(".dshNextPermissionsDialog")) setPermissionsOpen(true);
						return;
					}
					setPermissionsOpen(false);
					let menuOpened = false;
					const open = () => {
						if (menuOpened) {
							const entry = document.querySelector("[role=\"menu\"] button[role=\"menuitem\"]");
							if (!entry) return;
							observer?.disconnect();
							entry.click();
							return;
						}
						const trigger = document.querySelector("[data-slot=\"settings.trigger\"]")?.closest("button");
						if (trigger) {
							observer?.disconnect();
							trigger.click();
							return;
						}
						const launcher = document.querySelector("[data-slot=\"settings.launcher\"] button");
						if (!launcher) return;
						menuOpened = true;
						launcher.click();
					};
					observer = new MutationObserver(open);
					observer.observe(document.body, {
						childList: true,
						subtree: true
					});
					open();
				});
				return () => {
					observer?.disconnect();
					dispose?.();
				};
			}, []);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DesktopPermissionsDialog, {
				open: permissionsOpen,
				onClose: () => {
					setPermissionsOpen(false);
				},
				service: window.desktopNext?.permissions,
				language: t("language")
			});
		}
		//#endregion
		//#region src/client/renderer-recovery.ts
		function installRendererRecovery(ctx, bridge) {
			const panelKey = `dsh-next.panel.${bridge.profile()}`;
			try {
				const panel = sessionStorage.getItem(panelKey);
				if (panel) ctx.layout.selectPanel(panel);
			} catch {}
			const releasePanel = ctx.layout.panelInfo.subscribe(() => {
				try {
					const panel = ctx.layout.panelInfo.getSnapshot().activePanelId;
					if (panel === null) sessionStorage.removeItem(panelKey);
					else sessionStorage.setItem(panelKey, panel);
				} catch {}
			});
			bridge.report("healthy").catch((error) => console.error("[next-recovery] readiness report failed", error));
			return releasePanel;
		}
		//#endregion
		//#region src/client-diagnostic.ts
		/** Longest message or error message one report carries. */
		var MAX_CLIENT_TEXT_CHARS = 8192;
		/** Longest stack one report carries. */
		var MAX_CLIENT_STACK_CHARS = 16384;
		/** A long-frame summary covers this window. */
		var LONG_FRAME_WINDOW_MS = 3e4;
		var cut = (value, limit) => value.length <= limit ? value : `${value.slice(0, limit - 1).replace(/[\uD800-\uDBFF]$/u, "")}…`;
		function describe(value) {
			if (typeof value === "string") return value;
			if (value instanceof Error) return value.stack ?? `${value.name}: ${value.message}`;
			try {
				return JSON.stringify(value) ?? String(value);
			} catch {
				return String(value);
			}
		}
		/**
		* Bound whatever the page threw, including a value that is not an Error.
		* @param value - The thrown value or rejection reason.
		* @returns Its name, message and stack within the report limits.
		*/
		function clientError(value) {
			if (typeof value === "object" && value !== null && "message" in value) {
				const error = value;
				return {
					name: cut(String(error.name ?? "Error"), 512),
					message: cut(String(error.message), MAX_CLIENT_TEXT_CHARS),
					stack: cut(typeof error.stack === "string" ? error.stack : "", MAX_CLIENT_STACK_CHARS)
				};
			}
			return {
				name: "Error",
				message: cut(describe(value), MAX_CLIENT_TEXT_CHARS),
				stack: ""
			};
		}
		/**
		* Render a logger message as one line: printf-style placeholders in a leading string take the next arguments.
		* @param args - The logger call's arguments.
		* @returns The line within the report limit.
		*/
		function formatLogMessage(args) {
			const rest = [...args];
			const first = rest.shift();
			let text = typeof first === "string" ? first.replace(/%([sdiojOcC%])/gu, (placeholder, kind) => kind === "%" ? "%" : rest.length === 0 ? placeholder : describe(rest.shift())) : describe(first);
			for (const arg of rest) text += ` ${describe(arg)}`;
			return cut(text, MAX_CLIENT_TEXT_CHARS);
		}
		/** The Loader entry whose fiber logged a message: its module name, else its id. */
		function entryOf(message) {
			const options = (message.fiber?.deref())?.entry?.options;
			const name = typeof options?.name === "string" ? options.name : typeof options?.id === "string" ? options.id : void 0;
			return name === void 0 ? null : cut(name, 512);
		}
		/**
		* A per-second budget of reports.
		* @param limit - Reports a second.
		* @param deliver - Sends one report.
		* @param dropped - The report that counts what one second dropped; it is sent first in the next second with a report.
		* @param now - The clock the seconds read.
		*/
		function budget(limit, deliver, dropped, now) {
			let second = Number.NEGATIVE_INFINITY;
			let sent = 0;
			let overflow = 0;
			return (diagnostic) => {
				const time = now();
				if (time - second >= 1e3) {
					second = time;
					sent = 0;
					if (overflow > 0) {
						deliver(dropped(overflow));
						overflow = 0;
						sent = 1;
					}
				}
				if (sent >= limit) {
					overflow++;
					return;
				}
				sent++;
				deliver(typeof diagnostic === "function" ? diagnostic() : diagnostic);
			};
		}
		var scriptSource = (url) => cut(url.replace(/[?#].*$/su, ""), 512);
		/**
		* Summarize the page's long animation frames once per window, until the returned function is called.
		* @param report - Receives one summary per window that had any.
		* @param now - The clock the windows read.
		* @returns Stops observing; a page without the API observes nothing.
		*/
		function observeLongFrames(report, now) {
			if (typeof PerformanceObserver === "undefined" || !PerformanceObserver.supportedEntryTypes.includes("long-animation-frame")) return () => {};
			let started = now();
			let count = 0;
			let totalMs = 0;
			let maxMs = 0;
			let blockingMs = 0;
			let worst = null;
			const observer = new PerformanceObserver((list) => {
				for (const entry of list.getEntries()) {
					count++;
					totalMs += entry.duration;
					blockingMs += entry.blockingDuration;
					if (entry.duration < maxMs) continue;
					maxMs = entry.duration;
					let longest;
					for (const script of entry.scripts) if (longest === void 0 || script.duration > longest.duration) longest = script;
					worst = longest === void 0 ? null : {
						invoker: cut(longest.invoker, 512),
						source: scriptSource(longest.sourceURL),
						function: cut(longest.sourceFunctionName, 512),
						durationMs: Math.round(longest.duration)
					};
				}
			});
			observer.observe({
				type: "long-animation-frame",
				buffered: false
			});
			const timer = setInterval(() => {
				const at = now();
				if (count > 0) report({
					kind: "long-frames",
					windowMs: Math.max(0, Math.round(at - started)),
					count,
					totalMs: Math.round(totalMs),
					maxMs: Math.round(maxMs),
					blockingMs: Math.round(blockingMs),
					worst
				});
				started = at;
				count = 0;
				totalMs = 0;
				maxMs = 0;
				blockingMs = 0;
				worst = null;
			}, LONG_FRAME_WINDOW_MS);
			return () => {
				observer.disconnect();
				clearInterval(timer);
			};
		}
		/**
		* Report this page's client failures until the returned function is called, and its developer-level evidence while
		* the Desktop records that level.
		* @param ctx - The Next client plugin's context, which also owns the logger exporter.
		* @param send - Delivers one report to the main process; its failures are ignored.
		* @param now - The clock the rate limits and frame windows read.
		* @param level - The Desktop's diagnostic level; without it the page reports failures only.
		* @returns Stops reporting.
		*/
		function installClientDiagnostics(ctx, send, now = Date.now, level) {
			const deliver = (report) => {
				try {
					send(report);
				} catch {}
			};
			const report = budget(50, deliver, (count) => ({
				kind: "dropped",
				count
			}), now);
			const developerReport = budget(100, deliver, (count) => ({
				kind: "dropped",
				count,
				developer: true
			}), now);
			let developer = false;
			let stopFrames;
			const setLevel = (value) => {
				developer = value === "developer";
				if (developer) stopFrames ??= observeLongFrames(developerReport, now);
				else {
					stopFrames?.();
					stopFrames = void 0;
				}
			};
			deliver({ kind: "ready" });
			const unsubscribe = ctx.slots.onEntryError((slot, registration, error, { abdicated }) => {
				report({
					kind: "slot-crash",
					slot: cut(slot, 512),
					plugin: registration.registrant === void 0 ? null : cut(registration.registrant, 512),
					abdicated,
					error: clientError(error)
				});
			});
			const exporter = {
				colors: false,
				levels: { default: 3 },
				export(message) {
					const failure = message.type === "error" || message.type === "warn";
					if (!failure && !developer) return;
					(failure ? report : developerReport)(() => ({
						kind: "log",
						level: message.type,
						logger: cut(message.name, 512),
						entry: entryOf(message),
						message: formatLogMessage(message.args),
						sn: message.sn
					}));
				}
			};
			try {
				setLevel(level?.current() ?? "standard");
			} catch {
				setLevel("standard");
			}
			for (const message of ctx.logger.buffer) exporter.export(message);
			const removeExporter = ctx.logger.exporter(exporter);
			const onError = (event) => {
				report({
					kind: "uncaught",
					rejection: false,
					error: clientError(event.error ?? event.message)
				});
			};
			const onRejection = (event) => {
				report({
					kind: "uncaught",
					rejection: true,
					error: clientError(event.reason)
				});
			};
			window.addEventListener("error", onError);
			window.addEventListener("unhandledrejection", onRejection);
			let unfollow;
			try {
				unfollow = level?.subscribe(setLevel);
			} catch {}
			return () => {
				window.removeEventListener("error", onError);
				window.removeEventListener("unhandledrejection", onRejection);
				try {
					unfollow?.();
				} catch {}
				stopFrames?.();
				stopFrames = void 0;
				removeExporter();
				unsubscribe();
			};
		}
		//#endregion
		//#region node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
		function hasWindow() {
			return typeof window !== "undefined";
		}
		function getNodeName(node) {
			if (isNode(node)) return (node.nodeName || "").toLowerCase();
			return "#document";
		}
		function getWindow(node) {
			var _node$ownerDocument;
			return (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) || window;
		}
		function getDocumentElement(node) {
			var _ref;
			return (_ref = (isNode(node) ? node.ownerDocument : node.document) || window.document) == null ? void 0 : _ref.documentElement;
		}
		function isNode(value) {
			if (!hasWindow()) return false;
			return value instanceof Node || value instanceof getWindow(value).Node;
		}
		function isElement(value) {
			if (!hasWindow()) return false;
			return value instanceof Element || value instanceof getWindow(value).Element;
		}
		function isHTMLElement(value) {
			if (!hasWindow()) return false;
			return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
		}
		function isShadowRoot(value) {
			if (!hasWindow() || typeof ShadowRoot === "undefined") return false;
			return value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
		}
		function isOverflowElement(element) {
			const { overflow, overflowX, overflowY, display } = getComputedStyle$1(element);
			return /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) && display !== "inline" && display !== "contents";
		}
		function isLastTraversableNode(node) {
			return /^(html|body|#document)$/.test(getNodeName(node));
		}
		function getComputedStyle$1(element) {
			return getWindow(element).getComputedStyle(element);
		}
		function getParentNode(node) {
			if (getNodeName(node) === "html") return node;
			const result = node.assignedSlot || node.parentNode || isShadowRoot(node) && node.host || getDocumentElement(node);
			return isShadowRoot(result) ? result.host : result;
		}
		//#endregion
		//#region node_modules/@base-ui/utils/safeReact.mjs
		/**
		* A clone of the React namespace for reading APIs that may be missing in older
		* supported React versions. Bundlers can rewrite direct `React.someNewApi`
		* reads into named imports, which breaks React 17. Reading from this cloned
		* object keeps those lookups optional.
		*
		* @see https://github.com/mui/material-ui/issues/41190#issuecomment-2040873379
		*/
		var SafeReact = { ...react };
		//#endregion
		//#region node_modules/@base-ui/utils/useRefWithInit.mjs
		var UNINITIALIZED = {};
		/**
		* A React.useRef() that is initialized with a function. Note that it accepts an optional
		* initialization argument, so the initialization function doesn't need to be an inline closure.
		*
		* @usage
		*   const ref = useRefWithInit(sortColumns, columns)
		*/
		function useRefWithInit(init, initArg) {
			const ref = react.useRef(UNINITIALIZED);
			if (ref.current === UNINITIALIZED) ref.current = init(initArg);
			return ref;
		}
		//#endregion
		//#region node_modules/@base-ui/utils/useStableCallback.mjs
		var useInsertionEffect = SafeReact.useInsertionEffect;
		var useSafeInsertionEffect = useInsertionEffect && useInsertionEffect !== SafeReact.useLayoutEffect ? useInsertionEffect : (fn) => fn();
		/**
		* Stabilizes the function passed so it's always the same between renders.
		*
		* The function becomes non-reactive to any values it captures.
		* It can safely be passed as a dependency of `React.useMemo` and `React.useEffect` without re-triggering them if its captured values change.
		*
		* The function must only be called inside effects and event handlers, never during render (which throws an error).
		*
		* This hook is a more permissive version of React 19.2's `React.useEffectEvent` in that it can be passed through contexts and called in event handler props, not just effects.
		*/
		function useStableCallback(callback) {
			const stable = useRefWithInit(createStableCallback).current;
			stable.next = callback;
			useSafeInsertionEffect(stable.effect);
			return stable.trampoline;
		}
		function createStableCallback() {
			const stable = {
				next: void 0,
				callback: assertNotCalled,
				trampoline: (...args) => stable.callback?.(...args),
				effect: () => {
					stable.callback = stable.next;
				}
			};
			return stable;
		}
		function assertNotCalled() {}
		//#endregion
		//#region node_modules/@base-ui/utils/useIsoLayoutEffect.mjs
		var noop = () => {};
		var useIsoLayoutEffect = typeof document !== "undefined" ? react.useLayoutEffect : noop;
		//#endregion
		//#region node_modules/@base-ui/utils/mergeObjects.mjs
		function mergeObjects(a, b) {
			if (a && !b) return a;
			if (!a && b) return b;
			if (a || b) return {
				...a,
				...b
			};
		}
		//#endregion
		//#region node_modules/@base-ui/react/merge-props/mergeProps.mjs
		var EMPTY_PROPS = {};
		/**
		* Merges multiple sets of React props. It follows the Object.assign pattern where the rightmost object's fields overwrite
		* the conflicting ones from others. This doesn't apply to event handlers, `className` and `style` props.
		*
		* Event handlers are merged and called in right-to-left order (rightmost handler executes first, leftmost last).
		* For React synthetic events, the rightmost handler can prevent prior (left-positioned) handlers from executing
		* by calling `event.preventBaseUIHandler()`. For non-synthetic events (custom events with primitive/object values),
		* all handlers always execute without prevention capability.
		*
		* The `className` prop is merged by concatenating classes in right-to-left order (rightmost class appears first in the string).
		* The `style` prop is merged with rightmost styles overwriting the prior ones.
		*
		* Props can either be provided as objects or as functions that take the previous props as an argument.
		* The function will receive the merged props up to that point (going from left to right):
		* so in the case of `(obj1, obj2, fn, obj3)`, `fn` will receive the merged props of `obj1` and `obj2`.
		* The function is responsible for chaining event handlers if needed (that is, we don't run the merge logic).
		*
		* Event handlers returned by the functions are not automatically prevented when `preventBaseUIHandler` is called.
		* They must check `event.baseUIHandlerPrevented` themselves and bail out if it's true.
		*
		* @important **`ref` is not merged.**
		* @param a Props object to merge.
		* @param b Props object to merge. The function will overwrite conflicting props from `a`.
		* @param c Props object to merge. The function will overwrite conflicting props from previous parameters.
		* @param d Props object to merge. The function will overwrite conflicting props from previous parameters.
		* @param e Props object to merge. The function will overwrite conflicting props from previous parameters.
		* @returns The merged props.
		* @public
		*/
		function mergeProps(a, b, c, d, e) {
			if (!c && !d && !e && !a) return createInitialMergedProps(b);
			let merged = createInitialMergedProps(a);
			if (b) merged = mergeInto(merged, b);
			if (c) merged = mergeInto(merged, c);
			if (d) merged = mergeInto(merged, d);
			if (e) merged = mergeInto(merged, e);
			return merged;
		}
		/**
		* Merges an arbitrary number of React props using the same logic as {@link mergeProps}.
		* This function accepts an array of props instead of individual arguments.
		*
		* This has slightly lower performance than {@link mergeProps} due to accepting an array
		* instead of a fixed number of arguments. Prefer {@link mergeProps} when merging 5 or
		* fewer prop sets for better performance.
		*
		* @param props Array of props to merge.
		* @returns The merged props.
		* @see mergeProps
		* @public
		*/
		function mergePropsN(props) {
			if (props.length === 0) return EMPTY_PROPS;
			if (props.length === 1) return createInitialMergedProps(props[0]);
			let merged = createInitialMergedProps(props[0]);
			for (let i = 1; i < props.length; i += 1) merged = mergeInto(merged, props[i]);
			return merged;
		}
		function createInitialMergedProps(inputProps) {
			if (isPropsGetter(inputProps)) return { ...resolvePropsGetter(inputProps, EMPTY_PROPS) };
			return copyInitialProps(inputProps);
		}
		function mergeInto(merged, inputProps) {
			if (isPropsGetter(inputProps)) return resolvePropsGetter(inputProps, merged);
			return mutablyMergeInto(merged, inputProps);
		}
		function copyInitialProps(inputProps) {
			const copiedProps = { ...inputProps };
			for (const propName in copiedProps) {
				const propValue = copiedProps[propName];
				if (isEventHandler(propName, propValue)) copiedProps[propName] = wrapEventHandler(propValue);
			}
			return copiedProps;
		}
		/**
		* Merges two sets of props. In case of conflicts, the external props take precedence.
		*/
		function mutablyMergeInto(mergedProps, externalProps) {
			if (!externalProps) return mergedProps;
			for (const propName in externalProps) {
				const externalPropValue = externalProps[propName];
				switch (propName) {
					case "style":
						mergedProps[propName] = mergeObjects(mergedProps.style, externalPropValue);
						break;
					case "className":
						mergedProps[propName] = mergeClassNames(mergedProps.className, externalPropValue);
						break;
					default: if (isEventHandler(propName, externalPropValue)) mergedProps[propName] = mergeEventHandlers(mergedProps[propName], externalPropValue);
					else mergedProps[propName] = externalPropValue;
				}
			}
			return mergedProps;
		}
		function isEventHandler(key, value) {
			const code0 = key.charCodeAt(0);
			const code1 = key.charCodeAt(1);
			const code2 = key.charCodeAt(2);
			return code0 === 111 && code1 === 110 && code2 >= 65 && code2 <= 90 && (typeof value === "function" || typeof value === "undefined");
		}
		function isPropsGetter(inputProps) {
			return typeof inputProps === "function";
		}
		function resolvePropsGetter(inputProps, previousProps) {
			if (isPropsGetter(inputProps)) return inputProps(previousProps);
			return inputProps ?? EMPTY_PROPS;
		}
		function mergeEventHandlers(ourHandler, theirHandler) {
			if (!theirHandler) return ourHandler;
			if (!ourHandler) return wrapEventHandler(theirHandler);
			return (...args) => {
				const event = args[0];
				if (isSyntheticEvent(event)) {
					const baseUIEvent = event;
					makeEventPreventable(baseUIEvent);
					const result = theirHandler(...args);
					if (!baseUIEvent.baseUIHandlerPrevented) ourHandler?.(...args);
					return result;
				}
				const result = theirHandler(...args);
				ourHandler?.(...args);
				return result;
			};
		}
		function wrapEventHandler(handler) {
			if (!handler) return handler;
			return (...args) => {
				const event = args[0];
				if (isSyntheticEvent(event)) makeEventPreventable(event);
				return handler(...args);
			};
		}
		function makeEventPreventable(event) {
			event.preventBaseUIHandler = () => {
				event.baseUIHandlerPrevented = true;
			};
			return event;
		}
		function mergeClassNames(ourClassName, theirClassName) {
			if (theirClassName) {
				if (ourClassName) return theirClassName + " " + ourClassName;
				return theirClassName;
			}
			return ourClassName;
		}
		function isSyntheticEvent(event) {
			return event != null && typeof event === "object" && "nativeEvent" in event;
		}
		//#endregion
		//#region node_modules/@base-ui/utils/formatErrorMessage.mjs
		/**
		* Creates a formatErrorMessage function with a custom URL and prefix.
		* @param baseUrl - The base URL for the error page (e.g., 'https://base-ui.com/production-error')
		* @param prefix - The prefix for the error message (e.g., 'Base UI')
		* @returns A function that formats error messages with the given URL and prefix
		*/
		function createFormatErrorMessage(baseUrl, prefix) {
			return function formatErrorMessage(code, ...args) {
				const url = new URL(baseUrl);
				url.searchParams.set("code", code.toString());
				args.forEach((arg) => url.searchParams.append("args[]", arg));
				return `${prefix} error #${code}; visit ${url} for the full message.`;
			};
		}
		/**
		* WARNING: Don't import this directly. It's imported by the code generated by
		* `@mui/internal-babel-plugin-minify-errors`. Make sure to always use string literals in `Error`
		* constructors to ensure the plugin works as expected. Supported patterns include:
		*   throw new Error('My message');
		*   throw new Error(`My message: ${foo}`);
		*   throw new Error(`My message: ${foo}` + 'another string');
		*   ...
		*/
		var formatErrorMessage = createFormatErrorMessage("https://base-ui.com/production-error", "Base UI");
		//#endregion
		//#region node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
		var CompositeRootContext = /*#__PURE__*/ react.createContext(void 0);
		function useCompositeRootContext(optional = false) {
			const context = react.useContext(CompositeRootContext);
			if (context === void 0 && !optional) throw new Error(formatErrorMessage(16));
			return context;
		}
		//#endregion
		//#region node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
		function useFocusableWhenDisabled(parameters) {
			const { focusableWhenDisabled, disabled, composite = false, tabIndex: tabIndexProp = 0, isNativeButton } = parameters;
			const isFocusableComposite = composite && focusableWhenDisabled !== false;
			const isNonFocusableComposite = composite && focusableWhenDisabled === false;
			return { props: react.useMemo(() => {
				const additionalProps = { onKeyDown(event) {
					if (disabled && focusableWhenDisabled && event.key !== "Tab") event.preventDefault();
				} };
				if (!composite) {
					additionalProps.tabIndex = tabIndexProp;
					if (!isNativeButton && disabled) additionalProps.tabIndex = focusableWhenDisabled ? tabIndexProp : -1;
				}
				if (isNativeButton && (focusableWhenDisabled || isFocusableComposite) || !isNativeButton && disabled) additionalProps["aria-disabled"] = disabled;
				if (isNativeButton && (!focusableWhenDisabled || isNonFocusableComposite)) additionalProps.disabled = disabled;
				return additionalProps;
			}, [
				composite,
				disabled,
				focusableWhenDisabled,
				isFocusableComposite,
				isNonFocusableComposite,
				isNativeButton,
				tabIndexProp
			]) };
		}
		//#endregion
		//#region node_modules/@base-ui/utils/owner.mjs
		function ownerDocument(node) {
			return node?.ownerDocument || document;
		}
		//#endregion
		//#region node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
		/**
		* Dispatches a constructed click on the target so it carries the source event's
		* modifier state, which `click()` always reports as unpressed. Like `click()`,
		* the untrusted click still runs native activation behavior (form submission,
		* link navigation).
		* `detail` defaults to 0 (the native convention for keyboard-generated clicks);
		* pass `detail: 1` when the click represents a mouse gesture so consumers keying
		* off `detail === 0` don't classify it as a keyboard activation.
		*/
		function dispatchClickWithModifiers(target, sourceEvent, { detail = 0 } = {}) {
			target.dispatchEvent(new (getWindow(target)).PointerEvent("click", {
				bubbles: true,
				cancelable: true,
				composed: true,
				detail,
				shiftKey: sourceEvent.shiftKey,
				ctrlKey: sourceEvent.ctrlKey,
				altKey: sourceEvent.altKey,
				metaKey: sourceEvent.metaKey
			}));
		}
		//#endregion
		//#region node_modules/@base-ui/react/internals/use-button/useButton.mjs
		function useButton(parameters = {}) {
			const { disabled = false, focusableWhenDisabled, tabIndex = 0, native: isNativeButton = true, composite: compositeProp } = parameters;
			const elementRef = react.useRef(null);
			const compositeRootContext = useCompositeRootContext(true);
			const isCompositeItem = compositeProp ?? compositeRootContext !== void 0;
			const { props: focusableWhenDisabledProps } = useFocusableWhenDisabled({
				focusableWhenDisabled,
				disabled,
				composite: isCompositeItem,
				tabIndex,
				isNativeButton
			});
			const updateDisabled = react.useCallback(() => {
				const element = elementRef.current;
				if (!isButtonElement(element)) return;
				if (isCompositeItem && disabled && focusableWhenDisabledProps.disabled === void 0 && element.disabled) element.disabled = false;
			}, [
				disabled,
				focusableWhenDisabledProps.disabled,
				isCompositeItem
			]);
			useIsoLayoutEffect(updateDisabled, [updateDisabled]);
			return {
				getButtonProps: react.useCallback((externalProps = {}) => {
					const { onClick: externalOnClick, onMouseDown: externalOnMouseDown, onKeyUp: externalOnKeyUp, onKeyDown: externalOnKeyDown, onPointerDown: externalOnPointerDown, ...otherExternalProps } = externalProps;
					return mergeProps({
						onClick(event) {
							if (disabled) {
								event.preventDefault();
								return;
							}
							externalOnClick?.(event);
						},
						onMouseDown(event) {
							if (!disabled) externalOnMouseDown?.(event);
						},
						onKeyDown(event) {
							if (disabled) return;
							makeEventPreventable(event);
							externalOnKeyDown?.(event);
							if (event.baseUIHandlerPrevented) return;
							const isCurrentTarget = event.target === event.currentTarget;
							const currentTarget = event.currentTarget;
							const isButton = isButtonElement(currentTarget);
							const isLink = !isNativeButton && isValidLinkElement(currentTarget);
							const shouldClick = isCurrentTarget && (isNativeButton ? isButton : !isLink);
							const isEnterKey = event.key === "Enter";
							const isSpaceKey = event.key === " ";
							const role = currentTarget.getAttribute("role");
							const isTextNavigationRole = role?.startsWith("menuitem") || role === "option" || role === "gridcell";
							if (isCurrentTarget && isCompositeItem && isSpaceKey) {
								if (event.defaultPrevented && isTextNavigationRole) return;
								event.preventDefault();
								if (!isNativeButton || isButton) {
									event.preventBaseUIHandler();
									dispatchClickWithModifiers(currentTarget, event);
								}
								return;
							}
							if (!shouldClick || isNativeButton || !isSpaceKey && !isEnterKey) {
								if (isCurrentTarget && isLink && isSpaceKey) event.preventDefault();
								return;
							}
							if (event.defaultPrevented) return;
							event.preventDefault();
							if (isEnterKey) {
								event.preventBaseUIHandler();
								dispatchClickWithModifiers(currentTarget, event);
							}
						},
						onKeyUp(event) {
							if (disabled) return;
							makeEventPreventable(event);
							externalOnKeyUp?.(event);
							if (event.target === event.currentTarget && isNativeButton && isCompositeItem && isButtonElement(event.currentTarget) && event.key === " ") {
								event.preventDefault();
								return;
							}
							if (event.baseUIHandlerPrevented) return;
							if (event.target === event.currentTarget && !isNativeButton && !isCompositeItem && !event.defaultPrevented && event.key === " ") {
								event.preventBaseUIHandler();
								dispatchClickWithModifiers(event.currentTarget, event);
							}
						},
						onPointerDown(event) {
							if (disabled) {
								event.preventDefault();
								return;
							}
							externalOnPointerDown?.(event);
						}
					}, isNativeButton ? { type: "button" } : { role: "button" }, focusableWhenDisabledProps, otherExternalProps);
				}, [
					disabled,
					focusableWhenDisabledProps,
					isCompositeItem,
					isNativeButton
				]),
				buttonRef: useStableCallback((element) => {
					elementRef.current = element;
					updateDisabled();
				})
			};
		}
		function isButtonElement(elem) {
			return isHTMLElement(elem) && elem.tagName === "BUTTON";
		}
		function isValidLinkElement(elem) {
			return isHTMLElement(elem) && elem.tagName === "A" && Boolean(elem.href);
		}
		//#endregion
		//#region node_modules/@base-ui/utils/useMergedRefs.mjs
		/**
		* Merges refs into a single memoized callback ref or `null`.
		* This makes sure multiple refs are updated together and have the same value.
		*
		* This function accepts up to four refs. If you need to merge more, or have an unspecified number of refs to merge,
		* use `useMergedRefsN` instead.
		*/
		function useMergedRefs(a, b, c, d) {
			const forkRef = useRefWithInit(createForkRef).current;
			if (didChange(forkRef, a, b, c, d)) update(forkRef, [
				a,
				b,
				c,
				d
			]);
			return forkRef.callback;
		}
		/**
		* Merges an array of refs into a single memoized callback ref or `null`.
		*
		* If you need to merge a fixed number (up to four) of refs, use `useMergedRefs` instead for better performance.
		*/
		function useMergedRefsN(refs) {
			const forkRef = useRefWithInit(createForkRef).current;
			if (didChangeN(forkRef, refs)) update(forkRef, refs);
			return forkRef.callback;
		}
		function createForkRef() {
			return {
				callback: null,
				cleanup: null,
				refs: []
			};
		}
		function didChange(forkRef, a, b, c, d) {
			return forkRef.refs[0] !== a || forkRef.refs[1] !== b || forkRef.refs[2] !== c || forkRef.refs[3] !== d;
		}
		function didChangeN(forkRef, newRefs) {
			return forkRef.refs.length !== newRefs.length || forkRef.refs.some((ref, index) => ref !== newRefs[index]);
		}
		function update(forkRef, refs) {
			forkRef.refs = refs;
			if (refs.every((ref) => ref == null)) {
				forkRef.callback = null;
				return;
			}
			forkRef.callback = (instance) => {
				if (forkRef.cleanup) {
					forkRef.cleanup();
					forkRef.cleanup = null;
				}
				if (instance != null) {
					const cleanupCallbacks = Array(refs.length).fill(null);
					for (let i = 0; i < refs.length; i += 1) {
						const ref = refs[i];
						if (ref == null) continue;
						switch (typeof ref) {
							case "function": {
								const refCleanup = ref(instance);
								if (typeof refCleanup === "function") cleanupCallbacks[i] = refCleanup;
								break;
							}
							case "object": ref.current = instance;
						}
					}
					forkRef.cleanup = () => {
						for (let i = 0; i < refs.length; i += 1) {
							const ref = refs[i];
							if (ref == null) continue;
							switch (typeof ref) {
								case "function": {
									const cleanupCallback = cleanupCallbacks[i];
									if (typeof cleanupCallback === "function") cleanupCallback();
									else ref(null);
									break;
								}
								case "object": ref.current = null;
							}
						}
					};
				}
			};
		}
		//#endregion
		//#region node_modules/@base-ui/utils/reactVersion.mjs
		var majorVersion = parseInt(react.version, 10);
		function isReactVersionAtLeast(reactVersionToCheck) {
			return majorVersion >= reactVersionToCheck;
		}
		//#endregion
		//#region node_modules/@base-ui/utils/getReactElementRef.mjs
		/**
		* Extracts the `ref` from a React element, handling different React versions.
		*/
		function getReactElementRef(element) {
			if (!/*#__PURE__*/ react.isValidElement(element)) return null;
			const reactElement = element;
			const propsWithRef = reactElement.props;
			return (isReactVersionAtLeast(19) ? propsWithRef?.ref : reactElement.ref) ?? null;
		}
		//#endregion
		//#region node_modules/@base-ui/utils/empty.mjs
		function NOOP() {}
		var EMPTY_ARRAY = Object.freeze([]);
		var EMPTY_OBJECT = Object.freeze({});
		//#endregion
		//#region node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
		function getStateAttributesProps(state, customMapping) {
			const props = {};
			for (const key in state) {
				const value = state[key];
				if (customMapping?.hasOwnProperty(key)) {
					const customProps = customMapping[key](value);
					if (customProps != null) Object.assign(props, customProps);
					continue;
				}
				if (value === true) props[`data-${key.toLowerCase()}`] = "";
				else if (value) props[`data-${key.toLowerCase()}`] = value.toString();
			}
			return props;
		}
		//#endregion
		//#region node_modules/@base-ui/react/utils/resolveClassName.mjs
		/**
		* If the provided className is a string, it will be returned as is.
		* Otherwise, the function will call the className function with the state as the first argument.
		*
		* @param className
		* @param state
		*/
		function resolveClassName(className, state) {
			return typeof className === "function" ? className(state) : className;
		}
		//#endregion
		//#region node_modules/@base-ui/react/utils/resolveStyle.mjs
		/**
		* If the provided style is an object, it will be returned as is.
		* Otherwise, the function will call the style function with the state as the first argument.
		*
		* @param style
		* @param state
		*/
		function resolveStyle(style, state) {
			return typeof style === "function" ? style(state) : style;
		}
		//#endregion
		//#region node_modules/@base-ui/react/internals/useRenderElement.mjs
		/**
		* Renders a Base UI element.
		*
		* @param element The default HTML element to render. Can be overridden by the `render` prop.
		* @param componentProps An object containing the `render` and `className` props to be used for element customization. Other props are ignored.
		* @param params Additional parameters for rendering the element.
		*/
		function useRenderElement(element, componentProps, params = {}) {
			const renderProp = componentProps.render;
			const outProps = useRenderElementProps(componentProps, params);
			if (params.enabled === false) return null;
			return evaluateRenderProp(element, renderProp, outProps, params.state ?? EMPTY_OBJECT);
		}
		/**
		* Computes render element final props.
		*/
		function useRenderElementProps(componentProps, params = {}) {
			const { className: classNameProp, style: styleProp, render: renderProp } = componentProps;
			const { state = EMPTY_OBJECT, ref, props, stateAttributesMapping, enabled = true } = params;
			const className = enabled ? resolveClassName(classNameProp, state) : void 0;
			const style = enabled ? resolveStyle(styleProp, state) : void 0;
			const stateProps = enabled ? getStateAttributesProps(state, stateAttributesMapping) : EMPTY_OBJECT;
			const resolvedProps = enabled && props ? resolveRenderFunctionProps(props) : void 0;
			const outProps = enabled ? mergeObjects(stateProps, resolvedProps) ?? {} : EMPTY_OBJECT;
			if (typeof document !== "undefined") {
				if (!enabled) useMergedRefs(null, null);
				else if (Array.isArray(ref)) outProps.ref = useMergedRefsN([
					outProps.ref,
					getReactElementRef(renderProp),
					...ref
				]);
				else outProps.ref = useMergedRefs(outProps.ref, getReactElementRef(renderProp), ref);
			}
			if (!enabled) return EMPTY_OBJECT;
			if (className !== void 0) outProps.className = mergeClassNames(outProps.className, className);
			if (style !== void 0) outProps.style = mergeObjects(outProps.style, style);
			return outProps;
		}
		function resolveRenderFunctionProps(props) {
			if (Array.isArray(props)) return mergePropsN(props);
			return mergeProps(void 0, props);
		}
		var REACT_LAZY_TYPE = Symbol.for("react.lazy");
		function evaluateRenderProp(element, render, props, state) {
			if (render) {
				if (typeof render === "function") return render(props, state);
				const mergedProps = mergeProps(props, render.props);
				mergedProps.ref = props.ref;
				let newElement = render;
				if (newElement?.$$typeof === REACT_LAZY_TYPE) newElement = react.Children.toArray(render)[0];
				return /*#__PURE__*/ react.cloneElement(newElement, mergedProps);
			}
			if (element) {
				if (typeof element === "string") return renderTag(element, props);
			}
			throw new Error(formatErrorMessage(8));
		}
		function renderTag(Tag, props) {
			if (Tag === "button") return /*#__PURE__*/ (0, react.createElement)("button", {
				type: "button",
				...props,
				key: props.key
			});
			if (Tag === "img") return /*#__PURE__*/ (0, react.createElement)("img", {
				alt: "",
				...props,
				key: props.key
			});
			return /*#__PURE__*/ react.createElement(Tag, props);
		}
		//#endregion
		//#region node_modules/@base-ui/react/button/Button.mjs
		/**
		* A button component that can be used to trigger actions.
		* Renders a `<button>` element.
		*
		* Documentation: [Base UI Button](https://base-ui.com/react/components/button)
		*/
		var Button = /*#__PURE__*/ react.forwardRef(function Button(componentProps, forwardedRef) {
			const { render, className, disabled = false, focusableWhenDisabled = false, nativeButton = true, style, ...elementProps } = componentProps;
			const { getButtonProps, buttonRef } = useButton({
				disabled,
				focusableWhenDisabled,
				native: nativeButton
			});
			return useRenderElement("button", componentProps, {
				state: { disabled },
				ref: [forwardedRef, buttonRef],
				props: [elementProps, getButtonProps]
			});
		});
		//#endregion
		//#region node_modules/@base-ui/react/dialog/root/DialogRootContext.mjs
		var DialogRootContext = /*#__PURE__*/ react.createContext(void 0);
		function useDialogRootContext(optional) {
			const store = react.useContext(DialogRootContext);
			if (!optional && store === void 0) throw new Error(formatErrorMessage(27));
			return store;
		}
		//#endregion
		//#region node_modules/@base-ui/react/internals/stateAttributesMapping.mjs
		var TransitionStatusDataAttributes = /*#__PURE__*/ function(TransitionStatusDataAttributes) {
			/**
			* Present when the component begins animating in.
			*/
			TransitionStatusDataAttributes["startingStyle"] = "data-starting-style";
			/**
			* Present when the component is animating out.
			*/
			TransitionStatusDataAttributes["endingStyle"] = "data-ending-style";
			return TransitionStatusDataAttributes;
		}({});
		var STARTING_HOOK = { "data-starting-style": "" };
		var ENDING_HOOK = { "data-ending-style": "" };
		var transitionStatusMapping = { transitionStatus(value) {
			if (value === "starting") return STARTING_HOOK;
			if (value === "ending") return ENDING_HOOK;
			return null;
		} };
		(function(CommonPopupDataAttributes) {
			/**
			* Present when the popup is open.
			*/
			CommonPopupDataAttributes["open"] = "data-open";
			/**
			* Present when the popup is closed.
			*/
			CommonPopupDataAttributes["closed"] = "data-closed";
			/**
			* Present when the popup begins animating in.
			*/
			CommonPopupDataAttributes[CommonPopupDataAttributes["startingStyle"] = TransitionStatusDataAttributes.startingStyle] = "startingStyle";
			/**
			* Present when the popup is animating out.
			*/
			CommonPopupDataAttributes[CommonPopupDataAttributes["endingStyle"] = TransitionStatusDataAttributes.endingStyle] = "endingStyle";
			/**
			* Present when the anchor is hidden.
			*/
			CommonPopupDataAttributes["anchorHidden"] = "data-anchor-hidden";
			/**
			* Indicates which side the popup is positioned relative to the trigger.
			* @type { 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'}
			*/
			CommonPopupDataAttributes["side"] = "data-side";
			/**
			* Indicates how the popup is aligned relative to specified side.
			* @type {'start' | 'center' | 'end'}
			*/
			CommonPopupDataAttributes["align"] = "data-align";
			return CommonPopupDataAttributes;
		})({});
		var POPUP_OPEN_HOOK = { "data-open": "" };
		var POPUP_CLOSED_HOOK = { "data-closed": "" };
		var ANCHOR_HIDDEN_HOOK = { "data-anchor-hidden": "" };
		var popupStateMapping = {
			open(value) {
				if (value) return POPUP_OPEN_HOOK;
				return POPUP_CLOSED_HOOK;
			},
			anchorHidden(value) {
				if (value) return ANCHOR_HIDDEN_HOOK;
				return null;
			}
		};
		var popupTransitionStateMapping = {
			...popupStateMapping,
			...transitionStatusMapping
		};
		//#endregion
		//#region node_modules/@base-ui/react/dialog/backdrop/DialogBackdrop.mjs
		/**
		* An overlay displayed beneath the popup.
		* Renders a `<div>` element.
		*
		* Documentation: [Base UI Dialog](https://base-ui.com/react/components/dialog)
		*/
		var DialogBackdrop = /*#__PURE__*/ react.forwardRef(function DialogBackdrop(componentProps, forwardedRef) {
			const { render, className, style, forceRender = false, ...elementProps } = componentProps;
			const store = useDialogRootContext();
			const open = store.useState("open");
			const nested = store.useState("nested");
			const mounted = store.useState("mounted");
			return useRenderElement("div", componentProps, {
				state: {
					open,
					transitionStatus: store.useState("transitionStatus")
				},
				ref: [store.context.backdropRef, forwardedRef],
				stateAttributesMapping: popupTransitionStateMapping,
				props: [{
					role: "presentation",
					hidden: !mounted,
					style: {
						userSelect: "none",
						WebkitUserSelect: "none"
					}
				}, elementProps],
				enabled: forceRender || !nested
			});
		});
		//#endregion
		//#region node_modules/@base-ui/react/internals/reason-parts.mjs
		var none = "none";
		var triggerPress = "trigger-press";
		var outsidePress = "outside-press";
		var closePress = "close-press";
		var focusOut = "focus-out";
		var escapeKey = "escape-key";
		var imperativeAction = "imperative-action";
		//#endregion
		//#region node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
		/**
		* Maps a change `reason` string to the corresponding native event type.
		*/
		/**
		* Details of custom change events emitted by Base UI components.
		*/
		/**
		* Details of custom generic events emitted by Base UI components.
		*/
		/**
		* Creates a Base UI event details object with the given reason and utilities
		* for preventing Base UI's internal event handling.
		*/
		function createChangeEventDetails(reason, event, trigger, customProperties) {
			let canceled = false;
			let allowPropagation = false;
			const custom = customProperties ?? EMPTY_OBJECT;
			return {
				reason,
				event: event ?? new Event("base-ui"),
				cancel() {
					canceled = true;
				},
				allowPropagation() {
					allowPropagation = true;
				},
				get isCanceled() {
					return canceled;
				},
				get isPropagationAllowed() {
					return allowPropagation;
				},
				trigger,
				...custom
			};
		}
		//#endregion
		//#region node_modules/@base-ui/react/dialog/close/DialogClose.mjs
		/**
		* A button that closes the dialog.
		* Renders a `<button>` element.
		*
		* Documentation: [Base UI Dialog](https://base-ui.com/react/components/dialog)
		*/
		var DialogClose = /*#__PURE__*/ react.forwardRef(function DialogClose(componentProps, forwardedRef) {
			const { render, className, style, disabled = false, nativeButton = true, ...elementProps } = componentProps;
			const store = useDialogRootContext();
			const open = store.useState("open");
			const { getButtonProps, buttonRef } = useButton({
				disabled,
				native: nativeButton
			});
			const state = { disabled };
			function handleClick(event) {
				if (open) store.setOpen(false, createChangeEventDetails(closePress, event.nativeEvent));
			}
			return useRenderElement("button", componentProps, {
				state,
				ref: [forwardedRef, buttonRef],
				props: [
					{ onClick: handleClick },
					elementProps,
					getButtonProps
				]
			});
		});
		//#endregion
		//#region node_modules/@base-ui/utils/useId.mjs
		var globalId = 0;
		function useGlobalId(idOverride, prefix = "mui") {
			const [defaultId, setDefaultId] = react.useState(idOverride);
			const id = idOverride || defaultId;
			react.useEffect(() => {
				if (defaultId == null) {
					globalId += 1;
					setDefaultId(`${prefix}-${globalId}`);
				}
			}, [defaultId, prefix]);
			return id;
		}
		var maybeReactUseId = SafeReact.useId;
		/**
		*
		* @example <div id={useId()} />
		* @param idOverride
		* @returns {string}
		*/
		function useId(idOverride, prefix) {
			if (maybeReactUseId !== void 0) {
				const reactId = maybeReactUseId();
				return idOverride ?? (prefix ? `${prefix}-${reactId}` : reactId);
			}
			return useGlobalId(idOverride, prefix);
		}
		//#endregion
		//#region node_modules/@base-ui/react/internals/useBaseUiId.mjs
		/**
		* Wraps `useId` and prefixes generated `id`s with `base-ui-`
		* @param {string | undefined} idOverride overrides the generated id when provided
		* @returns {string | undefined}
		*/
		function useBaseUiId(idOverride) {
			return useId(idOverride, "base-ui");
		}
		//#endregion
		//#region node_modules/@base-ui/react/dialog/description/DialogDescription.mjs
		/**
		* A paragraph with additional information about the dialog.
		* Renders a `<p>` element.
		*
		* Documentation: [Base UI Dialog](https://base-ui.com/react/components/dialog)
		*/
		var DialogDescription = /*#__PURE__*/ react.forwardRef(function DialogDescription(componentProps, forwardedRef) {
			const { render, className, style, id: idProp, ...elementProps } = componentProps;
			const store = useDialogRootContext();
			const id = useBaseUiId(idProp);
			store.useSyncedValueWithCleanup("descriptionElementId", id);
			return useRenderElement("p", componentProps, {
				ref: forwardedRef,
				props: [{ id }, elementProps]
			});
		});
		//#endregion
		//#region node_modules/@base-ui/utils/useOnMount.mjs
		/**
		* A React.useEffect equivalent that runs once, when the component is mounted.
		*/
		function useOnMount(fn) {
			react.useEffect(fn, EMPTY_ARRAY);
		}
		//#endregion
		//#region node_modules/@base-ui/utils/useTimeout.mjs
		var EMPTY$1 = 0;
		var Timeout = class Timeout {
			static create() {
				return new Timeout();
			}
			currentId = EMPTY$1;
			/**
			* Executes `fn` after `delay`, clearing any previously scheduled call.
			*/
			start(delay, fn) {
				this.clear();
				this.currentId = setTimeout(() => {
					this.currentId = EMPTY$1;
					fn();
				}, delay);
			}
			isStarted() {
				return this.currentId !== EMPTY$1;
			}
			clear = () => {
				if (this.currentId !== EMPTY$1) {
					clearTimeout(this.currentId);
					this.currentId = EMPTY$1;
				}
			};
			disposeEffect = () => {
				return this.clear;
			};
		};
		/**
		* A `setTimeout` with automatic cleanup and guard.
		*/
		function useTimeout() {
			const timeout = useRefWithInit(Timeout.create).current;
			useOnMount(timeout.disposeEffect);
			return timeout;
		}
		//#endregion
		//#region node_modules/@base-ui/utils/platform/shared.mjs
		/**
		* Reads `navigator.userAgent` / `navigator.platform` (legacy but universally
		* supported) into a normalized shape. In development, prefers the modern
		* `navigator.userAgentData` API on Chromium to avoid DevTools warnings about
		* the deprecated reads; that branch is dead-code-eliminated in production
		* builds to keep the bundle small.
		*
		* Returns empty/zero values when `navigator` is undefined (SSR), so every
		* derived flag safely evaluates to `false`.
		*/
		function readRawData() {
			if (typeof navigator === "undefined") return {
				userAgent: "",
				platform: "",
				maxTouchPoints: 0
			};
			return {
				userAgent: navigator.userAgent,
				platform: navigator.platform ?? "",
				maxTouchPoints: navigator.maxTouchPoints ?? 0
			};
		}
		var { userAgent, platform, maxTouchPoints } = readRawData();
		var lowerUserAgent = userAgent.toLowerCase();
		var lowerPlatform = platform.toLowerCase();
		//#endregion
		//#region node_modules/@base-ui/utils/platform/os.mjs
		/** iPhone, iPad (including iPadOS 13+ reporting as macOS), iPod. */
		var ios = /^i(os$|p)/.test(lowerPlatform) || lowerPlatform === "macintel" && maxTouchPoints > 1;
		/** Android phones, tablets, and embedded Android browsers. */
		var ANDROID_STRING = "android";
		var android = lowerPlatform === ANDROID_STRING || lowerUserAgent.includes(ANDROID_STRING);
		/** macOS desktop. Excludes iPadOS, which reports as `MacIntel`. */
		var mac = !ios && lowerPlatform.startsWith("mac");
		lowerPlatform.startsWith("win");
		!android && /^(linux|chrome os)/.test(lowerPlatform);
		/** Any Apple OS (`mac || ios`). */
		var apple = mac || ios;
		//#endregion
		//#region node_modules/@base-ui/utils/platform/engine.mjs
		/** WebKit: Safari, all iOS browsers, GNOME Web. Excludes Blink. */
		var webkit = typeof CSS !== "undefined" && !!CSS.supports?.("-webkit-backdrop-filter:none");
		!webkit && lowerUserAgent.includes("firefox");
		!webkit && lowerUserAgent.includes("chrom");
		//#endregion
		//#region node_modules/@base-ui/utils/platform/screen-reader.mjs
		/**
		* The user *may* be using VoiceOver — actual activation is not detectable.
		* True on any Apple platform (macOS, iOS, iPadOS).
		*/
		var voiceOver = apple;
		//#endregion
		//#region node_modules/@base-ui/utils/platform/env.mjs
		/** Running in jsdom or HappyDOM (used by unit tests). */
		var jsdom = /jsdom|happydom/.test(lowerUserAgent);
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
		function stopEvent(event) {
			event.preventDefault();
			event.stopPropagation();
		}
		function isReactEvent(event) {
			return "nativeEvent" in event;
		}
		function isVirtualClick(event) {
			if (event.pointerType === "" && event.isTrusted) return true;
			if (android && event.pointerType) return event.type === "click" && event.buttons === 1;
			return event.detail === 0 && !event.pointerType;
		}
		function isVirtualPointerEvent(event) {
			if (jsdom) return false;
			return !android && event.width === 0 && event.height === 0 || android && event.width === 1 && event.height === 1 && event.pressure === 0 && event.detail === 0 && event.pointerType === "mouse" || event.width < 1 && event.height < 1 && event.pressure === 0 && event.detail === 0 && event.pointerType === "touch";
		}
		function isClickLikeEvent(event) {
			const type = event.type;
			return type === "click" || type === "mousedown" || type === "keydown" || type === "keyup";
		}
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
		var FOCUSABLE_ATTRIBUTE = "data-base-ui-focusable";
		//#endregion
		//#region node_modules/@base-ui/react/internals/shadowDom.mjs
		function activeElement(doc) {
			let element = doc.activeElement;
			while (element?.shadowRoot?.activeElement != null) element = element.shadowRoot.activeElement;
			return element;
		}
		function contains(parent, child) {
			if (!parent || !child) return false;
			const rootNode = child.getRootNode?.();
			if (parent.contains(child)) return true;
			if (rootNode && isShadowRoot(rootNode)) {
				let next = child;
				while (next) {
					if (parent === next) return true;
					next = next.parentNode || next.host;
				}
			}
			return false;
		}
		function getTarget(event) {
			if ("composedPath" in event) return event.composedPath()[0];
			return event.target;
		}
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
		function isEventTargetWithin(event, node) {
			if (node == null) return false;
			if ("composedPath" in event) return event.composedPath().includes(node);
			const eventAgain = event;
			return eventAgain.target != null && node.contains(eventAgain.target);
		}
		function isRootElement(element) {
			return element.matches("html,body");
		}
		function isTypeableElement(element) {
			return isHTMLElement(element) && element.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
		}
		function isTypeableCombobox(element) {
			if (!element) return false;
			return element.getAttribute("role") === "combobox" && isTypeableElement(element);
		}
		function getFloatingFocusElement(floatingElement) {
			if (!floatingElement) return null;
			return floatingElement.hasAttribute("data-base-ui-focusable") ? floatingElement : floatingElement.querySelector(`[data-base-ui-focusable]`) || floatingElement;
		}
		//#endregion
		//#region node_modules/@base-ui/utils/addEventListener.mjs
		/**
		* Adds an event listener and returns a cleanup function to remove it.
		*/
		function addEventListener(target, type, listener, options) {
			target.addEventListener(type, listener, options);
			return () => {
				target.removeEventListener(type, listener, options);
			};
		}
		//#endregion
		//#region node_modules/@base-ui/utils/mergeCleanups.mjs
		/**
		* Combines multiple cleanup functions into a single cleanup function.
		*/
		function mergeCleanups(...cleanups) {
			return () => {
				for (let i = 0; i < cleanups.length; i += 1) {
					const cleanup = cleanups[i];
					if (cleanup) cleanup();
				}
			};
		}
		//#endregion
		//#region node_modules/@base-ui/utils/useValueAsRef.mjs
		/**
		* Untracks the provided value by turning it into a ref to remove its reactivity.
		*
		* Used to access the passed value inside `React.useEffect` without causing the effect to re-run when the value changes.
		*/
		function useValueAsRef(value) {
			const latest = useRefWithInit(createLatestRef, value).current;
			latest.next = value;
			useIsoLayoutEffect(latest.effect);
			return latest;
		}
		function createLatestRef(value) {
			const latest = {
				current: value,
				next: value,
				effect: () => {
					latest.current = latest.next;
				}
			};
			return latest;
		}
		//#endregion
		//#region node_modules/@base-ui/utils/useAnimationFrame.mjs
		/** Unlike `setTimeout`, rAF doesn't guarantee a positive integer return value, so we can't have
		* a monomorphic `uint` type with `0` meaning empty.
		* See warning note at:
		* https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame#return_value */
		var EMPTY = null;
		globalThis.requestAnimationFrame;
		var Scheduler = class {
			callbacks = [];
			callbacksCount = 0;
			nextId = 1;
			startId = 1;
			isScheduled = false;
			tick = (timestamp) => {
				this.isScheduled = false;
				const currentCallbacks = this.callbacks;
				const currentCallbacksCount = this.callbacksCount;
				this.callbacks = [];
				this.callbacksCount = 0;
				this.startId = this.nextId;
				if (currentCallbacksCount > 0) for (let i = 0; i < currentCallbacks.length; i += 1) currentCallbacks[i]?.(timestamp);
			};
			request(fn) {
				const id = this.nextId;
				this.nextId += 1;
				this.callbacks.push(fn);
				this.callbacksCount += 1;
				if (!this.isScheduled || false) {
					requestAnimationFrame(this.tick);
					this.isScheduled = true;
				}
				return id;
			}
			cancel(id) {
				const index = id - this.startId;
				if (index < 0 || index >= this.callbacks.length) return;
				this.callbacks[index] = null;
				this.callbacksCount -= 1;
			}
		};
		var scheduler = new Scheduler();
		var AnimationFrame = class AnimationFrame {
			static create() {
				return new AnimationFrame();
			}
			static request(fn) {
				return scheduler.request(fn);
			}
			static cancel(id) {
				return scheduler.cancel(id);
			}
			currentId = EMPTY;
			/**
			* Executes `fn` after `delay`, clearing any previously scheduled call.
			*/
			request(fn) {
				this.cancel();
				this.currentId = scheduler.request(() => {
					this.currentId = EMPTY;
					fn();
				});
			}
			cancel = () => {
				if (this.currentId !== EMPTY) {
					scheduler.cancel(this.currentId);
					this.currentId = EMPTY;
				}
			};
			disposeEffect = () => {
				return this.cancel;
			};
		};
		/**
		* A `requestAnimationFrame` with automatic cleanup and guard.
		*/
		function useAnimationFrame() {
			const timeout = useRefWithInit(AnimationFrame.create).current;
			useOnMount(timeout.disposeEffect);
			return timeout;
		}
		//#endregion
		//#region node_modules/@base-ui/utils/visuallyHidden.mjs
		var visuallyHiddenBase = {
			clipPath: "inset(50%)",
			overflow: "hidden",
			whiteSpace: "nowrap",
			border: 0,
			padding: 0,
			width: 1,
			height: 1,
			margin: -1
		};
		var visuallyHidden = {
			...visuallyHiddenBase,
			position: "fixed",
			top: 0,
			left: 0
		};
		({ ...visuallyHiddenBase });
		//#endregion
		//#region node_modules/@base-ui/react/utils/FocusGuard.mjs
		/**
		* @internal
		*/
		var FocusGuard = /*#__PURE__*/ react.forwardRef(function FocusGuard(props, ref) {
			const [role, setRole] = react.useState();
			useIsoLayoutEffect(() => {
				if (voiceOver && webkit) setRole("button");
			}, []);
			const restProps = {
				tabIndex: 0,
				role
			};
			return /*#__PURE__*/ (0, react_jsx_runtime.jsx)("span", {
				...props,
				ref,
				style: visuallyHidden,
				"aria-hidden": role ? void 0 : true,
				...restProps,
				"data-base-ui-focus-guard": ""
			});
		});
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/composite.mjs
		function isHiddenByStyles(styles) {
			return styles.visibility === "hidden" || styles.visibility === "collapse";
		}
		function isElementVisible(element, styles = element ? getComputedStyle$1(element) : null) {
			if (!element || !element.isConnected || !styles || isHiddenByStyles(styles)) return false;
			if (typeof element.checkVisibility === "function") return element.checkVisibility();
			return styles.display !== "none" && styles.display !== "contents";
		}
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
		var CANDIDATE_SELECTOR = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
		function getParentElement(element) {
			const assignedSlot = element.assignedSlot;
			if (assignedSlot) return assignedSlot;
			if (element.parentElement) return element.parentElement;
			const rootNode = element.getRootNode();
			return isShadowRoot(rootNode) ? rootNode.host : null;
		}
		function getDetailsSummary(details) {
			for (const child of Array.from(details.children)) if (getNodeName(child) === "summary") return child;
			return null;
		}
		function isWithinOpenDetailsSummary(element, details) {
			const summary = getDetailsSummary(details);
			return !!summary && (element === summary || contains(summary, element));
		}
		function isFocusableCandidate(element) {
			const nodeName = element ? getNodeName(element) : "";
			return element != null && element.matches(CANDIDATE_SELECTOR) && (nodeName !== "summary" || element.parentElement != null && getNodeName(element.parentElement) === "details" && getDetailsSummary(element.parentElement) === element) && (nodeName !== "details" || getDetailsSummary(element) == null) && (nodeName !== "input" || element.type !== "hidden");
		}
		function isFocusableElement(element) {
			if (!isFocusableCandidate(element) || !element.isConnected || element.matches(":disabled")) return false;
			for (let current = element; current; current = getParentElement(current)) {
				const isAncestor = current !== element;
				const isSlot = getNodeName(current) === "slot";
				if (current.hasAttribute("inert")) return false;
				if (isAncestor && getNodeName(current) === "details" && !current.open && !isWithinOpenDetailsSummary(element, current) || current.hasAttribute("hidden") || !isSlot && !isVisibleInTabbableTree(current, isAncestor)) return false;
			}
			return true;
		}
		function isVisibleInTabbableTree(element, isAncestor) {
			const styles = getComputedStyle$1(element);
			if (!isAncestor) return isElementVisible(element, styles);
			return styles.display !== "none";
		}
		function getTabIndex(element) {
			const tabIndex = element.tabIndex;
			if (tabIndex < 0) {
				const nodeName = getNodeName(element);
				if (nodeName === "details" || nodeName === "audio" || nodeName === "video" || isHTMLElement(element) && element.isContentEditable) return 0;
			}
			return tabIndex;
		}
		function getNamedRadioInput(element) {
			if (getNodeName(element) !== "input") return null;
			const input = element;
			return input.type === "radio" && input.name !== "" ? input : null;
		}
		function isTabbableRadio(element, candidates) {
			const input = getNamedRadioInput(element);
			if (!input) return true;
			const checkedRadio = candidates.find((candidate) => {
				const radio = getNamedRadioInput(candidate);
				return radio?.name === input.name && radio.form === input.form && radio.checked;
			});
			if (checkedRadio) return checkedRadio === input;
			return candidates.find((candidate) => {
				const radio = getNamedRadioInput(candidate);
				return radio?.name === input.name && radio.form === input.form;
			}) === input;
		}
		function getComposedChildren(container) {
			if (isHTMLElement(container) && getNodeName(container) === "slot") {
				const assignedElements = container.assignedElements({ flatten: true });
				if (assignedElements.length > 0) return assignedElements;
			}
			if (isHTMLElement(container) && container.shadowRoot) return Array.from(container.shadowRoot.children);
			return Array.from(container.children);
		}
		function appendCandidates(container, list) {
			getComposedChildren(container).forEach((child) => {
				if (isFocusableCandidate(child)) list.push(child);
				appendCandidates(child, list);
			});
		}
		function appendMatchingElements(container, selector, list) {
			getComposedChildren(container).forEach((child) => {
				if (isHTMLElement(child) && child.matches(selector)) list.push(child);
				appendMatchingElements(child, selector, list);
			});
		}
		function isTabbable(element) {
			return isFocusableElement(element) && getTabIndex(element) >= 0;
		}
		function focusable(container) {
			const candidates = [];
			appendCandidates(container, candidates);
			return candidates.filter(isFocusableElement);
		}
		function tabbable(container) {
			const candidates = focusable(container);
			return candidates.filter((element) => getTabIndex(element) >= 0 && isTabbableRadio(element, candidates));
		}
		function getTabbableIn(container, dir) {
			const list = tabbable(container);
			const len = list.length;
			if (len === 0) return;
			const active = activeElement(ownerDocument(container));
			const index = list.indexOf(active);
			return list[index === -1 ? dir === 1 ? 0 : len - 1 : index + dir];
		}
		function getNextTabbable(referenceElement) {
			return getTabbableIn(ownerDocument(referenceElement).body, 1) || referenceElement;
		}
		function getPreviousTabbable(referenceElement) {
			return getTabbableIn(ownerDocument(referenceElement).body, -1) || referenceElement;
		}
		function isOutsideEvent(event, container) {
			const containerElement = container || event.currentTarget;
			const relatedTarget = event.relatedTarget;
			return !relatedTarget || !contains(containerElement, relatedTarget);
		}
		function disableFocusInside(container) {
			tabbable(container).forEach((element) => {
				element.dataset.tabindex = element.getAttribute("tabindex") || "";
				element.setAttribute("tabindex", "-1");
			});
		}
		function enableFocusInside(container) {
			const elements = [];
			appendMatchingElements(container, "[data-tabindex]", elements);
			elements.forEach((element) => {
				const tabindex = element.dataset.tabindex;
				delete element.dataset.tabindex;
				if (tabindex) element.setAttribute("tabindex", tabindex);
				else element.removeAttribute("tabindex");
			});
		}
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
		function getNodeChildren(nodes, id, onlyOpenChildren = true) {
			return nodes.filter((node) => node.parentId === id).flatMap((child) => [...!onlyOpenChildren || child.context?.open ? [child] : [], ...getNodeChildren(nodes, child.id, onlyOpenChildren)]);
		}
		function getNodeAncestors(nodes, id) {
			let allAncestors = [];
			let currentParentId = nodes.find((node) => node.id === id)?.parentId;
			while (currentParentId) {
				const currentNode = nodes.find((node) => node.id === currentParentId);
				currentParentId = currentNode?.parentId;
				if (currentNode) allAncestors = allAncestors.concat(currentNode);
			}
			return allAncestors;
		}
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
		function createAttribute(name) {
			return `data-base-ui-${name}`;
		}
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
		var rafId = 0;
		function enqueueFocus(el, options = {}) {
			const { preventScroll = false, sync = false, shouldFocus } = options;
			cancelAnimationFrame(rafId);
			function exec() {
				if (shouldFocus && !shouldFocus()) return;
				el?.focus({ preventScroll });
			}
			if (sync) {
				exec();
				return NOOP;
			}
			const currentRafId = requestAnimationFrame(exec);
			rafId = currentRafId;
			return () => {
				if (rafId === currentRafId) {
					cancelAnimationFrame(currentRafId);
					rafId = 0;
				}
			};
		}
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
		var counters = {
			inert: /* @__PURE__ */ new WeakMap(),
			"aria-hidden": /* @__PURE__ */ new WeakMap()
		};
		var markerName = "data-base-ui-inert";
		var uncontrolledElementsSets = {
			inert: /* @__PURE__ */ new WeakSet(),
			"aria-hidden": /* @__PURE__ */ new WeakSet()
		};
		var markerCounterMap = /* @__PURE__ */ new WeakMap();
		var lockCount = 0;
		function getUncontrolledElementsSet(controlAttribute) {
			return uncontrolledElementsSets[controlAttribute];
		}
		function unwrapHost(node) {
			if (!node) return null;
			return isShadowRoot(node) ? node.host : unwrapHost(node.parentNode);
		}
		var correctElements = (parent, targets) => targets.map((target) => {
			if (parent.contains(target)) return target;
			const correctedTarget = unwrapHost(target);
			if (parent.contains(correctedTarget)) return correctedTarget;
			return null;
		}).filter((x) => x != null);
		var buildKeepSet = (targets) => {
			const keep = /* @__PURE__ */ new Set();
			targets.forEach((target) => {
				let node = target;
				while (node && !keep.has(node)) {
					keep.add(node);
					node = node.parentNode;
				}
			});
			return keep;
		};
		var collectOutsideElements = (root, keepElements, stopElements) => {
			const outside = [];
			const walk = (parent) => {
				if (!parent || stopElements.has(parent)) return;
				Array.from(parent.children).forEach((node) => {
					if (getNodeName(node) === "script") return;
					if (keepElements.has(node)) walk(node);
					else outside.push(node);
				});
			};
			walk(root);
			return outside;
		};
		function applyAttributeToOthers(uncorrectedAvoidElements, body, ariaHidden, inert, { mark = true }) {
			let controlAttribute = null;
			if (inert) controlAttribute = "inert";
			else if (ariaHidden) controlAttribute = "aria-hidden";
			let counterMap = null;
			let uncontrolledElementsSet = null;
			const avoidElements = correctElements(body, uncorrectedAvoidElements);
			const markerTargets = mark ? collectOutsideElements(body, buildKeepSet(avoidElements), new Set(avoidElements)) : [];
			const hiddenElements = [];
			const markedElements = [];
			if (controlAttribute) {
				const map = counters[controlAttribute];
				const currentUncontrolledElementsSet = getUncontrolledElementsSet(controlAttribute);
				uncontrolledElementsSet = currentUncontrolledElementsSet;
				counterMap = map;
				const ariaLiveElements = correctElements(body, Array.from(body.querySelectorAll("[aria-live]")));
				const controlElements = avoidElements.concat(ariaLiveElements);
				collectOutsideElements(body, buildKeepSet(controlElements), new Set(controlElements)).forEach((node) => {
					const attr = node.getAttribute(controlAttribute);
					const alreadyHidden = attr !== null && attr !== "false";
					const counterValue = (map.get(node) || 0) + 1;
					map.set(node, counterValue);
					hiddenElements.push(node);
					if (counterValue === 1 && alreadyHidden) currentUncontrolledElementsSet.add(node);
					if (!alreadyHidden) node.setAttribute(controlAttribute, controlAttribute === "inert" ? "" : "true");
				});
			}
			if (mark) markerTargets.forEach((node) => {
				const markerValue = (markerCounterMap.get(node) || 0) + 1;
				markerCounterMap.set(node, markerValue);
				markedElements.push(node);
				if (markerValue === 1) node.setAttribute(markerName, "");
			});
			lockCount += 1;
			return () => {
				if (counterMap) hiddenElements.forEach((element) => {
					const counterValue = (counterMap.get(element) || 0) - 1;
					counterMap.set(element, counterValue);
					if (!counterValue) {
						if (!uncontrolledElementsSet?.has(element) && controlAttribute) element.removeAttribute(controlAttribute);
						uncontrolledElementsSet?.delete(element);
					}
				});
				if (mark) markedElements.forEach((element) => {
					const markerValue = (markerCounterMap.get(element) || 0) - 1;
					markerCounterMap.set(element, markerValue);
					if (!markerValue) element.removeAttribute(markerName);
				});
				lockCount -= 1;
				if (!lockCount) {
					counters.inert = /* @__PURE__ */ new WeakMap();
					counters["aria-hidden"] = /* @__PURE__ */ new WeakMap();
					uncontrolledElementsSets.inert = /* @__PURE__ */ new WeakSet();
					uncontrolledElementsSets["aria-hidden"] = /* @__PURE__ */ new WeakSet();
					markerCounterMap = /* @__PURE__ */ new WeakMap();
				}
			};
		}
		function markOthers(avoidElements, options = {}) {
			const { ariaHidden = false, inert = false, mark = true } = options;
			const body = ownerDocument(avoidElements[0]).body;
			return applyAttributeToOthers(avoidElements, body, ariaHidden, inert, { mark });
		}
		var BASE_UI_SWIPE_IGNORE_ATTRIBUTE = "data-base-ui-swipe-ignore";
		var LEGACY_SWIPE_IGNORE_ATTRIBUTE = "data-swipe-ignore";
		`${BASE_UI_SWIPE_IGNORE_ATTRIBUTE}`;
		`${LEGACY_SWIPE_IGNORE_ATTRIBUTE}`;
		/**
		* Special visually hidden styles for the aria-owns owner element to ensure owned element
		* accessibility in iOS/Safari/VoiceControl.
		* The owner element is an empty span, so most of the common visually hidden styles are not needed.
		* @see https://github.com/floating-ui/floating-ui/issues/3403
		*/
		var ownerVisuallyHidden = {
			clipPath: "inset(50%)",
			position: "fixed",
			top: 0,
			left: 0
		};
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/components/FloatingPortal.mjs
		var PortalContext = /*#__PURE__*/ react.createContext(null);
		var usePortalContext = () => react.useContext(PortalContext);
		var attr = createAttribute("portal");
		function useFloatingPortalNode(props = {}) {
			const { ref, container: containerProp, componentProps = EMPTY_OBJECT, elementProps } = props;
			const uniqueId = useId();
			const parentPortalNode = usePortalContext()?.portalNode;
			const [containerElement, setContainerElement] = react.useState(null);
			const [portalNode, setPortalNode] = react.useState(null);
			const setPortalNodeRef = useStableCallback((node) => {
				if (node !== null) setPortalNode(node);
			});
			const containerRef = react.useRef(null);
			useIsoLayoutEffect(() => {
				if (containerProp === null) {
					if (containerRef.current) {
						containerRef.current = null;
						setPortalNode(null);
						setContainerElement(null);
					}
					return;
				}
				const resolvedContainer = (containerProp && (isNode(containerProp) ? containerProp : containerProp.current)) ?? parentPortalNode ?? document.body;
				if (resolvedContainer == null) {
					if (containerRef.current) {
						containerRef.current = null;
						setPortalNode(null);
						setContainerElement(null);
					}
					return;
				}
				if (containerRef.current !== resolvedContainer) {
					containerRef.current = resolvedContainer;
					setPortalNode(null);
					setContainerElement(resolvedContainer);
				}
			}, [containerProp, parentPortalNode]);
			const portalElement = useRenderElement("div", componentProps, {
				ref: [ref, setPortalNodeRef],
				props: [{
					id: uniqueId,
					[attr]: ""
				}, elementProps]
			});
			const portalSubtree = containerElement && portalElement ? /*#__PURE__*/ react_dom.createPortal(portalElement, containerElement) : null;
			return {
				node: portalNode,
				nodeId: /*#__PURE__*/ react.isValidElement(portalElement) ? portalElement.props.id : void 0,
				subtree: portalSubtree
			};
		}
		/**
		* Portals the floating element into a given container element — by default,
		* outside of the app root and into the body.
		* This is necessary to ensure the floating element can appear outside any
		* potential parent containers that cause clipping (such as `overflow: hidden`),
		* while retaining its location in the React tree.
		* @see https://floating-ui.com/docs/FloatingPortal
		* @internal
		*/
		var FloatingPortal = /*#__PURE__*/ react.forwardRef(function FloatingPortal(componentProps, forwardedRef) {
			const { render, className, style, children, container, ...elementProps } = componentProps;
			const { node: portalNode, nodeId: portalNodeId, subtree: portalSubtree } = useFloatingPortalNode({
				container,
				ref: forwardedRef,
				componentProps,
				elementProps
			});
			const beforeOutsideRef = react.useRef(null);
			const afterOutsideRef = react.useRef(null);
			const beforeInsideRef = react.useRef(null);
			const afterInsideRef = react.useRef(null);
			const [focusManagerState, setFocusManagerState] = react.useState(null);
			const focusInsideDisabledRef = react.useRef(false);
			const modal = focusManagerState?.modal;
			const open = focusManagerState?.open;
			const shouldRenderGuards = !!focusManagerState && !focusManagerState.modal && focusManagerState.open && !!portalNode;
			react.useEffect(() => {
				if (!portalNode || modal) return;
				function onFocus(event) {
					if (portalNode && event.relatedTarget && isOutsideEvent(event)) {
						if (event.type === "focusin") {
							if (focusInsideDisabledRef.current) {
								enableFocusInside(portalNode);
								focusInsideDisabledRef.current = false;
							}
						} else {
							disableFocusInside(portalNode);
							focusInsideDisabledRef.current = true;
						}
					}
				}
				return mergeCleanups(addEventListener(portalNode, "focusin", onFocus, true), addEventListener(portalNode, "focusout", onFocus, true));
			}, [portalNode, modal]);
			useIsoLayoutEffect(() => {
				if (!portalNode || open !== true || !focusInsideDisabledRef.current) return;
				enableFocusInside(portalNode);
				focusInsideDisabledRef.current = false;
			}, [open, portalNode]);
			const portalContextValue = react.useMemo(() => ({
				beforeOutsideRef,
				afterOutsideRef,
				beforeInsideRef,
				afterInsideRef,
				portalNode,
				setFocusManagerState
			}), [portalNode]);
			return /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(react.Fragment, { children: [portalSubtree, /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(PortalContext.Provider, {
				value: portalContextValue,
				children: [
					shouldRenderGuards && portalNode && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FocusGuard, {
						"data-type": "outside",
						ref: beforeOutsideRef,
						onFocus: (event) => {
							if (isOutsideEvent(event, portalNode)) beforeInsideRef.current?.focus();
							else getPreviousTabbable(focusManagerState ? focusManagerState.domReference : null)?.focus();
						}
					}),
					shouldRenderGuards && portalNode && /*#__PURE__*/ (0, react_jsx_runtime.jsx)("span", {
						"aria-owns": portalNodeId,
						style: ownerVisuallyHidden
					}),
					portalNode && /*#__PURE__*/ react_dom.createPortal(children, portalNode),
					shouldRenderGuards && portalNode && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FocusGuard, {
						"data-type": "outside",
						ref: afterOutsideRef,
						onFocus: (event) => {
							if (isOutsideEvent(event, portalNode)) afterInsideRef.current?.focus();
							else {
								getNextTabbable(focusManagerState ? focusManagerState.domReference : null)?.focus();
								if (focusManagerState?.closeOnFocusOut) focusManagerState?.onOpenChange(false, createChangeEventDetails("focus-out", event.nativeEvent));
							}
						}
					})
				]
			})] });
		});
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
		function createEventEmitter() {
			const map = /* @__PURE__ */ new Map();
			return {
				emit(event, data) {
					map.get(event)?.forEach((listener) => listener(data));
				},
				on(event, listener) {
					if (!map.has(event)) map.set(event, /* @__PURE__ */ new Set());
					map.get(event).add(listener);
				},
				off(event, listener) {
					map.get(event)?.delete(listener);
				}
			};
		}
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/components/FloatingTree.mjs
		var FloatingNodeContext = /*#__PURE__*/ react.createContext(null);
		var FloatingTreeContext = /*#__PURE__*/ react.createContext(null);
		var useFloatingParentNodeId = () => react.useContext(FloatingNodeContext)?.id || null;
		/**
		* Returns the nearest floating tree context, if available.
		*/
		var useFloatingTree = (externalTree) => {
			const contextTree = react.useContext(FloatingTreeContext);
			return externalTree ?? contextTree;
		};
		//#endregion
		//#region node_modules/@base-ui/react/utils/resolveRef.mjs
		/**
		* If the provided argument is a ref object, returns its `current` value.
		* Otherwise, returns the argument itself.
		*/
		function resolveRef(maybeRef) {
			if (maybeRef == null) return maybeRef;
			return "current" in maybeRef ? maybeRef.current : maybeRef;
		}
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
		function getEventType(event, lastInteractionType) {
			const win = getWindow(getTarget(event));
			if (event instanceof win.KeyboardEvent) return "keyboard";
			if (event instanceof win.FocusEvent) return lastInteractionType || "keyboard";
			if ("pointerType" in event) return event.pointerType || "keyboard";
			if ("touches" in event) return "touch";
			if (event instanceof win.MouseEvent) return lastInteractionType || (event.detail === 0 ? "keyboard" : "mouse");
			return "";
		}
		var LIST_LIMIT = 20;
		var previouslyFocusedElements = [];
		function clearDisconnectedPreviouslyFocusedElements() {
			previouslyFocusedElements = previouslyFocusedElements.filter((entry) => {
				return entry.deref()?.isConnected;
			});
		}
		function addPreviouslyFocusedElement(element) {
			clearDisconnectedPreviouslyFocusedElements();
			if (element && getNodeName(element) !== "body") {
				previouslyFocusedElements.push(new WeakRef(element));
				if (previouslyFocusedElements.length > LIST_LIMIT) previouslyFocusedElements = previouslyFocusedElements.slice(-20);
			}
		}
		function getPreviouslyFocusedElement() {
			clearDisconnectedPreviouslyFocusedElements();
			return previouslyFocusedElements[previouslyFocusedElements.length - 1]?.deref();
		}
		function getFirstTabbableElement(container) {
			if (!container) return null;
			if (isTabbable(container)) return container;
			return tabbable(container)[0] || container;
		}
		function handleTabIndex(floatingFocusElement) {
			if (floatingFocusElement.hasAttribute("tabindex") && !floatingFocusElement.hasAttribute("data-tabindex")) return;
			if (!floatingFocusElement.getAttribute("role")?.includes("dialog")) return;
			const tabbableContent = focusable(floatingFocusElement).filter((element) => {
				const dataTabIndex = element.getAttribute("data-tabindex") || "";
				return isTabbable(element) || element.hasAttribute("data-tabindex") && !dataTabIndex.startsWith("-");
			});
			const tabIndex = floatingFocusElement.getAttribute("tabindex");
			if (tabbableContent.length === 0) {
				if (tabIndex !== "0") {
					floatingFocusElement.setAttribute("tabindex", "0");
					floatingFocusElement.setAttribute("data-tabindex", "0");
				}
			} else if (tabIndex !== "-1" || floatingFocusElement.hasAttribute("data-tabindex") && floatingFocusElement.getAttribute("data-tabindex") !== "-1") {
				floatingFocusElement.setAttribute("tabindex", "-1");
				floatingFocusElement.setAttribute("data-tabindex", "-1");
			}
		}
		/**
		* Provides focus management for the floating element.
		* @see https://floating-ui.com/docs/FloatingFocusManager
		* @internal
		*/
		function FloatingFocusManager(props) {
			const { context, children, disabled = false, initialFocus = true, returnFocus = true, restoreFocus = false, modal = true, closeOnFocusOut = true, openInteractionType = "", nextFocusableElement, previousFocusableElement, beforeContentFocusGuardRef, externalTree, getInsideElements } = props;
			const store = "rootStore" in context ? context.rootStore : context;
			const open = store.useState("open");
			const domReference = store.useState("domReferenceElement");
			const floating = store.useState("floatingElement");
			const { events, dataRef } = store.context;
			const getNodeId = useStableCallback(() => dataRef.current.floatingContext?.nodeId);
			const ignoreInitialFocus = initialFocus === false;
			const isUntrappedTypeableCombobox = isTypeableCombobox(domReference) && ignoreInitialFocus;
			const initialFocusRef = useValueAsRef(initialFocus);
			const returnFocusRef = useValueAsRef(returnFocus);
			const openInteractionTypeRef = useValueAsRef(openInteractionType);
			const openRef = useValueAsRef(open);
			const tree = useFloatingTree(externalTree);
			const portalContext = usePortalContext();
			const preventReturnFocusRef = react.useRef(false);
			const isPointerDownRef = react.useRef(false);
			const pointerDownOutsideRef = react.useRef(false);
			const lastFocusedTabbableRef = react.useRef(null);
			const closeTypeRef = react.useRef("");
			const lastInteractionTypeRef = react.useRef("");
			const beforeGuardRef = react.useRef(null);
			const afterGuardRef = react.useRef(null);
			const mergedBeforeGuardRef = useMergedRefs(beforeGuardRef, beforeContentFocusGuardRef, portalContext?.beforeInsideRef);
			const mergedAfterGuardRef = useMergedRefs(afterGuardRef, portalContext?.afterInsideRef);
			const blurTimeout = useTimeout();
			const pointerDownTimeout = useTimeout();
			const restoreFocusFrame = useAnimationFrame();
			const isInsidePortal = portalContext != null;
			const floatingFocusElement = getFloatingFocusElement(floating);
			const getTabbableContent = useStableCallback((container = floatingFocusElement) => {
				return container ? tabbable(container) : [];
			});
			const getResolvedInsideElements = useStableCallback(() => getInsideElements?.().filter((element) => element != null) ?? []);
			react.useEffect(() => {
				if (disabled || !modal) return;
				function onKeyDown(event) {
					if (event.key === "Tab") {
						if (contains(floatingFocusElement, activeElement(ownerDocument(floatingFocusElement))) && getTabbableContent().length === 0 && !isUntrappedTypeableCombobox) stopEvent(event);
					}
				}
				return addEventListener(ownerDocument(floatingFocusElement), "keydown", onKeyDown);
			}, [
				disabled,
				floatingFocusElement,
				modal,
				isUntrappedTypeableCombobox,
				getTabbableContent
			]);
			react.useEffect(() => {
				if (disabled || !open) return;
				const doc = ownerDocument(floatingFocusElement);
				function clearPointerDownOutside() {
					pointerDownOutsideRef.current = false;
				}
				function onPointerDown(event) {
					const target = getTarget(event);
					const insideElements = getResolvedInsideElements();
					const pointerTargetInside = contains(floating, target) || contains(domReference, target) || contains(portalContext?.portalNode, target) || insideElements.some((element) => element === target || contains(element, target));
					pointerDownOutsideRef.current = !pointerTargetInside;
					lastInteractionTypeRef.current = event.pointerType || "keyboard";
					if (target?.closest(`[data-base-ui-click-trigger]`)) {
						isPointerDownRef.current = true;
						pointerDownTimeout.start(0, () => {
							isPointerDownRef.current = false;
						});
					}
				}
				function onKeyDown() {
					lastInteractionTypeRef.current = "keyboard";
				}
				return mergeCleanups(addEventListener(doc, "pointerdown", onPointerDown, true), addEventListener(doc, "pointerup", clearPointerDownOutside, true), addEventListener(doc, "pointercancel", clearPointerDownOutside, true), addEventListener(doc, "keydown", onKeyDown, true), clearPointerDownOutside);
			}, [
				disabled,
				floating,
				domReference,
				floatingFocusElement,
				open,
				portalContext,
				pointerDownTimeout,
				getResolvedInsideElements
			]);
			react.useEffect(() => {
				if (disabled || !closeOnFocusOut) return;
				const doc = ownerDocument(floatingFocusElement);
				function handlePointerDown() {
					isPointerDownRef.current = true;
					pointerDownTimeout.start(0, () => {
						isPointerDownRef.current = false;
					});
				}
				function handleFocusIn(event) {
					const target = getTarget(event);
					if (isTabbable(target)) lastFocusedTabbableRef.current = target;
				}
				function handleFocusOutside(event) {
					const relatedTarget = event.relatedTarget;
					const currentTarget = event.currentTarget;
					const target = getTarget(event);
					if (modal && relatedTarget == null && target != null && contains(floating, target)) addPreviouslyFocusedElement(target);
					queueMicrotask(() => {
						const nodeId = getNodeId();
						const triggers = store.context.triggerElements;
						const insideElements = getResolvedInsideElements();
						const isRelatedFocusGuard = relatedTarget?.hasAttribute(createAttribute("focus-guard")) && [
							beforeGuardRef.current,
							afterGuardRef.current,
							portalContext?.beforeInsideRef.current,
							portalContext?.afterInsideRef.current,
							portalContext?.beforeOutsideRef.current,
							portalContext?.afterOutsideRef.current,
							resolveRef(previousFocusableElement),
							resolveRef(nextFocusableElement)
						].includes(relatedTarget);
						const movedToUnrelatedNode = !(contains(domReference, relatedTarget) || contains(floating, relatedTarget) || contains(relatedTarget, floating) || contains(portalContext?.portalNode, relatedTarget) || insideElements.some((element) => element === relatedTarget || contains(element, relatedTarget)) || triggers.hasMatchingElement((trigger) => contains(trigger, relatedTarget)) || isRelatedFocusGuard || tree && (getNodeChildren(tree.nodesRef.current, nodeId).find((node) => contains(node.context?.elements.floating, relatedTarget) || contains(node.context?.elements.domReference, relatedTarget)) || getNodeAncestors(tree.nodesRef.current, nodeId).find((node) => [node.context?.elements.floating, getFloatingFocusElement(node.context?.elements.floating)].includes(relatedTarget) || node.context?.elements.domReference === relatedTarget)));
						if (currentTarget === domReference && floatingFocusElement) handleTabIndex(floatingFocusElement);
						if (restoreFocus && currentTarget !== domReference && !isElementVisible(target) && activeElement(doc) === doc.body) {
							if (isHTMLElement(floatingFocusElement)) {
								floatingFocusElement.focus();
								if (restoreFocus === "popup") {
									restoreFocusFrame.request(() => {
										floatingFocusElement.focus();
									});
									return;
								}
							}
							const tabbableContent = getTabbableContent();
							const prevTabbable = lastFocusedTabbableRef.current;
							const nodeToFocus = (prevTabbable && tabbableContent.includes(prevTabbable) ? prevTabbable : null) || tabbableContent[tabbableContent.length - 1] || floatingFocusElement;
							if (isHTMLElement(nodeToFocus)) nodeToFocus.focus();
						}
						if (dataRef.current.insideReactTree) {
							dataRef.current.insideReactTree = false;
							return;
						}
						if ((isUntrappedTypeableCombobox ? true : !modal) && relatedTarget && movedToUnrelatedNode && !isPointerDownRef.current && (isUntrappedTypeableCombobox || relatedTarget !== getPreviouslyFocusedElement())) {
							preventReturnFocusRef.current = true;
							store.setOpen(false, createChangeEventDetails(focusOut, event));
						}
					});
				}
				function markInsideReactTree() {
					if (pointerDownOutsideRef.current) return;
					dataRef.current.insideReactTree = true;
					blurTimeout.start(0, () => {
						dataRef.current.insideReactTree = false;
					});
				}
				const domReferenceElement = isHTMLElement(domReference) ? domReference : null;
				if (!floating && !domReferenceElement) return;
				return mergeCleanups(domReferenceElement && addEventListener(domReferenceElement, "focusout", handleFocusOutside), domReferenceElement && addEventListener(domReferenceElement, "pointerdown", handlePointerDown), floating && addEventListener(floating, "focusin", handleFocusIn), floating && addEventListener(floating, "focusout", handleFocusOutside), floating && portalContext && addEventListener(floating, "focusout", markInsideReactTree, true));
			}, [
				disabled,
				domReference,
				floating,
				floatingFocusElement,
				modal,
				tree,
				portalContext,
				store,
				closeOnFocusOut,
				restoreFocus,
				getTabbableContent,
				isUntrappedTypeableCombobox,
				getNodeId,
				dataRef,
				blurTimeout,
				pointerDownTimeout,
				restoreFocusFrame,
				nextFocusableElement,
				previousFocusableElement,
				getResolvedInsideElements
			]);
			react.useEffect(() => {
				if (disabled || !floating || !open) return;
				const portalNodes = Array.from(portalContext?.portalNode?.querySelectorAll(`[${createAttribute("portal")}]`) || []);
				const rootAncestorComboboxDomReference = (tree ? getNodeAncestors(tree.nodesRef.current, getNodeId()) : []).find((node) => isTypeableCombobox(node.context?.elements.domReference || null))?.context?.elements.domReference;
				const ariaHiddenCleanup = markOthers([
					...[
						floating,
						...portalNodes,
						beforeGuardRef.current,
						afterGuardRef.current,
						portalContext?.beforeOutsideRef.current,
						portalContext?.afterOutsideRef.current,
						...getResolvedInsideElements()
					],
					rootAncestorComboboxDomReference,
					resolveRef(previousFocusableElement),
					resolveRef(nextFocusableElement),
					isUntrappedTypeableCombobox ? domReference : null
				].filter((x) => x != null), {
					ariaHidden: modal || isUntrappedTypeableCombobox,
					mark: false
				});
				const markerCleanup = markOthers([floating, ...portalNodes].filter((x) => x != null));
				return () => {
					markerCleanup();
					ariaHiddenCleanup();
				};
			}, [
				open,
				disabled,
				domReference,
				floating,
				modal,
				portalContext,
				isUntrappedTypeableCombobox,
				tree,
				getNodeId,
				nextFocusableElement,
				previousFocusableElement,
				getResolvedInsideElements
			]);
			useIsoLayoutEffect(() => {
				if (!open || disabled || !isHTMLElement(floatingFocusElement)) return;
				closeTypeRef.current = "";
				lastInteractionTypeRef.current = "";
				const doc = ownerDocument(floatingFocusElement);
				const previouslyFocusedElement = activeElement(doc);
				queueMicrotask(() => {
					const initialFocusValueOrFn = initialFocusRef.current;
					const resolvedInitialFocus = typeof initialFocusValueOrFn === "function" ? initialFocusValueOrFn(openInteractionTypeRef.current || "") : initialFocusValueOrFn;
					if (resolvedInitialFocus === void 0 || resolvedInitialFocus === false) return;
					if (contains(floatingFocusElement, previouslyFocusedElement)) return;
					let focusableElements = null;
					const getDefaultFocusElement = () => {
						if (focusableElements == null) focusableElements = getTabbableContent(floatingFocusElement);
						return focusableElements[0] || floatingFocusElement;
					};
					let elToFocus;
					if (resolvedInitialFocus === true || resolvedInitialFocus === null) elToFocus = getDefaultFocusElement();
					else elToFocus = resolveRef(resolvedInitialFocus);
					elToFocus = elToFocus || getDefaultFocusElement();
					const hadFocusInside = contains(floatingFocusElement, activeElement(doc));
					enqueueFocus(elToFocus, {
						preventScroll: elToFocus === floatingFocusElement,
						shouldFocus() {
							if (!openRef.current) return false;
							if (hadFocusInside) return true;
							const currentActiveElement = activeElement(doc);
							return !(currentActiveElement !== elToFocus && contains(floatingFocusElement, currentActiveElement));
						}
					});
				});
			}, [
				disabled,
				open,
				floatingFocusElement,
				getTabbableContent,
				initialFocusRef,
				openInteractionTypeRef,
				openRef
			]);
			useIsoLayoutEffect(() => {
				if (disabled || !floatingFocusElement) return;
				const doc = ownerDocument(floatingFocusElement);
				const elementFocusedBeforeOpen = activeElement(doc);
				const preferPreviousFocus = openInteractionTypeRef.current == null;
				addPreviouslyFocusedElement(elementFocusedBeforeOpen);
				function onOpenChangeLocal(details) {
					if (!details.open) closeTypeRef.current = getEventType(details.nativeEvent, lastInteractionTypeRef.current);
					if (details.reason === "trigger-hover" && details.nativeEvent.type === "mouseleave") preventReturnFocusRef.current = true;
					if (details.reason !== "outside-press") return;
					if (details.nested) preventReturnFocusRef.current = false;
					else if (isVirtualClick(details.nativeEvent) || isVirtualPointerEvent(details.nativeEvent)) preventReturnFocusRef.current = false;
					else {
						let isPreventScrollSupported = false;
						ownerDocument(floatingFocusElement).createElement("div").focus({ get preventScroll() {
							isPreventScrollSupported = true;
							return false;
						} });
						if (isPreventScrollSupported) preventReturnFocusRef.current = false;
						else preventReturnFocusRef.current = true;
					}
				}
				events.on("openchange", onOpenChangeLocal);
				function getReturnElement(closeType) {
					const returnFocusValueOrFn = returnFocusRef.current;
					let resolvedReturnFocusValue = typeof returnFocusValueOrFn === "function" ? returnFocusValueOrFn(closeType) : returnFocusValueOrFn;
					if (resolvedReturnFocusValue === void 0 || resolvedReturnFocusValue === false) return null;
					if (resolvedReturnFocusValue === null) resolvedReturnFocusValue = true;
					const referenceReturnElement = domReference?.isConnected ? domReference : null;
					const previousReturnElement = elementFocusedBeforeOpen?.isConnected && getNodeName(elementFocusedBeforeOpen) !== "body" ? elementFocusedBeforeOpen : null;
					let defaultReturnElement = preferPreviousFocus ? previousReturnElement || referenceReturnElement : referenceReturnElement || previousReturnElement;
					if (!defaultReturnElement) defaultReturnElement = getPreviouslyFocusedElement() || null;
					if (typeof resolvedReturnFocusValue === "boolean") return defaultReturnElement;
					return resolveRef(resolvedReturnFocusValue) || defaultReturnElement || null;
				}
				return () => {
					events.off("openchange", onOpenChangeLocal);
					const activeEl = activeElement(doc);
					const insideElements = getResolvedInsideElements();
					const isFocusInsideFloatingTree = contains(floating, activeEl) || insideElements.some((element) => element === activeEl || contains(element, activeEl)) || tree && getNodeChildren(tree.nodesRef.current, getNodeId(), false).some((node) => contains(node.context?.elements.floating, activeEl));
					const returnFocusValueOrFn = returnFocusRef.current;
					const closeType = closeTypeRef.current;
					const returnElement = getReturnElement(closeType);
					queueMicrotask(() => {
						const tabbableReturnElement = getFirstTabbableElement(returnElement);
						const hasExplicitReturnFocus = typeof returnFocusValueOrFn !== "boolean";
						if (returnFocusValueOrFn && !preventReturnFocusRef.current && isHTMLElement(tabbableReturnElement) && (!hasExplicitReturnFocus && tabbableReturnElement !== activeEl && activeEl !== doc.body ? isFocusInsideFloatingTree : true)) {
							const focusOptions = { preventScroll: true };
							if (closeType === "keyboard") focusOptions.focusVisible = true;
							tabbableReturnElement.focus(focusOptions);
						}
						preventReturnFocusRef.current = false;
					});
				};
			}, [
				disabled,
				floating,
				floatingFocusElement,
				returnFocusRef,
				openInteractionTypeRef,
				events,
				tree,
				domReference,
				getNodeId,
				getResolvedInsideElements
			]);
			useIsoLayoutEffect(() => {
				if (!webkit || open || !floating) return;
				const activeEl = activeElement(ownerDocument(floating));
				if (!isHTMLElement(activeEl) || !isTypeableElement(activeEl)) return;
				if (contains(floating, activeEl)) activeEl.blur();
			}, [open, floating]);
			useIsoLayoutEffect(() => {
				if (disabled || !portalContext) return;
				portalContext.setFocusManagerState({
					modal,
					closeOnFocusOut,
					open,
					onOpenChange: store.setOpen,
					domReference
				});
				return () => {
					portalContext.setFocusManagerState(null);
				};
			}, [
				disabled,
				portalContext,
				modal,
				open,
				store,
				closeOnFocusOut,
				domReference
			]);
			useIsoLayoutEffect(() => {
				if (disabled || !floatingFocusElement) return;
				handleTabIndex(floatingFocusElement);
				return () => {
					queueMicrotask(clearDisconnectedPreviouslyFocusedElements);
				};
			}, [disabled, floatingFocusElement]);
			const shouldRenderGuards = !disabled && (modal ? !isUntrappedTypeableCombobox : true) && (isInsidePortal || modal);
			return /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(react.Fragment, { children: [
				shouldRenderGuards && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FocusGuard, {
					"data-type": "inside",
					ref: mergedBeforeGuardRef,
					onFocus: (event) => {
						if (modal) {
							const els = getTabbableContent();
							enqueueFocus(els[els.length - 1]);
						} else if (portalContext?.portalNode) {
							preventReturnFocusRef.current = false;
							if (isOutsideEvent(event, portalContext.portalNode)) getNextTabbable(domReference)?.focus();
							else resolveRef(previousFocusableElement ?? portalContext.beforeOutsideRef)?.focus();
						}
					}
				}),
				children,
				shouldRenderGuards && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FocusGuard, {
					"data-type": "inside",
					ref: mergedAfterGuardRef,
					onFocus: (event) => {
						if (modal) enqueueFocus(getTabbableContent()[0]);
						else if (portalContext?.portalNode) {
							if (closeOnFocusOut) preventReturnFocusRef.current = true;
							if (isOutsideEvent(event, portalContext.portalNode)) getPreviousTabbable(domReference)?.focus();
							else resolveRef(nextFocusableElement ?? portalContext.afterOutsideRef)?.focus();
						}
					}
				})
			] });
		}
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
		function alwaysFalse() {
			return false;
		}
		function normalizeProp(normalizable) {
			return {
				escapeKey: typeof normalizable === "boolean" ? normalizable : normalizable?.escapeKey ?? false,
				outsidePress: typeof normalizable === "boolean" ? normalizable : normalizable?.outsidePress ?? true
			};
		}
		/**
		* Closes the floating element when a dismissal is requested — by default, when
		* the user presses the `escape` key or outside of the floating element.
		* @see https://floating-ui.com/docs/useDismiss
		*/
		function useDismiss(context, props = {}) {
			const { enabled = true, escapeKey: escapeKey$1 = true, outsidePress: outsidePressProp = true, outsidePressEvent = "sloppy", referencePress = alwaysFalse, bubbles, externalTree } = props;
			const store = "rootStore" in context ? context.rootStore : context;
			const open = store.useState("open");
			const floatingElement = store.useState("floatingElement");
			const { dataRef } = store.context;
			const tree = useFloatingTree(externalTree);
			const outsidePressFn = useStableCallback(typeof outsidePressProp === "function" ? outsidePressProp : () => false);
			const outsidePress$1 = typeof outsidePressProp === "function" ? outsidePressFn : outsidePressProp;
			const outsidePressEnabled = outsidePress$1 !== false;
			const getOutsidePressEventProp = useStableCallback(() => outsidePressEvent);
			const { escapeKey: escapeKeyBubbles, outsidePress: outsidePressBubbles } = normalizeProp(bubbles);
			const pressStartedInsideRef = react.useRef(false);
			const pressStartPreventedRef = react.useRef(false);
			const suppressNextOutsideClickRef = react.useRef(false);
			const isComposingRef = react.useRef(false);
			const currentPointerTypeRef = react.useRef("");
			const touchStateRef = react.useRef(null);
			const cancelDismissOnEndTimeout = useTimeout();
			const clearInsideReactTreeTimeout = useTimeout();
			const clearInsideReactTree = useStableCallback(() => {
				clearInsideReactTreeTimeout.clear();
				dataRef.current.insideReactTree = false;
			});
			const hasBlockingChild = useStableCallback((bubbleKey) => {
				const nodeId = dataRef.current.floatingContext?.nodeId;
				return (tree ? getNodeChildren(tree.nodesRef.current, nodeId) : []).some((child) => child.context?.open && !child.context.dataRef.current[bubbleKey]);
			});
			const isEventWithinOwnElements = useStableCallback((event) => {
				return isEventTargetWithin(event, store.select("floatingElement")) || isEventTargetWithin(event, store.select("domReferenceElement"));
			});
			const closeOnReferencePress = useStableCallback((event) => {
				if (!referencePress()) return;
				store.setOpen(false, createChangeEventDetails(triggerPress, event.nativeEvent));
			});
			const closeOnEscapeKeyDown = useStableCallback((event) => {
				if (!open || !enabled || !escapeKey$1 || event.key !== "Escape") return;
				if (isComposingRef.current) return;
				if (!escapeKeyBubbles && hasBlockingChild("__escapeKeyBubbles")) return;
				const eventDetails = createChangeEventDetails(escapeKey, isReactEvent(event) ? event.nativeEvent : event);
				store.setOpen(false, eventDetails);
				if (!eventDetails.isCanceled) event.preventDefault();
				if (!escapeKeyBubbles && !eventDetails.isPropagationAllowed) event.stopPropagation();
			});
			const markInsideReactTree = useStableCallback(() => {
				dataRef.current.insideReactTree = true;
				clearInsideReactTreeTimeout.start(0, clearInsideReactTree);
			});
			const markPressStartedInsideReactTree = useStableCallback((event) => {
				if (!open || !enabled || event.button !== 0) return;
				const target = getTarget(event.nativeEvent);
				if (!contains(store.select("floatingElement"), target)) return;
				if (!pressStartedInsideRef.current) {
					pressStartedInsideRef.current = true;
					pressStartPreventedRef.current = false;
				}
			});
			const markInsidePressStartPrevented = useStableCallback((event) => {
				if (!open || !enabled) return;
				if (!(event.defaultPrevented || event.nativeEvent.defaultPrevented)) return;
				if (pressStartedInsideRef.current) pressStartPreventedRef.current = true;
			});
			react.useEffect(() => {
				if (!open || !enabled) return clearInsideReactTree;
				dataRef.current.__escapeKeyBubbles = escapeKeyBubbles;
				dataRef.current.__outsidePressBubbles = outsidePressBubbles;
				const compositionTimeout = new Timeout();
				const preventedPressSuppressionTimeout = new Timeout();
				function handleCompositionStart() {
					compositionTimeout.clear();
					isComposingRef.current = true;
				}
				function handleCompositionEnd() {
					compositionTimeout.start(webkit ? 5 : 0, () => {
						isComposingRef.current = false;
					});
				}
				function suppressImmediateOutsideClickAfterPreventedStart() {
					suppressNextOutsideClickRef.current = true;
					preventedPressSuppressionTimeout.start(0, () => {
						suppressNextOutsideClickRef.current = false;
					});
				}
				function resetPressStartState() {
					pressStartedInsideRef.current = false;
					pressStartPreventedRef.current = false;
				}
				function getOutsidePressEvent() {
					const type = currentPointerTypeRef.current;
					const computedType = type === "pen" || !type ? "mouse" : type;
					const outsidePressEventValue = getOutsidePressEventProp();
					const resolved = typeof outsidePressEventValue === "function" ? outsidePressEventValue() : outsidePressEventValue;
					if (typeof resolved === "string") return resolved;
					return resolved[computedType];
				}
				function shouldIgnoreEvent(event) {
					const computedOutsidePressEvent = getOutsidePressEvent();
					return computedOutsidePressEvent === "intentional" && event.type !== "click" || computedOutsidePressEvent === "sloppy" && event.type === "click";
				}
				function isEventWithinFloatingTree(event) {
					const nodeId = dataRef.current.floatingContext?.nodeId;
					const targetIsInsideChildren = tree && getNodeChildren(tree.nodesRef.current, nodeId).some((node) => isEventTargetWithin(event, node.context?.elements.floating));
					return isEventWithinOwnElements(event) || targetIsInsideChildren;
				}
				function closeOnPressOutside(event) {
					if (shouldIgnoreEvent(event)) {
						if (event.type !== "click" && !isEventWithinOwnElements(event)) {
							preventedPressSuppressionTimeout.clear();
							suppressNextOutsideClickRef.current = false;
						}
						clearInsideReactTree();
						return;
					}
					if (dataRef.current.insideReactTree) {
						clearInsideReactTree();
						return;
					}
					const target = getTarget(event);
					const inertSelector = `[${createAttribute("inert")}]`;
					const targetRoot = isElement(target) ? target.getRootNode() : null;
					const markers = Array.from((isShadowRoot(targetRoot) ? targetRoot : ownerDocument(store.select("floatingElement"))).querySelectorAll(inertSelector));
					const triggers = store.context.triggerElements;
					if (target && (triggers.hasElement(target) || triggers.hasMatchingElement((trigger) => contains(trigger, target)))) return;
					let targetRootAncestor = isElement(target) ? target : null;
					while (targetRootAncestor && !isLastTraversableNode(targetRootAncestor)) {
						const nextParent = getParentNode(targetRootAncestor);
						if (isLastTraversableNode(nextParent) || !isElement(nextParent)) break;
						targetRootAncestor = nextParent;
					}
					if (markers.length && isElement(target) && !isRootElement(target) && !contains(target, store.select("floatingElement")) && markers.every((marker) => !contains(targetRootAncestor, marker))) return;
					if (isHTMLElement(target) && !("touches" in event)) {
						const lastTraversableNode = isLastTraversableNode(target);
						const style = getComputedStyle$1(target);
						const scrollRe = /auto|scroll/;
						const isScrollableX = lastTraversableNode || scrollRe.test(style.overflowX);
						const isScrollableY = lastTraversableNode || scrollRe.test(style.overflowY);
						const canScrollX = isScrollableX && target.clientWidth > 0 && target.scrollWidth > target.clientWidth;
						const canScrollY = isScrollableY && target.clientHeight > 0 && target.scrollHeight > target.clientHeight;
						const isRTL = style.direction === "rtl";
						const pressedVerticalScrollbar = canScrollY && (isRTL ? event.offsetX <= target.offsetWidth - target.clientWidth : event.offsetX > target.clientWidth);
						const pressedHorizontalScrollbar = canScrollX && event.offsetY > target.clientHeight;
						if (pressedVerticalScrollbar || pressedHorizontalScrollbar) return;
					}
					if (isEventWithinFloatingTree(event)) return;
					if (getOutsidePressEvent() === "intentional" && suppressNextOutsideClickRef.current) {
						preventedPressSuppressionTimeout.clear();
						suppressNextOutsideClickRef.current = false;
						return;
					}
					if (typeof outsidePress$1 === "function" && !outsidePress$1(event)) return;
					if (hasBlockingChild("__outsidePressBubbles")) return;
					store.setOpen(false, createChangeEventDetails(outsidePress, event));
					clearInsideReactTree();
				}
				function handlePointerDown(event) {
					if (getOutsidePressEvent() !== "sloppy" || event.pointerType === "touch" || !store.select("open") || !enabled || isEventWithinOwnElements(event)) return;
					closeOnPressOutside(event);
				}
				function handleTouchStart(event) {
					if (getOutsidePressEvent() !== "sloppy" || !store.select("open") || !enabled || isEventWithinOwnElements(event)) return;
					const touch = event.touches[0];
					if (touch) {
						touchStateRef.current = {
							startTime: Date.now(),
							startX: touch.clientX,
							startY: touch.clientY,
							dismissOnTouchEnd: false,
							dismissOnMouseDown: true
						};
						cancelDismissOnEndTimeout.start(1e3, () => {
							if (touchStateRef.current) {
								touchStateRef.current.dismissOnTouchEnd = false;
								touchStateRef.current.dismissOnMouseDown = false;
							}
						});
					}
				}
				function addTargetEventListenerOnce(event, listener) {
					const target = getTarget(event);
					if (!target) return;
					const unsubscribe = addEventListener(target, event.type, () => {
						listener(event);
						unsubscribe();
					});
				}
				function handleTouchStartCapture(event) {
					currentPointerTypeRef.current = "touch";
					addTargetEventListenerOnce(event, handleTouchStart);
				}
				function closeOnPressOutsideCapture(event) {
					cancelDismissOnEndTimeout.clear();
					if (event.type === "pointerdown") currentPointerTypeRef.current = event.pointerType;
					if (event.type === "mousedown" && touchStateRef.current && !touchStateRef.current.dismissOnMouseDown) return;
					addTargetEventListenerOnce(event, (targetEvent) => {
						if (targetEvent.type === "pointerdown") handlePointerDown(targetEvent);
						else closeOnPressOutside(targetEvent);
					});
				}
				function handlePressEndCapture(event) {
					if (!pressStartedInsideRef.current) return;
					const pressStartedInsideDefaultPrevented = pressStartPreventedRef.current;
					resetPressStartState();
					if (getOutsidePressEvent() !== "intentional") return;
					if (event.type === "pointercancel") {
						if (pressStartedInsideDefaultPrevented) suppressImmediateOutsideClickAfterPreventedStart();
						return;
					}
					if (isEventWithinFloatingTree(event)) return;
					if (pressStartedInsideDefaultPrevented) {
						suppressImmediateOutsideClickAfterPreventedStart();
						return;
					}
					if (typeof outsidePress$1 === "function" && !outsidePress$1(event)) return;
					preventedPressSuppressionTimeout.clear();
					suppressNextOutsideClickRef.current = true;
					clearInsideReactTree();
				}
				function handleTouchMove(event) {
					if (getOutsidePressEvent() !== "sloppy" || !touchStateRef.current || isEventWithinOwnElements(event)) return;
					const touch = event.touches[0];
					if (!touch) return;
					const deltaX = Math.abs(touch.clientX - touchStateRef.current.startX);
					const deltaY = Math.abs(touch.clientY - touchStateRef.current.startY);
					const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
					if (distance > 5) touchStateRef.current.dismissOnTouchEnd = true;
					if (distance > 10) {
						closeOnPressOutside(event);
						cancelDismissOnEndTimeout.clear();
						touchStateRef.current = null;
					}
				}
				function handleTouchMoveCapture(event) {
					addTargetEventListenerOnce(event, handleTouchMove);
				}
				function handleTouchEnd(event) {
					if (getOutsidePressEvent() !== "sloppy" || !touchStateRef.current || isEventWithinOwnElements(event)) return;
					if (touchStateRef.current.dismissOnTouchEnd) closeOnPressOutside(event);
					cancelDismissOnEndTimeout.clear();
					touchStateRef.current = null;
				}
				function handleTouchEndCapture(event) {
					addTargetEventListenerOnce(event, handleTouchEnd);
				}
				const doc = ownerDocument(floatingElement);
				const unsubscribe = mergeCleanups(escapeKey$1 && mergeCleanups(addEventListener(doc, "keydown", closeOnEscapeKeyDown), addEventListener(doc, "compositionstart", handleCompositionStart), addEventListener(doc, "compositionend", handleCompositionEnd)), outsidePressEnabled && mergeCleanups(addEventListener(doc, "click", closeOnPressOutsideCapture, true), addEventListener(doc, "pointerdown", closeOnPressOutsideCapture, true), addEventListener(doc, "pointerup", handlePressEndCapture, true), addEventListener(doc, "pointercancel", handlePressEndCapture, true), addEventListener(doc, "mousedown", closeOnPressOutsideCapture, true), addEventListener(doc, "mouseup", handlePressEndCapture, true), addEventListener(doc, "touchstart", handleTouchStartCapture, true), addEventListener(doc, "touchmove", handleTouchMoveCapture, true), addEventListener(doc, "touchend", handleTouchEndCapture, true)));
				return () => {
					unsubscribe();
					compositionTimeout.clear();
					preventedPressSuppressionTimeout.clear();
					resetPressStartState();
					suppressNextOutsideClickRef.current = false;
					clearInsideReactTree();
				};
			}, [
				dataRef,
				floatingElement,
				escapeKey$1,
				outsidePressEnabled,
				outsidePress$1,
				open,
				enabled,
				escapeKeyBubbles,
				outsidePressBubbles,
				closeOnEscapeKeyDown,
				clearInsideReactTree,
				getOutsidePressEventProp,
				hasBlockingChild,
				isEventWithinOwnElements,
				tree,
				store,
				cancelDismissOnEndTimeout
			]);
			const reference = react.useMemo(() => ({
				onKeyDown: closeOnEscapeKeyDown,
				onPointerDown: closeOnReferencePress,
				onClick: closeOnReferencePress
			}), [closeOnEscapeKeyDown, closeOnReferencePress]);
			const floating = react.useMemo(() => ({
				onKeyDown: closeOnEscapeKeyDown,
				onPointerDown: markInsidePressStartPrevented,
				onMouseDown: markInsidePressStartPrevented,
				onClickCapture: markInsideReactTree,
				onMouseDownCapture(event) {
					markInsideReactTree();
					markPressStartedInsideReactTree(event);
				},
				onPointerDownCapture(event) {
					markInsideReactTree();
					markPressStartedInsideReactTree(event);
				},
				onMouseUpCapture: markInsideReactTree,
				onTouchEndCapture: markInsideReactTree,
				onTouchMoveCapture: markInsideReactTree
			}), [
				closeOnEscapeKeyDown,
				markInsideReactTree,
				markPressStartedInsideReactTree,
				markInsidePressStartPrevented
			]);
			return react.useMemo(() => enabled ? {
				reference,
				floating,
				trigger: reference
			} : {}, [
				enabled,
				reference,
				floating
			]);
		}
		//#endregion
		//#region node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
		/**
		* @license React
		* use-sync-external-store-shim.production.js
		*
		* Copyright (c) Meta Platforms, Inc. and affiliates.
		*
		* This source code is licensed under the MIT license found in the
		* LICENSE file in the root directory of this source tree.
		*/
		var require_use_sync_external_store_shim_production = /* @__PURE__ */ __commonJSMin(((exports) => {
			var React$1 = require("react");
			function is(x, y) {
				return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
			}
			var objectIs = "function" === typeof Object.is ? Object.is : is;
			var useState = React$1.useState;
			var useEffect = React$1.useEffect;
			var useLayoutEffect = React$1.useLayoutEffect;
			var useDebugValue = React$1.useDebugValue;
			function useSyncExternalStore$2(subscribe, getSnapshot) {
				var value = getSnapshot(), _useState = useState({ inst: {
					value,
					getSnapshot
				} }), inst = _useState[0].inst, forceUpdate = _useState[1];
				useLayoutEffect(function() {
					inst.value = value;
					inst.getSnapshot = getSnapshot;
					checkIfSnapshotChanged(inst) && forceUpdate({ inst });
				}, [
					subscribe,
					value,
					getSnapshot
				]);
				useEffect(function() {
					checkIfSnapshotChanged(inst) && forceUpdate({ inst });
					return subscribe(function() {
						checkIfSnapshotChanged(inst) && forceUpdate({ inst });
					});
				}, [subscribe]);
				useDebugValue(value);
				return value;
			}
			function checkIfSnapshotChanged(inst) {
				var latestGetSnapshot = inst.getSnapshot;
				inst = inst.value;
				try {
					var nextValue = latestGetSnapshot();
					return !objectIs(inst, nextValue);
				} catch (error) {
					return !0;
				}
			}
			function useSyncExternalStore$1(subscribe, getSnapshot) {
				return getSnapshot();
			}
			var shim = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
			exports.useSyncExternalStore = void 0 !== React$1.useSyncExternalStore ? React$1.useSyncExternalStore : shim;
		}));
		//#endregion
		//#region node_modules/use-sync-external-store/shim/index.js
		var require_shim = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			module.exports = require_use_sync_external_store_shim_production();
		}));
		//#endregion
		//#region node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js
		/**
		* @license React
		* use-sync-external-store-shim/with-selector.production.js
		*
		* Copyright (c) Meta Platforms, Inc. and affiliates.
		*
		* This source code is licensed under the MIT license found in the
		* LICENSE file in the root directory of this source tree.
		*/
		var require_with_selector_production = /* @__PURE__ */ __commonJSMin(((exports) => {
			var React = require("react");
			var shim = require_shim();
			function is(x, y) {
				return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
			}
			var objectIs = "function" === typeof Object.is ? Object.is : is;
			var useSyncExternalStore = shim.useSyncExternalStore;
			var useRef = React.useRef;
			var useEffect = React.useEffect;
			var useMemo = React.useMemo;
			var useDebugValue = React.useDebugValue;
			exports.useSyncExternalStoreWithSelector = function(subscribe, getSnapshot, getServerSnapshot, selector, isEqual) {
				var instRef = useRef(null);
				if (null === instRef.current) {
					var inst = {
						hasValue: !1,
						value: null
					};
					instRef.current = inst;
				} else inst = instRef.current;
				instRef = useMemo(function() {
					function memoizedSelector(nextSnapshot) {
						if (!hasMemo) {
							hasMemo = !0;
							memoizedSnapshot = nextSnapshot;
							nextSnapshot = selector(nextSnapshot);
							if (void 0 !== isEqual && inst.hasValue) {
								var currentSelection = inst.value;
								if (isEqual(currentSelection, nextSnapshot)) return memoizedSelection = currentSelection;
							}
							return memoizedSelection = nextSnapshot;
						}
						currentSelection = memoizedSelection;
						if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
						var nextSelection = selector(nextSnapshot);
						if (void 0 !== isEqual && isEqual(currentSelection, nextSelection)) return memoizedSnapshot = nextSnapshot, currentSelection;
						memoizedSnapshot = nextSnapshot;
						return memoizedSelection = nextSelection;
					}
					var hasMemo = !1, memoizedSnapshot, memoizedSelection, maybeGetServerSnapshot = void 0 === getServerSnapshot ? null : getServerSnapshot;
					return [function() {
						return memoizedSelector(getSnapshot());
					}, null === maybeGetServerSnapshot ? void 0 : function() {
						return memoizedSelector(maybeGetServerSnapshot());
					}];
				}, [
					getSnapshot,
					getServerSnapshot,
					selector,
					isEqual
				]);
				var value = useSyncExternalStore(subscribe, instRef[0], instRef[1]);
				useEffect(function() {
					inst.hasValue = !0;
					inst.value = value;
				}, [value]);
				useDebugValue(value);
				return value;
			};
		}));
		//#endregion
		//#region node_modules/use-sync-external-store/shim/with-selector.js
		var require_with_selector = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			module.exports = require_with_selector_production();
		}));
		//#endregion
		//#region node_modules/@base-ui/utils/fastHooks.mjs
		var hooks = [];
		var currentInstance = void 0;
		function getInstance() {
			return currentInstance;
		}
		function register(hook) {
			hooks.push(hook);
		}
		//#endregion
		//#region node_modules/@base-ui/utils/store/useStore.mjs
		var import_shim = require_shim();
		var import_with_selector = require_with_selector();
		var useStoreImplementation = isReactVersionAtLeast(19) ? useStoreFast : useStoreLegacy;
		function useStore(store, selector, a1, a2, a3) {
			return useStoreImplementation(store, selector, a1, a2, a3);
		}
		function useStoreR19(store, selector, a1, a2, a3) {
			const getSelection = react.useCallback(() => selector(store.getSnapshot(), a1, a2, a3), [
				store,
				selector,
				a1,
				a2,
				a3
			]);
			return (0, import_shim.useSyncExternalStore)(store.subscribe, getSelection, getSelection);
		}
		register({
			before(instance) {
				instance.syncIndex = 0;
				if (!instance.didInitialize) {
					instance.syncTick = 1;
					instance.syncHooks = [];
					instance.didChangeStore = true;
					instance.getSnapshot = () => {
						let didChange = false;
						for (let i = 0; i < instance.syncHooks.length; i += 1) {
							const hook = instance.syncHooks[i];
							const value = hook.selector(hook.store.state, hook.a1, hook.a2, hook.a3);
							if (!Object.is(hook.value, value)) {
								didChange = true;
								hook.value = value;
							}
						}
						if (didChange) instance.syncTick += 1;
						return instance.syncTick;
					};
				}
			},
			after(instance) {
				if (instance.syncHooks.length > 0) {
					if (instance.didChangeStore) {
						instance.didChangeStore = false;
						instance.subscribe = (onStoreChange) => {
							const stores = /* @__PURE__ */ new Set();
							for (const hook of instance.syncHooks) stores.add(hook.store);
							const unsubscribes = [];
							for (const store of stores) unsubscribes.push(store.subscribe(onStoreChange));
							return () => {
								for (const unsubscribe of unsubscribes) unsubscribe();
							};
						};
					}
					(0, import_shim.useSyncExternalStore)(instance.subscribe, instance.getSnapshot, instance.getSnapshot);
				}
			}
		});
		function useStoreFast(store, selector, a1, a2, a3) {
			const instance = getInstance();
			if (!instance) return useStoreR19(store, selector, a1, a2, a3);
			const index = instance.syncIndex;
			instance.syncIndex += 1;
			let hook;
			if (!instance.didInitialize) {
				hook = {
					store,
					selector,
					a1,
					a2,
					a3,
					value: selector(store.getSnapshot(), a1, a2, a3)
				};
				instance.syncHooks.push(hook);
			} else {
				hook = instance.syncHooks[index];
				if (hook.store !== store || hook.selector !== selector || !Object.is(hook.a1, a1) || !Object.is(hook.a2, a2) || !Object.is(hook.a3, a3)) {
					if (hook.store !== store) instance.didChangeStore = true;
					hook.store = store;
					hook.selector = selector;
					hook.a1 = a1;
					hook.a2 = a2;
					hook.a3 = a3;
					hook.value = selector(store.getSnapshot(), a1, a2, a3);
				}
			}
			return hook.value;
		}
		function useStoreLegacy(store, selector, a1, a2, a3) {
			return (0, import_with_selector.useSyncExternalStoreWithSelector)(store.subscribe, store.getSnapshot, store.getSnapshot, (state) => selector(state, a1, a2, a3));
		}
		//#endregion
		//#region node_modules/@base-ui/utils/store/Store.mjs
		/**
		* A data store implementation that allows subscribing to state changes and updating the state.
		* It uses an observer pattern to notify subscribers when the state changes.
		*/
		var Store = class {
			/**
			* The current state of the store.
			* This property is updated immediately when the state changes as a result of calling {@link setState}, {@link update}, or {@link set}.
			* To subscribe to state changes, use the {@link useState} method. The value returned by {@link useState} is updated after the component renders (similarly to React's useState).
			* The values can be used directly (to avoid subscribing to the store) in effects or event handlers.
			*
			* Do not modify properties in state directly. Instead, use the provided methods to ensure proper state management and listener notification.
			*/
			constructor(state) {
				this.state = state;
				this.listeners = /* @__PURE__ */ new Set();
				this.updateTick = 0;
			}
			/**
			* Registers a listener that will be called whenever the store's state changes.
			*
			* @param fn The listener function to be called on state changes.
			* @returns A function to unsubscribe the listener.
			*/
			subscribe = (fn) => {
				this.listeners.add(fn);
				return () => {
					this.listeners.delete(fn);
				};
			};
			/**
			* Returns the current state of the store.
			*/
			getSnapshot = () => {
				return this.state;
			};
			/**
			* Updates the entire store's state and notifies all registered listeners.
			*
			* @param newState The new state to set for the store.
			*/
			setState(newState) {
				if (this.state === newState) return;
				this.state = newState;
				this.updateTick += 1;
				const currentTick = this.updateTick;
				for (const listener of this.listeners) {
					if (currentTick !== this.updateTick) return;
					listener(newState);
				}
			}
			/**
			* Merges the provided changes into the current state and notifies listeners if there are changes.
			*
			* @param changes An object containing the changes to apply to the current state.
			*/
			update(changes) {
				for (const key in changes) if (!Object.is(this.state[key], changes[key])) {
					this.setState({
						...this.state,
						...changes
					});
					return;
				}
			}
			/**
			* Sets a specific key in the store's state to a new value and notifies listeners if the value has changed.
			*
			* @param key The key in the store's state to update.
			* @param value The new value to set for the specified key.
			*/
			set(key, value) {
				if (!Object.is(this.state[key], value)) this.setState({
					...this.state,
					[key]: value
				});
			}
			/**
			* Gives the state a new reference and updates all registered listeners.
			*/
			notifyAll() {
				const newState = { ...this.state };
				this.setState(newState);
			}
			use(selector, a1, a2, a3) {
				return useStore(this, selector, a1, a2, a3);
			}
		};
		//#endregion
		//#region node_modules/@base-ui/utils/store/ReactStore.mjs
		/**
		* A Store that supports controlled state keys, non-reactive values and provides utility methods for React.
		*/
		var ReactStore = class extends Store {
			/**
			* Creates a new ReactStore instance.
			*
			* @param state Initial state of the store.
			* @param context Non-reactive context values.
			* @param selectors Optional selectors for use with `useState`.
			*/
			constructor(state, context = {}, selectors) {
				super(state);
				this.context = context;
				this.selectors = selectors;
			}
			/**
			* Non-reactive values such as refs, callbacks, etc.
			*/
			/**
			* Synchronizes a single external value into the store.
			*
			* Note that the while the value in `state` is updated immediately, the value returned
			* by `useState` is updated before the next render (similarly to React's `useState`).
			*/
			useSyncedValue(key, value) {
				react.useDebugValue(key);
				const store = this;
				useIsoLayoutEffect(() => {
					if (store.state[key] !== value) store.set(key, value);
				}, [
					store,
					key,
					value
				]);
			}
			/**
			* Synchronizes a single external value into the store and
			* cleans it up (sets to `undefined`) on unmount.
			*
			* Note that the while the value in `state` is updated immediately, the value returned
			* by `useState` is updated before the next render (similarly to React's `useState`).
			*/
			useSyncedValueWithCleanup(key, value) {
				const store = this;
				useIsoLayoutEffect(() => {
					if (store.state[key] !== value) store.set(key, value);
					return () => {
						store.set(key, void 0);
					};
				}, [
					store,
					key,
					value
				]);
			}
			/**
			* Synchronizes multiple external values into the store.
			*
			* Note that the while the values in `state` are updated immediately, the values returned
			* by `useState` are updated before the next render (similarly to React's `useState`).
			*/
			useSyncedValues(statePart) {
				const store = this;
				useIsoLayoutEffect(() => {
					store.update(statePart);
				}, [store, ...Object.values(statePart)]);
			}
			/**
			* Registers a controllable prop pair (`controlled`, `defaultValue`) for a specific key. If `controlled`
			* is non-undefined, the store's state at `key` is updated to match `controlled`.
			*/
			useControlledProp(key, controlled) {
				react.useDebugValue(key);
				const store = this;
				const isControlled = controlled !== void 0;
				useIsoLayoutEffect(() => {
					if (isControlled && !Object.is(store.state[key], controlled)) store.setState({
						...store.state,
						[key]: controlled
					});
				}, [
					store,
					key,
					controlled,
					isControlled
				]);
			}
			/** Gets the current value from the store using a selector with the provided key.
			*
			* @param key Key of the selector to use.
			*/
			select(key, a1, a2, a3) {
				const selector = this.selectors[key];
				return selector(this.state, a1, a2, a3);
			}
			/**
			* Returns a value from the store's state using a selector function.
			* Used to subscribe to specific parts of the state.
			* This methods causes a rerender whenever the selected state changes.
			*
			* @param key Key of the selector to use.
			*/
			useState(key, a1, a2, a3) {
				react.useDebugValue(key);
				return useStore(this, this.selectors[key], a1, a2, a3);
			}
			/**
			* Wraps a function with `useStableCallback` to ensure it has a stable reference
			* and assigns it to the context.
			*
			* @param key Key of the event callback. Must be a function in the context.
			* @param fn Function to assign.
			*/
			useContextCallback(key, fn) {
				react.useDebugValue(key);
				const stableFunction = useStableCallback(fn ?? NOOP);
				this.context[key] = stableFunction;
			}
			/**
			* Returns a stable setter function for a specific key in the store's state.
			* It's commonly used to pass as a ref callback to React elements.
			*
			* @param key Key of the state to set.
			*/
			useStateSetter(key) {
				const ref = react.useRef(void 0);
				if (ref.current === void 0) ref.current = (value) => {
					this.set(key, value);
				};
				return ref.current;
			}
			/**
			* Observes changes derived from the store's selectors and calls the listener when the selected value changes.
			*
			* @param key Key of the selector to observe.
			* @param listener Listener function called when the selector result changes.
			*/
			observe(selector, listener) {
				let selectFn;
				if (typeof selector === "function") selectFn = selector;
				else selectFn = this.selectors[selector];
				let prevValue = selectFn(this.state);
				listener(prevValue, prevValue, this);
				return this.subscribe((nextState) => {
					const nextValue = selectFn(nextState);
					if (!Object.is(prevValue, nextValue)) {
						const oldValue = prevValue;
						prevValue = nextValue;
						listener(nextValue, oldValue, this);
					}
				});
			}
		};
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/components/FloatingRootStore.mjs
		var selectors$1 = {
			open: (state) => state.open,
			transitionStatus: (state) => state.transitionStatus,
			domReferenceElement: (state) => state.domReferenceElement,
			referenceElement: (state) => state.positionReference ?? state.referenceElement,
			floatingElement: (state) => state.floatingElement,
			floatingId: (state) => state.floatingId
		};
		var FloatingRootStore = class extends ReactStore {
			constructor(options) {
				const { syncOnly, nested, onOpenChange, triggerElements, ...initialState } = options;
				super({
					...initialState,
					positionReference: initialState.referenceElement,
					domReferenceElement: initialState.referenceElement
				}, {
					onOpenChange,
					dataRef: { current: {} },
					events: createEventEmitter(),
					nested,
					triggerElements
				}, selectors$1);
				this.syncOnly = syncOnly;
			}
			/**
			* Syncs the event used by hover logic to distinguish hover-open from click-like interaction.
			*/
			syncOpenEvent = (newOpen, event) => {
				if (!newOpen || !this.state.open || event != null && isClickLikeEvent(event)) this.context.dataRef.current.openEvent = newOpen ? event : void 0;
			};
			/**
			* Runs the root-owned side effects for an open state change.
			*/
			dispatchOpenChange = (newOpen, eventDetails) => {
				this.syncOpenEvent(newOpen, eventDetails.event);
				const details = {
					open: newOpen,
					reason: eventDetails.reason,
					nativeEvent: eventDetails.event,
					nested: this.context.nested,
					triggerElement: eventDetails.trigger
				};
				this.context.events.emit("openchange", details);
			};
			/**
			* Emits the `openchange` event through the internal event emitter and calls the `onOpenChange` handler with the provided arguments.
			*
			* @param newOpen The new open state.
			* @param eventDetails Details about the event that triggered the open state change.
			*/
			setOpen = (newOpen, eventDetails) => {
				if (this.syncOnly) {
					this.context.onOpenChange?.(newOpen, eventDetails);
					return;
				}
				this.dispatchOpenChange(newOpen, eventDetails);
				this.context.onOpenChange?.(newOpen, eventDetails);
			};
		};
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/hooks/useSyncedFloatingRootContext.mjs
		/**
		* Keeps a FloatingRootStore in sync with the provided PopupStore.
		* Uses the provided FloatingRootStore when one exists, otherwise creates one once and updates it on every render.
		*/
		function useSyncedFloatingRootContext(options) {
			const { popupStore, treatPopupAsFloatingElement = false, floatingRootContext: floatingRootContextProp, floatingId, nested, onOpenChange } = options;
			const open = popupStore.useState("open");
			const referenceElement = popupStore.useState("activeTriggerElement");
			const floatingElement = popupStore.useState(treatPopupAsFloatingElement ? "popupElement" : "positionerElement");
			const triggerElements = popupStore.context.triggerElements;
			const handleOpenChange = onOpenChange;
			const internalStoreRef = react.useRef(null);
			if (floatingRootContextProp === void 0 && internalStoreRef.current === null) internalStoreRef.current = new FloatingRootStore({
				open,
				transitionStatus: void 0,
				referenceElement,
				floatingElement,
				triggerElements,
				onOpenChange: handleOpenChange,
				floatingId,
				syncOnly: true,
				nested
			});
			const store = floatingRootContextProp ?? internalStoreRef.current;
			popupStore.useSyncedValue("floatingId", floatingId);
			useIsoLayoutEffect(() => {
				const valuesToSync = {
					open,
					floatingId,
					referenceElement,
					floatingElement
				};
				if (isElement(referenceElement)) valuesToSync.domReferenceElement = referenceElement;
				if (store.state.positionReference === store.state.referenceElement) valuesToSync.positionReference = referenceElement;
				store.update(valuesToSync);
			}, [
				open,
				floatingId,
				referenceElement,
				floatingElement,
				store
			]);
			store.context.onOpenChange = handleOpenChange;
			store.context.nested = nested;
			return store;
		}
		//#endregion
		//#region node_modules/@base-ui/react/internals/useTransitionStatus.mjs
		/**
		* Provides a status string for CSS animations.
		* @param open - a boolean that determines if the element is open.
		* @param enableIdleState - a boolean that enables the `'idle'` state between `'starting'` and `'ending'`
		*/
		function useTransitionStatus(open, enableIdleState = false, deferEndingState = false) {
			const [transitionStatus, setTransitionStatus] = react.useState(open && enableIdleState ? "idle" : void 0);
			const [mounted, setMounted] = react.useState(open);
			if (open && !mounted) {
				setMounted(true);
				setTransitionStatus("starting");
			}
			if (!open && mounted && transitionStatus !== "ending" && !deferEndingState) setTransitionStatus("ending");
			if (!open && !mounted && transitionStatus === "ending") setTransitionStatus(void 0);
			useIsoLayoutEffect(() => {
				if (!open && mounted && transitionStatus !== "ending" && deferEndingState) {
					const frame = AnimationFrame.request(() => {
						setTransitionStatus("ending");
					});
					return () => {
						AnimationFrame.cancel(frame);
					};
				}
			}, [
				open,
				mounted,
				transitionStatus,
				deferEndingState
			]);
			useIsoLayoutEffect(() => {
				if (!open || enableIdleState) return;
				const frame = AnimationFrame.request(() => {
					setTransitionStatus(void 0);
				});
				return () => {
					AnimationFrame.cancel(frame);
				};
			}, [enableIdleState, open]);
			useIsoLayoutEffect(() => {
				if (!open || !enableIdleState) return;
				if (open && mounted && transitionStatus !== "idle") setTransitionStatus("starting");
				const frame = AnimationFrame.request(() => {
					setTransitionStatus("idle");
				});
				return () => {
					AnimationFrame.cancel(frame);
				};
			}, [
				enableIdleState,
				open,
				mounted,
				transitionStatus
			]);
			return {
				mounted,
				setMounted,
				transitionStatus
			};
		}
		//#endregion
		//#region node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
		/**
		* Executes a function once all animations have finished on the provided element.
		* If an animation is canceled, waits for any replacement animations before executing.
		* @param elementOrRef - The element to watch for animations.
		* @param waitForStartingStyleRemoved - Whether to wait for [data-starting-style] to be removed before checking for animations.
		* @returns A function that takes a callback to execute once all animations have finished, and an optional AbortSignal to abort the callback
		*/
		function useAnimationsFinished(elementOrRef, waitForStartingStyleRemoved = false) {
			const frame = useAnimationFrame();
			return useStableCallback((fnToExecute, signal = null) => {
				frame.cancel();
				const element = resolveRef(elementOrRef);
				if (element == null) return;
				const resolvedElement = element;
				const done = () => {
					react_dom.flushSync(fnToExecute);
				};
				if (typeof resolvedElement.getAnimations !== "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
					fnToExecute();
					return;
				}
				function exec() {
					Promise.all(resolvedElement.getAnimations().map((animation) => animation.finished)).then(() => {
						if (!signal?.aborted) done();
					}, () => {
						if (signal?.aborted) return;
						if (resolvedElement.getAnimations().some((animation) => animation.pending || animation.playState !== "finished")) {
							exec();
							return;
						}
						done();
					});
				}
				if (waitForStartingStyleRemoved) {
					const startingStyleAttribute = "data-starting-style";
					if (!resolvedElement.hasAttribute(startingStyleAttribute)) {
						frame.request(exec);
						return;
					}
					const attributeObserver = new MutationObserver(() => {
						if (!resolvedElement.hasAttribute(startingStyleAttribute)) {
							attributeObserver.disconnect();
							exec();
						}
					});
					attributeObserver.observe(resolvedElement, {
						attributes: true,
						attributeFilter: [startingStyleAttribute]
					});
					signal?.addEventListener("abort", () => attributeObserver.disconnect(), { once: true });
					return;
				}
				frame.request(exec);
			});
		}
		//#endregion
		//#region node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
		/**
		* Calls the provided function when the CSS open/close animation or transition completes.
		*/
		function useOpenChangeComplete(parameters) {
			const { enabled = true, open, ref, onComplete: onCompleteParam } = parameters;
			const onComplete = useStableCallback(onCompleteParam);
			const runOnceAnimationsFinish = useAnimationsFinished(ref, open);
			react.useEffect(() => {
				if (!enabled) return;
				const abortController = new AbortController();
				runOnceAnimationsFinish(onComplete, abortController.signal);
				return () => {
					abortController.abort();
				};
			}, [
				enabled,
				open,
				onComplete,
				runOnceAnimationsFinish
			]);
		}
		//#endregion
		//#region node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
		var FOCUSABLE_POPUP_PROPS = {
			tabIndex: -1,
			[FOCUSABLE_ATTRIBUTE]: ""
		};
		/**
		* Returns the default `initialFocus` resolver for a popup. When opened by touch it focuses the
		* popup element itself to prevent the virtual keyboard from opening (required for Android
		* specifically; iOS handles this automatically). Otherwise it falls back to the default behavior.
		*/
		function createDefaultInitialFocus(popupRef) {
			return (interactionType) => interactionType === "touch" ? popupRef.current : true;
		}
		/**
		* The subset of a popup handle that a Root needs to bind its store to. Both the real handle classes
		* and any test double satisfy it.
		*/
		/**
		* Creates and owns a popup store on behalf of a Root part. The store is created exactly once, with
		* controlled props and root state synced separately after creation. Sets up the synced floating
		* root context and returns the store.
		*
		* @param createStore Factory that builds the store. Called exactly once, receiving the floating id
		* and whether the popup is nested inside another floating element, both resolved on the first render.
		* @param treatPopupAsFloatingElement Whether the popup element is passed to Floating UI as the
		* floating element instead of the default positioner.
		*/
		function usePopupRootStore(createStore, treatPopupAsFloatingElement = false) {
			const floatingId = useId();
			const nested = useFloatingParentNodeId() != null;
			const store = useRefWithInit(() => createStore(floatingId, nested)).current;
			useSyncedFloatingRootContext({
				popupStore: store,
				treatPopupAsFloatingElement,
				floatingRootContext: store.state.floatingRootContext,
				floatingId,
				nested,
				onOpenChange: store.setOpen
			});
			return store;
		}
		/**
		* Attaches a Root's store to a handle for this component's committed lifetime. Popup Roots render
		* it before their interactions and user children so its layout effect runs before descendant layout
		* effects. This lets descendants call the handle during the Root's initial commit without attaching
		* during render, which would leak suspended or abandoned stores. Store subscribers are notified by
		* `attachStore` in this ordinary layout phase, where React permits synchronous updates.
		*
		* Popup Roots must render this component only when a handle is present so handle-less Roots avoid
		* mounting an extra fiber and layout effect.
		*/
		function PopupHandleAttachment({ handle, store }) {
			useIsoLayoutEffect(() => {
				return handle.attachStore(store);
			}, [handle, store]);
			return null;
		}
		function setPopupOpenState(state, open, trigger, preventUnmountOnClose = false) {
			if (open) state.preventUnmountingOnClose = false;
			else if (preventUnmountOnClose) state.preventUnmountingOnClose = true;
			const triggerId = trigger?.id ?? null;
			if (triggerId || open) {
				state.activeTriggerId = triggerId;
				state.activeTriggerElement = trigger ?? null;
			}
		}
		/**
		* Keeps trigger registration state synchronized while the popup is open.
		*
		* When a popup opens without an explicit trigger id and exactly one trigger is registered, that
		* trigger is claimed as the active trigger. When the active trigger id is still registered but its
		* element changed, the active element is refreshed. When the active trigger id is missing from the
		* registry but the same element is still registered under a different id (e.g. the rendered trigger
		* carries its own DOM `id` that differs from Base UI's internal trigger id), the active id is
		* reassociated to the registered id instead of being treated as lost. When the active trigger
		* unregisters, the default path preserves existing ownership so non-closing popup families do not
		* silently claim a different trigger while staying open.
		*
		* If `closeOnActiveTriggerUnmount` is enabled, unregistering a previously resolved active trigger
		* requests a close after a microtask so a same-tick replacement trigger with the same id can
		* register first. An active trigger id that has not matched a registered trigger yet is treated as
		* pending and does not request a close.
		*
		* This should be called on the Root part.
		*
		* @param store The Store instance managing the popup state.
		* @param options Options for active trigger unmount behavior.
		*/
		function useImplicitActiveTrigger(store, options = {}) {
			const { closeOnActiveTriggerUnmount = false } = options;
			const resolvedActiveTriggerIdRef = react.useRef(null);
			const open = store.useState("open");
			useIsoLayoutEffect(() => {
				if (!open) {
					resolvedActiveTriggerIdRef.current = null;
					if (store.state.triggerCount !== 0) store.set("triggerCount", 0);
					return;
				}
				const triggerCount = store.context.triggerElements.size;
				const stateUpdates = {};
				if (store.state.triggerCount !== triggerCount) stateUpdates.triggerCount = triggerCount;
				const currentActiveTriggerId = store.select("activeTriggerId");
				let lostActiveTriggerId = null;
				if (currentActiveTriggerId) {
					const activeTriggerElement = store.context.triggerElements.getById(currentActiveTriggerId);
					if (!activeTriggerElement) {
						for (const [triggerId, triggerElement] of store.context.triggerElements.entries()) if (triggerElement === store.state.activeTriggerElement) {
							stateUpdates.activeTriggerId = triggerId;
							stateUpdates.activeTriggerElement = triggerElement;
							resolvedActiveTriggerIdRef.current = triggerId;
							break;
						}
						if (stateUpdates.activeTriggerId === void 0) {
							if (resolvedActiveTriggerIdRef.current === currentActiveTriggerId) lostActiveTriggerId = currentActiveTriggerId;
							else resolvedActiveTriggerIdRef.current = null;
						}
					} else {
						resolvedActiveTriggerIdRef.current = currentActiveTriggerId;
						if (activeTriggerElement !== store.state.activeTriggerElement) stateUpdates.activeTriggerElement = activeTriggerElement;
					}
				} else resolvedActiveTriggerIdRef.current = null;
				if (!lostActiveTriggerId && !currentActiveTriggerId && triggerCount === 1) {
					const iteratorResult = store.context.triggerElements.entries().next();
					if (!iteratorResult.done) {
						const [implicitTriggerId, implicitTriggerElement] = iteratorResult.value;
						stateUpdates.activeTriggerId = implicitTriggerId;
						stateUpdates.activeTriggerElement = implicitTriggerElement;
						resolvedActiveTriggerIdRef.current = implicitTriggerId;
					}
				}
				if (stateUpdates.triggerCount !== void 0 || stateUpdates.activeTriggerId !== void 0 || stateUpdates.activeTriggerElement !== void 0) store.update(stateUpdates);
				if (lostActiveTriggerId) {
					if (closeOnActiveTriggerUnmount) queueMicrotask(() => {
						if (store.select("open") && store.select("activeTriggerId") === lostActiveTriggerId && !store.context.triggerElements.getById(lostActiveTriggerId)) {
							const eventDetails = createChangeEventDetails(none);
							store.setOpen(false, eventDetails);
							if (!eventDetails.isCanceled) store.update({
								activeTriggerId: null,
								activeTriggerElement: null
							});
						}
					});
				}
			}, [
				open,
				store,
				store.useState("triggerCount"),
				store.useState("activeTriggerId"),
				store.useState("activeTriggerElement"),
				closeOnActiveTriggerUnmount
			]);
		}
		/**
		* Manages the mounted state of the popup.
		* Sets up the transition status listeners and handles unmounting when needed.
		* Updates the `mounted`, `transitionStatus`, and `preventUnmountingOnClose` states in the store.
		*
		* @param open Whether the popup is open.
		* @param store The Store instance managing the popup state.
		* @param onUnmount Optional callback to be called when the popup is unmounted.
		*
		* @returns A function to forcibly unmount the popup.
		*/
		function useOpenStateTransitions(open, store, onUnmount) {
			const { mounted, setMounted, transitionStatus } = useTransitionStatus(open);
			const preventUnmountingOnClose = store.useState("preventUnmountingOnClose");
			const syncedPreventUnmountingOnClose = open ? false : preventUnmountingOnClose;
			store.useSyncedValues({
				mounted,
				transitionStatus,
				preventUnmountingOnClose: syncedPreventUnmountingOnClose
			});
			const forceUnmount = useStableCallback(() => {
				setMounted(false);
				store.update({
					activeTriggerId: null,
					activeTriggerElement: null,
					mounted: false,
					preventUnmountingOnClose: false
				});
				onUnmount?.();
				store.context.onOpenChangeComplete?.(false);
			});
			useOpenChangeComplete({
				enabled: mounted && !open && !syncedPreventUnmountingOnClose,
				open,
				ref: store.context.popupRef,
				onComplete() {
					if (!open) forceUnmount();
				}
			});
			return {
				forceUnmount,
				transitionStatus
			};
		}
		function usePopupInteractionProps(store, statePart) {
			store.useSyncedValues(statePart);
			useIsoLayoutEffect(() => () => {
				store.update({
					activeTriggerProps: EMPTY_OBJECT,
					inactiveTriggerProps: EMPTY_OBJECT,
					popupProps: EMPTY_OBJECT
				});
			}, [store]);
		}
		function usePopupRootSync(store, open) {
			useIsoLayoutEffect(() => {
				if (!open && store.state.openMethod !== null) store.set("openMethod", null);
			}, [open, store]);
			useIsoLayoutEffect(() => () => {
				if (store.state.openMethod !== null) store.set("openMethod", null);
			}, [store]);
		}
		//#endregion
		//#region node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
		/**
		* Data structure to keep track of popup trigger elements by their IDs.
		*
		* Element lookups iterate the id map rather than maintaining a parallel Set. Registration is O(1),
		* while `hasElement` and `hasMatchingElement` are linear in the number of triggers.
		*/
		var PopupTriggerMap = class {
			constructor() {
				this.idMap = /* @__PURE__ */ new Map();
			}
			/**
			* Adds a trigger element with the given ID.
			*
			* Note: The provided element is assumed to not be registered under multiple IDs.
			*/
			add(id, element) {
				this.idMap.set(id, element);
			}
			/**
			* Removes the trigger element with the given ID.
			*/
			delete(id) {
				this.idMap.delete(id);
			}
			/**
			* Whether the given element is registered as a trigger.
			*/
			hasElement(element) {
				for (const registered of this.idMap.values()) if (registered === element) return true;
				return false;
			}
			/**
			* Whether there is a registered trigger element matching the given predicate.
			*/
			hasMatchingElement(predicate) {
				for (const element of this.idMap.values()) if (predicate(element)) return true;
				return false;
			}
			/**
			* Returns the trigger element associated with the given ID, or undefined if no such element exists.
			*/
			getById(id) {
				return this.idMap.get(id);
			}
			/**
			* Returns an iterable of all registered trigger entries, where each entry is a tuple of [id, element].
			*/
			entries() {
				return this.idMap.entries();
			}
			/**
			* Returns an iterable of all registered trigger elements.
			*/
			elements() {
				return this.idMap.values();
			}
			/**
			* Returns the number of registered trigger elements.
			*/
			get size() {
				return this.idMap.size;
			}
		};
		//#endregion
		//#region node_modules/@base-ui/react/floating-ui-react/utils/getEmptyRootContext.mjs
		function getEmptyRootContext() {
			return new FloatingRootStore({
				open: false,
				transitionStatus: void 0,
				floatingElement: null,
				referenceElement: null,
				triggerElements: new PopupTriggerMap(),
				floatingId: void 0,
				syncOnly: false,
				nested: false,
				onOpenChange: void 0
			});
		}
		//#endregion
		//#region node_modules/@base-ui/react/utils/popups/store.mjs
		/**
		* State common to all popup stores.
		*/
		function createInitialPopupStoreState() {
			return {
				open: false,
				openProp: void 0,
				mounted: false,
				transitionStatus: void 0,
				floatingRootContext: getEmptyRootContext(),
				floatingId: void 0,
				triggerCount: 0,
				preventUnmountingOnClose: false,
				payload: void 0,
				activeTriggerId: null,
				activeTriggerElement: null,
				triggerIdProp: void 0,
				popupElement: null,
				positionerElement: null,
				activeTriggerProps: EMPTY_OBJECT,
				inactiveTriggerProps: EMPTY_OBJECT,
				popupProps: EMPTY_OBJECT
			};
		}
		function createPopupFloatingRootContext(triggerElements, floatingId, nested = false) {
			return new FloatingRootStore({
				open: false,
				transitionStatus: void 0,
				floatingElement: null,
				referenceElement: null,
				triggerElements,
				floatingId,
				syncOnly: true,
				nested,
				onOpenChange: void 0
			});
		}
		var activeTriggerIdSelector = (state) => state.triggerIdProp ?? state.activeTriggerId;
		var openSelector = (state) => state.openProp ?? state.open;
		var popupIdSelector = (state) => {
			return (state.popupElement?.id ?? state.floatingId) || void 0;
		};
		function triggerOwnsOpenPopup(state, triggerId) {
			return triggerId !== void 0 && openSelector(state) && activeTriggerIdSelector(state) === triggerId;
		}
		function triggerOwnsOpenPopupOrIsOnlyTrigger(state, triggerId) {
			if (triggerOwnsOpenPopup(state, triggerId)) return true;
			return triggerId !== void 0 && openSelector(state) && activeTriggerIdSelector(state) == null && state.triggerCount === 1;
		}
		var popupStoreSelectors = {
			open: openSelector,
			mounted: (state) => state.mounted,
			transitionStatus: (state) => state.transitionStatus,
			floatingRootContext: (state) => state.floatingRootContext,
			triggerCount: (state) => state.triggerCount,
			preventUnmountingOnClose: (state) => state.preventUnmountingOnClose,
			payload: (state) => state.payload,
			activeTriggerId: activeTriggerIdSelector,
			activeTriggerElement: (state) => state.mounted ? state.activeTriggerElement : null,
			popupId: popupIdSelector,
			/**
			* Whether the trigger with the given ID was used to open the popup.
			*/
			isTriggerActive: (state, triggerId) => triggerId !== void 0 && activeTriggerIdSelector(state) === triggerId,
			/**
			* Whether the popup is open and was activated by a trigger with the given ID.
			*/
			isOpenedByTrigger: (state, triggerId) => triggerOwnsOpenPopup(state, triggerId),
			/**
			* Whether the popup is mounted and was activated by a trigger with the given ID.
			*/
			isMountedByTrigger: (state, triggerId) => triggerId !== void 0 && activeTriggerIdSelector(state) === triggerId && state.mounted,
			triggerProps: (state, isActive) => isActive ? state.activeTriggerProps : state.inactiveTriggerProps,
			/**
			* Popup id for the trigger that currently owns the open popup.
			*/
			triggerPopupId: (state, triggerId) => triggerOwnsOpenPopupOrIsOnlyTrigger(state, triggerId) ? popupIdSelector(state) : void 0,
			popupProps: (state) => state.popupProps,
			popupElement: (state) => state.popupElement,
			positionerElement: (state) => state.positionerElement
		};
		/**
		* Store members a detached handle-backed trigger reads or invokes for trigger registration and data
		* forwarding. `set`/`update` are included only for trigger-count and trigger-data bookkeeping; on a
		* detached (inert) store they are intentionally no-ops, so a write through them is not guaranteed to
		* be durable. Component handle-store views Pick these from their concrete store (preserving its
		* context and selectors) and add any component-specific trigger-invoked members such as `setOpen`.
		*/
		/**
		* The subset of a popup store that trigger registration and data forwarding rely on. Narrow enough
		* that an inert store can be passed while detached.
		*/
		//#endregion
		//#region node_modules/@base-ui/react/dialog/portal/DialogPortalContext.mjs
		var DialogPortalContext = /*#__PURE__*/ react.createContext(void 0);
		function useDialogPortalContext() {
			const value = react.useContext(DialogPortalContext);
			if (value === void 0) throw new Error(formatErrorMessage(26));
			return value;
		}
		var COMPOSITE_KEYS = /* @__PURE__ */ new Set([
			"ArrowUp",
			"ArrowDown",
			"ArrowLeft",
			"ArrowRight",
			"Home",
			"End"
		]);
		//#endregion
		//#region node_modules/@base-ui/react/dialog/utils/stateAttributesMapping.mjs
		/**
		* Shared by `Dialog.Popup` and `Dialog.Viewport`, whose states have the same shape.
		* `nested` is not mapped: unmapped `true` booleans already render as `data-nested`.
		*/
		var dialogStateAttributesMapping = {
			...popupStateMapping,
			...transitionStatusMapping,
			nestedDialogOpen(value) {
				return value ? { "data-nested-dialog-open": "" } : null;
			}
		};
		//#endregion
		//#region node_modules/@base-ui/react/dialog/popup/DialogPopup.mjs
		/**
		* A container for the dialog contents.
		* Renders a `<div>` element.
		*
		* Documentation: [Base UI Dialog](https://base-ui.com/react/components/dialog)
		*/
		var DialogPopup = /*#__PURE__*/ react.forwardRef(function DialogPopup(componentProps, forwardedRef) {
			const { render, className, style, finalFocus, initialFocus, ...elementProps } = componentProps;
			const store = useDialogRootContext();
			const descriptionElementId = store.useState("descriptionElementId");
			const disablePointerDismissal = store.useState("disablePointerDismissal");
			const floatingRootContext = store.useState("floatingRootContext");
			const rootPopupProps = store.useState("popupProps");
			const modal = store.useState("modal");
			const mounted = store.useState("mounted");
			const nested = store.useState("nested");
			const nestedOpenDialogCount = store.useState("nestedOpenDialogCount");
			const open = store.useState("open");
			const openMethod = store.useState("openMethod");
			const titleElementId = store.useState("titleElementId");
			const transitionStatus = store.useState("transitionStatus");
			const role = store.useState("role");
			const floatingId = floatingRootContext.useState("floatingId");
			useDialogPortalContext();
			useOpenChangeComplete({
				open,
				ref: store.context.popupRef,
				onComplete() {
					if (open) store.context.onOpenChangeComplete?.(true);
				}
			});
			const resolvedInitialFocus = initialFocus === void 0 ? createDefaultInitialFocus(store.context.popupRef) : initialFocus;
			const nestedDialogOpen = nestedOpenDialogCount > 0;
			const setPopupElement = store.useStateSetter("popupElement");
			const element = useRenderElement("div", componentProps, {
				state: {
					open,
					nested,
					transitionStatus,
					nestedDialogOpen
				},
				props: [
					rootPopupProps,
					{
						id: floatingId,
						"aria-labelledby": titleElementId,
						"aria-describedby": descriptionElementId,
						role,
						...FOCUSABLE_POPUP_PROPS,
						hidden: !mounted,
						onKeyDown(event) {
							if (COMPOSITE_KEYS.has(event.key)) event.stopPropagation();
						},
						style: { "--nested-dialogs": nestedOpenDialogCount }
					},
					elementProps
				],
				ref: [
					forwardedRef,
					store.context.popupRef,
					setPopupElement
				],
				stateAttributesMapping: dialogStateAttributesMapping
			});
			return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FloatingFocusManager, {
				context: floatingRootContext,
				openInteractionType: openMethod,
				disabled: !mounted,
				closeOnFocusOut: !disablePointerDismissal,
				initialFocus: resolvedInitialFocus,
				returnFocus: finalFocus,
				modal: modal !== false,
				restoreFocus: "popup",
				children: element
			});
		});
		//#endregion
		//#region node_modules/@base-ui/utils/inertValue.mjs
		function inertValue(value) {
			if (isReactVersionAtLeast(19)) return value;
			return value ? "true" : void 0;
		}
		//#endregion
		//#region node_modules/@base-ui/react/utils/InternalBackdrop.mjs
		/**
		* @internal
		*/
		var InternalBackdrop = /*#__PURE__*/ react.forwardRef(function InternalBackdrop(props, ref) {
			const { cutout, ...otherProps } = props;
			let clipPath;
			if (cutout) {
				const rect = cutout.getBoundingClientRect();
				clipPath = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${rect.left}px ${rect.top}px,${rect.left}px ${rect.bottom}px,${rect.right}px ${rect.bottom}px,${rect.right}px ${rect.top}px,${rect.left}px ${rect.top}px)`;
			}
			return /*#__PURE__*/ (0, react_jsx_runtime.jsx)("div", {
				ref,
				role: "presentation",
				"data-base-ui-inert": "",
				...otherProps,
				style: {
					position: "fixed",
					inset: 0,
					userSelect: "none",
					WebkitUserSelect: "none",
					clipPath
				}
			});
		});
		//#endregion
		//#region node_modules/@base-ui/react/dialog/portal/DialogPortal.mjs
		/**
		* A portal element that moves the popup to a different part of the DOM.
		* By default, the portal element is appended to `<body>`.
		* Renders a `<div>` element.
		*
		* Documentation: [Base UI Dialog](https://base-ui.com/react/components/dialog)
		*/
		var DialogPortal = /*#__PURE__*/ react.forwardRef(function DialogPortal(props, forwardedRef) {
			const { keepMounted = false, ...portalProps } = props;
			const store = useDialogRootContext();
			const mounted = store.useState("mounted");
			const modal = store.useState("modal");
			const open = store.useState("open");
			if (!(mounted || keepMounted)) return null;
			return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(DialogPortalContext.Provider, {
				value: keepMounted,
				children: /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(FloatingPortal, {
					ref: forwardedRef,
					...portalProps,
					children: [mounted && modal === true && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(InternalBackdrop, {
						ref: store.context.internalBackdropRef,
						inert: inertValue(!open)
					}), props.children]
				})
			});
		});
		//#endregion
		//#region node_modules/@base-ui/utils/useScrollLock.mjs
		var originalHtmlStyles = {};
		var originalBodyStyles = {};
		var originalHtmlScrollBehavior = "";
		function getViewportScroller(html, body) {
			return isOverflowElement(html) ? html : body;
		}
		function isPageScrollLocked(win, html, body) {
			return /hidden|clip/.test(win.getComputedStyle(getViewportScroller(html, body)).overflowY);
		}
		function hasInsetScrollbars(referenceElement) {
			if (typeof document === "undefined") return false;
			const doc = ownerDocument(referenceElement);
			return getWindow(doc).innerWidth - doc.documentElement.clientWidth > 0;
		}
		function supportsStableScrollbarGutter(referenceElement) {
			if (!(typeof CSS !== "undefined" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document === "undefined") return false;
			const doc = ownerDocument(referenceElement);
			const html = doc.documentElement;
			const body = doc.body;
			const scrollContainer = getViewportScroller(html, body);
			const originalScrollContainerOverflowY = scrollContainer.style.overflowY;
			const originalHtmlStyleGutter = html.style.scrollbarGutter;
			html.style.scrollbarGutter = "stable";
			scrollContainer.style.overflowY = "scroll";
			const before = scrollContainer.offsetWidth;
			scrollContainer.style.overflowY = "hidden";
			const after = scrollContainer.offsetWidth;
			scrollContainer.style.overflowY = originalScrollContainerOverflowY;
			html.style.scrollbarGutter = originalHtmlStyleGutter;
			return before === after;
		}
		function preventScrollOverlayScrollbars(referenceElement) {
			const doc = ownerDocument(referenceElement);
			const html = doc.documentElement;
			const body = doc.body;
			const elementToLock = getViewportScroller(html, body);
			const originalElementToLockStyles = {
				overflowY: elementToLock.style.overflowY,
				overflowX: elementToLock.style.overflowX
			};
			Object.assign(elementToLock.style, {
				overflowY: "hidden",
				overflowX: "hidden"
			});
			return () => {
				Object.assign(elementToLock.style, originalElementToLockStyles);
			};
		}
		function preventScrollInsetScrollbars(referenceElement) {
			const doc = ownerDocument(referenceElement);
			const html = doc.documentElement;
			const body = doc.body;
			const win = getWindow(html);
			let scrollTop = 0;
			let scrollLeft = 0;
			let updateGutterOnly = false;
			const resizeFrame = AnimationFrame.create();
			if (webkit && (win.visualViewport?.scale ?? 1) !== 1) return () => {};
			function lockScroll() {
				const htmlStyles = win.getComputedStyle(html);
				const bodyStyles = win.getComputedStyle(body);
				const scrollbarGutterValue = (htmlStyles.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
				scrollTop = html.scrollTop;
				scrollLeft = html.scrollLeft;
				originalHtmlStyles = {
					scrollbarGutter: html.style.scrollbarGutter,
					overflowY: html.style.overflowY,
					overflowX: html.style.overflowX
				};
				originalHtmlScrollBehavior = html.style.scrollBehavior;
				originalBodyStyles = {
					position: body.style.position,
					height: body.style.height,
					width: body.style.width,
					boxSizing: body.style.boxSizing,
					overflowY: body.style.overflowY,
					overflowX: body.style.overflowX,
					scrollBehavior: body.style.scrollBehavior
				};
				const isScrollableY = html.scrollHeight > html.clientHeight;
				const isScrollableX = html.scrollWidth > html.clientWidth;
				const hasConstantOverflowY = htmlStyles.overflowY === "scroll" || bodyStyles.overflowY === "scroll";
				const hasConstantOverflowX = htmlStyles.overflowX === "scroll" || bodyStyles.overflowX === "scroll";
				const scrollbarWidth = Math.max(0, win.innerWidth - body.clientWidth);
				const scrollbarHeight = Math.max(0, win.innerHeight - body.clientHeight);
				const marginY = parseFloat(bodyStyles.marginTop) + parseFloat(bodyStyles.marginBottom);
				const marginX = parseFloat(bodyStyles.marginLeft) + parseFloat(bodyStyles.marginRight);
				const elementToLock = getViewportScroller(html, body);
				updateGutterOnly = supportsStableScrollbarGutter(referenceElement);
				if (updateGutterOnly) {
					html.style.scrollbarGutter = scrollbarGutterValue;
					elementToLock.style.overflowY = "hidden";
					elementToLock.style.overflowX = "hidden";
					return;
				}
				Object.assign(html.style, {
					scrollbarGutter: scrollbarGutterValue,
					overflowY: "hidden",
					overflowX: "hidden"
				});
				if (isScrollableY || hasConstantOverflowY) html.style.overflowY = "scroll";
				if (isScrollableX || hasConstantOverflowX) html.style.overflowX = "scroll";
				Object.assign(body.style, {
					position: "relative",
					height: marginY || scrollbarHeight ? `calc(100dvh - ${marginY + scrollbarHeight}px)` : "100dvh",
					width: marginX || scrollbarWidth ? `calc(100vw - ${marginX + scrollbarWidth}px)` : "100vw",
					boxSizing: "border-box",
					overflowY: "hidden",
					overflowX: "hidden",
					scrollBehavior: "unset"
				});
				body.scrollTop = scrollTop;
				body.scrollLeft = scrollLeft;
				html.setAttribute("data-base-ui-scroll-locked", "");
				html.style.scrollBehavior = "unset";
			}
			function cleanup() {
				Object.assign(html.style, originalHtmlStyles);
				Object.assign(body.style, originalBodyStyles);
				if (!updateGutterOnly) {
					html.scrollTop = scrollTop;
					html.scrollLeft = scrollLeft;
					html.removeAttribute("data-base-ui-scroll-locked");
					html.style.scrollBehavior = originalHtmlScrollBehavior;
				}
			}
			function handleResize() {
				cleanup();
				resizeFrame.request(lockScroll);
			}
			lockScroll();
			const unsubscribeResize = addEventListener(win, "resize", handleResize);
			return () => {
				resizeFrame.cancel();
				cleanup();
				if (typeof win.removeEventListener === "function") unsubscribeResize();
			};
		}
		var ScrollLocker = class {
			lockCount = 0;
			restore = null;
			timeoutLock = Timeout.create();
			timeoutUnlock = Timeout.create();
			acquire(referenceElement) {
				this.lockCount += 1;
				if (this.lockCount === 1 && this.restore === null) this.timeoutLock.start(0, () => this.lock(referenceElement));
				return this.release;
			}
			release = () => {
				this.lockCount -= 1;
				if (this.lockCount === 0 && this.restore) this.timeoutUnlock.start(0, this.unlock);
			};
			unlock = () => {
				if (this.lockCount === 0 && this.restore) {
					this.restore?.();
					this.restore = null;
				}
			};
			lock(referenceElement) {
				if (this.lockCount === 0 || this.restore !== null) return;
				const doc = ownerDocument(referenceElement);
				const html = doc.documentElement;
				const body = doc.body;
				const win = getWindow(html);
				if (isPageScrollLocked(win, html, body)) {
					const observer = new win.MutationObserver(() => {
						if (isPageScrollLocked(win, html, body)) return;
						observer.disconnect();
						this.restore = null;
						this.lock(referenceElement);
					});
					const options = { attributes: true };
					observer.observe(html, options);
					observer.observe(body, options);
					this.restore = () => observer.disconnect();
					return;
				}
				const hasOverlayScrollbars = ios || !hasInsetScrollbars(referenceElement);
				this.restore = hasOverlayScrollbars ? preventScrollOverlayScrollbars(referenceElement) : preventScrollInsetScrollbars(referenceElement);
			}
		};
		var SCROLL_LOCKER = new ScrollLocker();
		/**
		* Locks the scroll of the document when enabled.
		*
		* @param enabled - Whether to enable the scroll lock.
		* @param referenceElement - Element to use as a reference for lock calculations.
		*/
		function useScrollLock(enabled = true, referenceElement = null) {
			useIsoLayoutEffect(() => {
				if (!enabled) return;
				return SCROLL_LOCKER.acquire(referenceElement);
			}, [enabled, referenceElement]);
		}
		//#endregion
		//#region node_modules/@base-ui/react/dialog/root/useDialogRoot.mjs
		function DialogInteractions({ store, parentContext, isDrawer }) {
			const open = store.useState("open");
			const disablePointerDismissal = store.useState("disablePointerDismissal");
			const modal = store.useState("modal");
			const popupElement = store.useState("popupElement");
			const floatingRootContext = store.useState("floatingRootContext");
			const [ownNestedOpenDialogs, setOwnNestedOpenDialogs] = react.useState(0);
			const [ownNestedOpenDrawers, setOwnNestedOpenDrawers] = react.useState(0);
			const isTopmost = ownNestedOpenDialogs === 0;
			const dismiss = useDismiss(floatingRootContext, {
				outsidePressEvent() {
					if (store.context.internalBackdropRef.current || store.context.backdropRef.current) return "intentional";
					return {
						mouse: modal === "trap-focus" ? "sloppy" : "intentional",
						touch: "sloppy"
					};
				},
				outsidePress(event) {
					if (!store.context.outsidePressEnabledRef.current) return false;
					if ("button" in event && event.button !== 0) return false;
					if ("touches" in event) {
						if (event.type === "touchend") {
							if (event.changedTouches.length !== 1 || event.touches.length !== 0) return false;
						} else if (event.touches.length !== 1) return false;
					}
					const target = getTarget(event);
					if (isTopmost && !disablePointerDismissal) {
						if (modal) {
							const internalBackdrop = store.context.internalBackdropRef.current;
							const backdrop = store.context.backdropRef.current;
							return internalBackdrop || backdrop ? internalBackdrop === target || backdrop === target || contains(target, popupElement) && !target?.hasAttribute("data-base-ui-portal") : true;
						}
						return true;
					}
					return false;
				},
				escapeKey: isTopmost
			});
			useScrollLock(open && modal === true, popupElement);
			store.useContextCallback("onNestedDialogOpen", (dialogCount, drawerCount) => {
				setOwnNestedOpenDialogs(dialogCount);
				setOwnNestedOpenDrawers(drawerCount);
			});
			useIsoLayoutEffect(() => {
				if (parentContext?.onNestedDialogOpen) {
					if (open) parentContext.onNestedDialogOpen(ownNestedOpenDialogs + 1, ownNestedOpenDrawers + (isDrawer ? 1 : 0));
					else parentContext.onNestedDialogOpen(0, 0);
				}
				return () => {
					if (parentContext?.onNestedDialogOpen && open) parentContext.onNestedDialogOpen(0, 0);
				};
			}, [
				isDrawer,
				open,
				ownNestedOpenDialogs,
				ownNestedOpenDrawers,
				parentContext
			]);
			usePopupInteractionProps(store, {
				activeTriggerProps: dismiss.reference,
				inactiveTriggerProps: dismiss.trigger,
				popupProps: dismiss.floating,
				nestedOpenDialogCount: ownNestedOpenDialogs,
				nestedOpenDrawerCount: ownNestedOpenDrawers
			});
			return null;
		}
		//#endregion
		//#region node_modules/@base-ui/react/dialog/store/DialogStore.mjs
		var selectors = {
			...popupStoreSelectors,
			modal: (state) => state.modal,
			nested: (state) => state.nested,
			nestedOpenDialogCount: (state) => state.nestedOpenDialogCount,
			nestedOpenDrawerCount: (state) => state.nestedOpenDrawerCount,
			disablePointerDismissal: (state) => state.disablePointerDismissal,
			openMethod: (state) => state.openMethod,
			descriptionElementId: (state) => state.descriptionElementId,
			titleElementId: (state) => state.titleElementId,
			viewportElement: (state) => state.viewportElement,
			role: (state) => state.role
		};
		/**
		* The subset of `DialogStore` that detached handle-backed triggers rely on. Both the real
		* `DialogStore` and the inert fallback store satisfy it, so a trigger can read from whichever
		* store the handle currently exposes.
		*/
		var DialogStore = class extends ReactStore {
			constructor(initialState, floatingId, nested) {
				const triggerElements = new PopupTriggerMap();
				const state = createInitialState(initialState, triggerElements, floatingId, nested);
				super(state, createInitialContext(triggerElements), selectors);
			}
			setOpen = (nextOpen, eventDetails) => {
				eventDetails.preventUnmountOnClose = () => {
					this.set("preventUnmountingOnClose", true);
				};
				if (!nextOpen && eventDetails.trigger == null && this.state.activeTriggerId != null) eventDetails.trigger = this.state.activeTriggerElement ?? void 0;
				this.context.onOpenChange?.(nextOpen, eventDetails);
				if (eventDetails.isCanceled) return;
				this.state.floatingRootContext.dispatchOpenChange(nextOpen, eventDetails);
				const updatedState = { open: nextOpen };
				setPopupOpenState(updatedState, nextOpen, eventDetails.trigger);
				this.update(updatedState);
			};
		};
		function createInitialState(initialState, triggerElements, floatingId, nested = false) {
			const state = {
				...createInitialPopupStoreState(),
				modal: true,
				disablePointerDismissal: false,
				viewportElement: null,
				descriptionElementId: void 0,
				titleElementId: void 0,
				openMethod: null,
				nested: false,
				nestedOpenDialogCount: 0,
				nestedOpenDrawerCount: 0,
				role: "dialog",
				...initialState
			};
			state.floatingRootContext = createPopupFloatingRootContext(triggerElements, floatingId, nested);
			return state;
		}
		function createInitialContext(triggerElements) {
			return {
				popupRef: /*#__PURE__*/ react.createRef(),
				backdropRef: /*#__PURE__*/ react.createRef(),
				internalBackdropRef: /*#__PURE__*/ react.createRef(),
				outsidePressEnabledRef: { current: true },
				triggerElements,
				onOpenChange: void 0,
				onOpenChangeComplete: void 0
			};
		}
		//#endregion
		//#region node_modules/@base-ui/react/dialog/root/useRenderDialogRoot.mjs
		function useRenderDialogRoot(mode, props) {
			const { children, open: openProp, defaultOpen = false, onOpenChange, onOpenChangeComplete, disablePointerDismissal: disablePointerDismissalProp = false, modal: modalProp = true, actionsRef, handle, triggerId: triggerIdProp, defaultTriggerId: defaultTriggerIdProp = null } = props;
			const isDrawer = mode === "drawer";
			const isAlertDialog = mode === "alert-dialog";
			const modal = isAlertDialog ? true : modalProp;
			const disablePointerDismissal = isAlertDialog || disablePointerDismissalProp;
			const role = isAlertDialog ? "alertdialog" : "dialog";
			const parentStore = useDialogRootContext(true);
			const rootState = {
				modal,
				disablePointerDismissal,
				nested: parentStore != null,
				role
			};
			const store = usePopupRootStore((floatingId, floatingNested) => new DialogStore({
				open: defaultOpen,
				openProp,
				activeTriggerId: defaultTriggerIdProp,
				triggerIdProp,
				...rootState
			}, floatingId, floatingNested), true);
			store.useControlledProp("openProp", openProp);
			store.useControlledProp("triggerIdProp", triggerIdProp);
			store.useSyncedValues(rootState);
			store.useContextCallback("onOpenChange", onOpenChange);
			store.useContextCallback("onOpenChangeComplete", onOpenChangeComplete);
			const open = store.useState("open");
			const mounted = store.useState("mounted");
			const payload = store.useState("payload");
			usePopupRootSync(store, open);
			useImplicitActiveTrigger(store);
			const { forceUnmount } = useOpenStateTransitions(open, store);
			react.useImperativeHandle(actionsRef, () => ({
				unmount: forceUnmount,
				close: () => store.setOpen(false, createChangeEventDetails(imperativeAction))
			}), [forceUnmount, store]);
			const shouldRenderInteractions = open || mounted;
			return /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(DialogRootContext.Provider, {
				value: store,
				children: [
					handle && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(PopupHandleAttachment, {
						handle,
						store
					}),
					shouldRenderInteractions && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(DialogInteractions, {
						store,
						parentContext: parentStore?.context,
						isDrawer
					}),
					typeof children === "function" ? children({ payload }) : children
				]
			});
		}
		//#endregion
		//#region node_modules/@base-ui/react/dialog/root/DialogRoot.mjs
		/**
		* Groups all parts of the dialog.
		* Doesn't render its own HTML element.
		*
		* Documentation: [Base UI Dialog](https://base-ui.com/react/components/dialog)
		*/
		function DialogRoot(props) {
			return useRenderDialogRoot("dialog", props);
		}
		//#endregion
		//#region node_modules/@base-ui/react/dialog/title/DialogTitle.mjs
		/**
		* A heading that labels the dialog.
		* Renders an `<h2>` element.
		*
		* Documentation: [Base UI Dialog](https://base-ui.com/react/components/dialog)
		*/
		var DialogTitle = /*#__PURE__*/ react.forwardRef(function DialogTitle(componentProps, forwardedRef) {
			const { render, className, style, id: idProp, ...elementProps } = componentProps;
			const store = useDialogRootContext();
			const id = useBaseUiId(idProp);
			store.useSyncedValueWithCleanup("titleElementId", id);
			return useRenderElement("h2", componentProps, {
				ref: forwardedRef,
				props: [{ id }, elementProps]
			});
		});
		//#endregion
		//#region src/cloud-growth-helpers.ts
		/**
		* Authoritative foreground visibility check combining main-process BrowserWindow state
		* (`isVisible && !isMinimized && isFocused`) with DOM visibility and focus state.
		*/
		function isWindowForegroundVisible(mainWindowVisible, doc) {
			if (mainWindowVisible === false) return false;
			if (doc !== void 0) {
				if (typeof doc.visibilityState === "string" && doc.visibilityState !== "visible") return false;
				if (typeof doc.hasFocus === "function" && !doc.hasFocus()) return false;
			}
			return true;
		}
		//#endregion
		//#region src/cloud-link-policy.ts
		/**
		* Browser-safe link, HTML, and CSP policy shared by the Electron main-process cloud
		* client (`cloud-experiments.ts`) and the renderer growth modal (`tokens-anywhere-growth.tsx`).
		*/
		var ALLOWED_CLOUD_LINK_HOSTS = [
			"agents-anywhere.com",
			"tokens-anywhere.com",
			"tokens-anywhere.cn",
			"dshdesktop.cn"
		];
		/** Verify that a cloud button/footer URL targets an official Anywhere/DSH HTTPS host (or loopback in dev). */
		function isAllowedCloudLinkUrl(raw, allowLoopback = false) {
			const trimmed = raw.trim();
			if (trimmed === "" || trimmed.length > 1024) return false;
			try {
				const parsed = new URL(trimmed);
				if (parsed.username !== "" || parsed.password !== "") return false;
				const host = parsed.hostname.toLowerCase();
				const isLoopback = host === "127.0.0.1" || host === "localhost";
				if (parsed.protocol === "http:") return allowLoopback && isLoopback;
				if (parsed.protocol !== "https:") return false;
				if (isLoopback) return allowLoopback;
				return ALLOWED_CLOUD_LINK_HOSTS.some((suffix) => host === suffix || host.endsWith(`.${suffix}`));
			} catch {
				return false;
			}
		}
		/** Build the strict CSP `img-src` directive restricting remote images to official hosts + inline data URLs. */
		function buildCloudModalImgSrcCsp() {
			return [...ALLOWED_CLOUD_LINK_HOSTS.flatMap((host) => [`https://${host}`, `https://*.${host}`]), "data:"].join(" ");
		}
		//#endregion
		//#region src/client/tokens-anywhere-wordmark.ts
		var TOKENS_ANYWHERE_WORDMARK_MASK_URI = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE1MCAtNjk2IDU2NzAgOTQyIj48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMjE4IDQ3UTIwNi43IDQ3LjMgMTk2IDMyLjdRMTg1LjMgMTggMTg2LjMgNlExODcuMyAtMTAgMTk1LjMgLTQwUTIwMy4zIC03MCAyMTMuMyAtMTAxUTIyMy4zIC0xMzIgMjMxLjMgLTE1MFEyMzUuMyAtMTY2IDIzOC44IC0xNzguNVEyNDIuMyAtMTkxIDI0My4zIC0xOTVRMjQ2LjMgLTE5OSAyNTIuOCAtMjE2UTI1OS4zIC0yMzMgMjYzLjMgLTI0OVEyNjUuMyAtMjU3IDI3MS44IC0yNzkuNVEyNzguMyAtMzAyIDI4Ny44IC0zMzJRMjk3LjMgLTM2MiAzMDYuOCAtMzkxUTMxNi4zIC00MjAgMzIzLjMgLTQ0MlEzMzAuMyAtNDY0IDMzMi4zIC00NzFRMzQwLjMgLTQ4MyAzNDQuMyAtNDk0UTM0OC4zIC01MDUgMzQ5LjMgLTUwOVEzNTUuMyAtNTEzIDM1Ni4zIC01MTkuNVEzNTcuMyAtNTI2IDM1Ny4zIC01MzBRMzU3LjMgLTUzNSAzNjAuOCAtNTM4UTM2NC4zIC01NDEgMzY0LjMgLTU0NVEzNjguMyAtNTQ4IDM2OS4zIC01NTEuN1EzNzAuMyAtNTU1LjMgMzc1LjMgLTU2MC4zTDM4MC4zIC01ODNMNDQ5LjMgLTU4NFE0NDcuMyAtNTcyIDQ0My4zIC01NTQuNVE0MzkuMyAtNTM3IDQyNC4zIC01MDhRNDE5LjMgLTQ4OCA0MTIuOCAtNDcyUTQwNi4zIC00NTYgNDA3LjMgLTQ1MVE0MDUuMyAtNDQ5IDM5OC44IC00MzFRMzkyLjMgLTQxMyAzODMuOCAtMzg3UTM3NS4zIC0zNjEgMzY2LjggLTMzNVEzNTguMyAtMzA5IDM1MS44IC0yODkuNVEzNDUuMyAtMjcwIDM0My4zIC0yNjVRMzM1LjMgLTI0OSAzMjUuMyAtMjE4UTMxNS4zIC0xODcgMjk1LjMgLTEzNFEyODcuMyAtMTE4IDI3NS44IC04NlEyNjQuMyAtNTQgMjU3LjMgLTI4UTI0Ni4zIDExIDI0MC41IDI3UTIzNC43IDQzIDIzMC4zIDQ1LjJRMjI2IDQ3LjMgMjE4IDQ3Wk0yMjYuMyAtNTQ2LjNRMTk0IC01NDQuMyAxODAuMiAtNTUxLjdRMTY2LjMgLTU1OSAxNzAuMyAtNTc1UTE3My4zIC01ODcgMTgzLjggLTU5My44UTE5NC4zIC02MDAuNyAyMTcuMyAtNjA0LjdRMjI4LjMgLTYwNi43IDI0NS44IC02MDkuN1EyNjMuMyAtNjEyLjcgMjc5LjMgLTYxNS43UTMxMi4zIC02MTkuNyAzMzMuOCAtNjIyLjdRMzU1LjMgLTYyNS43IDM3OC4zIC02MjcuN1E0MDEuMyAtNjI5LjcgNDM2LjMgLTYzMS43UTQ2NS4zIC02MzMuNyA0ODUuOCAtNjM1LjJRNTA2LjMgLTYzNi43IDUwNi4zIC02MzYuN1E1MDkuMyAtNjM2LjcgNTI3LjMgLTYzNC43UTU0NS4zIC02MzIuNyA1NjYuMyAtNjI5LjdRNTg3LjMgLTYyNi43IDU5Ny4zIC02MjIuN1E2MjAuMyAtNjE3LjcgNjMyIC02MDcuM1E2NDMuNyAtNTk3IDY0Ny43IC01ODBRNjUwLjcgLTU2OCA2NDcuNyAtNTY0LjJRNjQ0LjcgLTU2MC4zIDYzNi43IC01NTYuM1E2MTMuNyAtNTQ5LjMgNjAxLjUgLTU0Ny44UTU4OS4zIC01NDYuMyA1NzUuMyAtNTUxLjNRNTcwLjMgLTU1Ni4zIDU2My44IC01NjAuM1E1NTcuMyAtNTY0LjMgNTQxLjggLTU2Ni44UTUyNi4zIC01NjkuMyA0OTMuMyAtNTcxLjNRNDY1LjMgLTU2OC4zIDQ0NC4zIC01NjguM1E0MjMuMyAtNTY4LjMgNDIzLjMgLTU2My4zTDM2NC4zIC01NjAuM0wzMTUuMyAtNTU1LjNRMzA1LjMgLTU1NC4zIDI4Ny4zIC01NTIuOFEyNjkuMyAtNTUxLjMgMjUyLjMgLTU0OS44UTIzNS4zIC01NDguMyAyMjYuMyAtNTQ2LjNaTTUzNi43IC0xMi4zUTUyMy43IC0xMi4zIDUxNi4yIC0xNy4zUTUwOC43IC0yMi4zIDQ5Ny43IC0zMS4zUTQ3OC43IC01MS4zIDQ2OS41IC03MS4zUTQ2MC4zIC05MS4zIDQ2My4zIC0xMDguM1E0NjYuMyAtMTE2LjMgNDY1LjggLTEyMy44UTQ2NS4zIC0xMzEuMyA0NjUuMyAtMTMxLjNRNDYwLjMgLTEzNi4zIDQ2Mi4zIC0xMzcuOFE0NjQuMyAtMTM5LjMgNDY2LjMgLTE0My4zUTQ3Mi4zIC0xNDMuMyA0NzAuMyAtMTU0LjNRNDY4LjMgLTE2Mi4zIDQ3Ny44IC0xODkuMlE0ODcuMyAtMjE2IDUwMi4zIC0yNDBRNTA4LjMgLTI1MCA1MjAuMyAtMjY2LjVRNTMyLjMgLTI4MyA1NDYuOCAtMjk5LjVRNTYxLjMgLTMxNiA1NzMuMyAtMzI2UTU5OC4zIC0zNDcgNjE4LjIgLTM1OFE2MzggLTM2OSA2NjAgLTM3NFE2ODIgLTM3OSA2OTUuNSAtMzc5UTcwOSAtMzc5IDcyNCAtMzYzUTc0NyAtMzUzIDc1Ny4yIC0zMzhRNzY3LjMgLTMyMyA3NzAuMyAtMjk2UTc3My4zIC0yNjYgNzY1LjMgLTIyNS44UTc1Ny4zIC0xODUuNyA3MTcuMyAtMTI4LjdRNjkyLjMgLTkyLjcgNjcwLjMgLTc0LjNRNjQ4LjMgLTU2IDYxOS4zIC0zOVE1OTguMyAtMjUgNTc5IC0xOS43UTU1OS43IC0xNC4zIDUzNi43IC0xMi4zWk02MzQuNyAtMTIzLjdRNjU4IC0xNDggNjcwLjggLTE3MS43UTY4My43IC0xOTUuMyA2OTYgLTIzMC4zUTcwMCAtMjM5LjcgNzAxLjIgLTI1NS4zUTcwMi4zIC0yNzEgNzAxIC0yODUuMlE2OTkuNyAtMjk5LjMgNjkzLjcgLTMwMS4zUTY4Mi43IC0zMDguMyA2NjguMyAtMzA1LjVRNjU0IC0zMDIuNyA2MzYgLTI4OFE2MDUuMyAtMjYyLjMgNTgxLjUgLTIyNS44UTU1Ny43IC0xODkuMyA1MzkuNyAtMTQxUTUyOC43IC0xMDguNyA1MzcuMiAtOTAuMlE1NDUuNyAtNzEuNyA1NzEuMiAtNzcuOFE1OTYuNyAtODQgNjM0LjcgLTEyMy43Wk04NDEuMyAtMi4zUTgzMy4zIC01LjMgODIzIC0xNi4yUTgxMi43IC0yNyA4MDUuMyAtNDEuMlE3OTggLTU1LjMgNzk4IC02Ni4zUTgwMyAtNzcuMyA4MTEuMiAtMTA1UTgxOS4zIC0xMzIuNyA4MzEgLTE2OC4zUTgzOSAtMTc5LjMgODQzLjUgLTE5NC4yUTg0OCAtMjA5IDg1MiAtMjIxUTg2MCAtMjM3LjcgODcwLjcgLTI2Mi4zUTg4MS4zIC0yODcgODkxLjUgLTMxMi43UTkwMS43IC0zMzguMyA5MDkuNyAtMzU2LjNROTIzIC0zODQuMyA5MzIuNSAtNDA2LjhROTQyIC00MjkuMyA5NTEuNSAtNDUyUTk2MSAtNDc0LjcgOTcyIC01MDEuN1E5ODUgLTUzMC43IDk5Ny41IC01NjAuMlExMDEwIC01ODkuNyAxMDE5LjUgLTYxMy4zUTEwMjkgLTYzNyAxMDMxIC02NDdRMTAzMC43IC02NTUgMTAzNCAtNjU4LjhRMTAzNy4zIC02NjIuNyAxMDQxLjcgLTY2M1ExMDQ2IC02NjYuNyAxMDUyLjMgLTY2Ny4zUTEwNTguNyAtNjY4IDEwNjIuNyAtNjY4UTEwNjkuMyAtNjY3LjMgMTA4MS4yIC02NTEuNVExMDkzIC02MzUuNyAxMDkzIC02MjMuN1ExMDkzIC02MDcuNyAxMDc3LjUgLTU2My44UTEwNjIgLTUyMCAxMDMzLjcgLTQ2M1E5OTkuMyAtMzg4LjcgOTc5LjUgLTM0My4zUTk1OS43IC0yOTggOTUyLjMgLTI3Ni43UTk0NSAtMjU1LjMgOTQ2LjcgLTI1MS43UTk0Ni43IC0yNTEuNyA5NTguNyAtMjU3UTk3MC43IC0yNjIuMyA5ODYuNyAtMjc0UTk5Ny43IC0yODAuMyAxMDExIC0yOTBRMTAyNC4zIC0yOTkuNyAxMDM2LjggLTMwOC4zUTEwNDkuMyAtMzE3IDEwNTcuMyAtMzE5UTEwNjcgLTMyNS43IDEwNzguNyAtMzMyLjdRMTA5MC4zIC0zMzkuNyAxMDk1LjcgLTM0NFExMTEzLjMgLTM1NCAxMTIyLjcgLTM1MC4zUTExMzIgLTM0Ni43IDExNDEgLTMzNC43UTExNTIgLTMyMS43IDExNDYuNSAtMzEwLjVRMTE0MSAtMjk5LjMgMTExNCAtMjgxUTEwOTIuNyAtMjY3IDEwNjQuNyAtMjUwLjJRMTAzNi43IC0yMzMuMyAxMDE0LjggLTIyMC4zUTk5MyAtMjA3LjMgOTg4IC0yMDNROTg4IC0yMDMgOTk2LjMgLTE4OC43UTEwMDQuNyAtMTc0LjMgMTAxMi43IC0xNjIuM1ExMDIwLjcgLTE0Ni4zIDEwMzEgLTEyOS4yUTEwNDEuMyAtMTEyIDEwNDMuMyAtMTA1LjNRMTA1NC4zIC03OS4zIDEwNzIuOCAtNjguM1ExMDkxLjMgLTU3LjMgMTExNSAtNjcuM1ExMTMzLjMgLTc0IDExNDMuMiAtNzAuNVExMTUzIC02NyAxMTU4IC01NS43UTExNjIgLTQ3LjcgMTE2MSAtNDIuN1ExMTYwIC0zNy43IDExNDcuNyAtMjZRMTEyNS43IC03IDExMDMuOCAwLjhRMTA4MiA4LjcgMTA2My4zIC0yUTEwNDYuMyAtNi43IDEwMjUuNSAtMjcuMlExMDA0LjcgLTQ3LjcgOTY5LjcgLTkzUTk2OS43IC05NyA5NjUuMyAtMTA2LjNROTYxIC0xMTUuNyA5NTcuNyAtMTIxUTk1My43IC0xMjkgOTQ4LjIgLTEzNy41UTk0Mi43IC0xNDYgOTQyLjcgLTE0NlE5NDEuNyAtMTUyLjMgOTM4LjIgLTE1OFE5MzQuNyAtMTYzLjcgOTI5IC0xNjguN1E5MTcgLTE3MSA5MTAuNyAtMTYxLjNROTA0LjMgLTE1MS43IDg5Ny4zIC0xNDAuM1E4OTIgLTEyNi43IDg4NSAtMTA2LjJRODc4IC04NS43IDg3My43IC02NS41UTg2OS4zIC00NS4zIDg3MC4zIC0zMi4zUTg3MC43IC0xOCA4NjQgLTEwLjJRODU3LjMgLTIuMyA4NDEuMyAtMi4zWk0xMjg5LjcgOFExMjQyIDggMTIxMy41IC0yNVExMTg1IC01OCAxMTg1LjcgLTExMy4zUTExODcgLTE0OS4zIDExOTkuOCAtMTkxLjNRMTIxMi43IC0yMzMuMyAxMjM0LjIgLTI3Mi43UTEyNTUuNyAtMzEyIDEyODEuMyAtMzQxLjVRMTMwNyAtMzcxIDEzMzQgLTM4M1ExMzQ0IC0zODggMTM1NS41IC0zOTAuOFExMzY3IC0zOTMuNyAxMzc4LjcgLTM5My43UTEzOTAgLTM5My43IDE0MDIuOCAtMzkwLjhRMTQxNS43IC0zODggMTQyNS4zIC0zODMuN1ExNDQ0LjMgLTM3Ni43IDE0NTYuMiAtMzYzLjNRMTQ2OCAtMzUwIDE0NzIuNyAtMzIzLjNRMTQ3NC43IC0zMDcuMyAxNDc0IC0yOTguMlExNDczLjMgLTI4OSAxNDY4LjMgLTI3NC43UTE0NTYgLTIzOS43IDE0MzQuNSAtMjEyLjNRMTQxMyAtMTg1IDEzODIgLTE2OVExMzc0IC0xNjQuMyAxMzY0LjUgLTE2Mi4yUTEzNTUgLTE2MCAxMzQ1IC0xNjBRMTMyNC43IC0xNjAgMTMwNi44IC0xNjdRMTI4OSAtMTc0IDEyNzcgLTE4Ny4zTDEyNjkuNyAtMTk1TDEyNjYgLTE4Ni4zUTEyNTcgLTE2MiAxMjUyLjUgLTE0Mi4zUTEyNDggLTEyMi43IDEyNDggLTEwOFExMjQ4IC05NiAxMjUwIC04NC41UTEyNTIgLTczIDEyNTcgLTY1UTEyNjEgLTU5LjMgMTI2OS41IC01Ni43UTEyNzggLTU0IDEyODguNyAtNTRRMTI5NS4zIC01NCAxMzAyLjIgLTU0LjVRMTMwOSAtNTUgMTMxNSAtNTcuM1ExMzMyLjMgLTYyLjcgMTM0My4yIC03MC41UTEzNTQgLTc4LjMgMTM2NS43IC04NkwxMzY5LjcgLTg4TDEzNjguNyAtODlRMTM4Mi4zIC05NiAxMzkwLjcgLTEwMC44UTEzOTkgLTEwNS43IDE0MDAgLTEwNi4zUTE0MDQgLTEwNy43IDE0MDguMyAtMTExUTE0MTguMyAtMTE0LjMgMTQzMS4yIC0xMDYuNVExNDQ0IC05OC43IDE0NDQgLTg2LjdRMTQ0My4zIC04MS4zIDE0MzUuMiAtNzBRMTQyNyAtNTguNyAxNDE2LjUgLTQ4LjVRMTQwNiAtMzguMyAxMzk3LjcgLTM1LjNRMTM5NiAtMzQuMyAxMzkxIC0zMi4yUTEzODYgLTMwIDEzODMuNyAtMjhIMTM4NC43UTEzNzUuNyAtMTYgMTM2Ni43IC0xNkgxMzU4LjdRMTM1NC43IC05IDEzMzIuNyAtMC41UTEzMTAuNyA4IDEyODkuNyA4Wk0xMzM3IC0yMTlRMTM1MiAtMjE5IDEzNjMuNSAtMjI3UTEzNzUgLTIzNSAxMzg0IC0yNDVRMTQwNS4zIC0yNjguNyAxNDEwIC0yOTQuN1ExNDE0LjcgLTMyMC43IDE0MDQgLTMzMlExMzk5LjMgLTMzNSAxMzk1LjMgLTMzNS44UTEzOTEuMyAtMzM2LjcgMTM4MS4zIC0zMzRRMTM3MS43IC0zMzIuNyAxMzU2LjUgLTMyMS43UTEzNDEuMyAtMzEwLjcgMTMyNi43IC0yOTUuN1ExMzEyIC0yODAuNyAxMzAzIC0yNjcuM0wxMjkwIC0yNDYuM1ExMjk2IC0yNDguNyAxMzAxLjUgLTI0OS4yUTEzMDcgLTI0OS43IDEzMDggLTI0OC4zUTEzMTEgLTI0Mi4zIDEzMTQuMyAtMjM1LjNRMTMxNy43IC0yMjguMyAxMzIyLjggLTIyMy43UTEzMjggLTIxOSAxMzM3IC0yMTlaTTE4MzMgLTkuM1ExODIxLjMgLTkuMyAxODA5LjcgLTE5LjhRMTc5OCAtMzAuMyAxNzkwIC00Ny4yUTE3ODIgLTY0IDE3ODIgLTgyUTE3ODIgLTk3IDE3ODguOCAtMTMzLjVRMTc5NS43IC0xNzAgMTgwNi43IC0yMTJRMTgxMi43IC0yMzQgMTgxMS4yIC0yMzhRMTgwOS43IC0yNDIgMTc5My43IC0yMzMuM1ExNzg0LjMgLTIyOS4zIDE3NzYuOCAtMjI0LjhRMTc2OS4zIC0yMjAuMyAxNzYzLjMgLTIxNC4zUTE3NTcuMyAtMjExLjcgMTc0Ni4yIC0yMDIuMlExNzM1IC0xOTIuNyAxNzIyIC0xODIuN1ExNzEyLjMgLTE3NS4zIDE2OTcuOCAtMTYyLjNRMTY4My4zIC0xNDkuMyAxNjY5LjIgLTEzNi4zUTE2NTUgLTEyMy4zIDE2NDcgLTExNS43UTE2NDIuMyAtMTExIDE2MzIuOCAtMTAzLjNRMTYyMy4zIC05NS43IDE2MTIuOCAtODlRMTYwMi4zIC04Mi4zIDE1OTMgLTc5LjNRMTU4MyAtNzkuMyAxNTc0LjggLTg0LjdRMTU2Ni43IC05MCAxNTY2IC05OC43UTE1NjUuMyAtMTA1LjMgMTU2Ni4yIC0xMjMuNVExNTY3IC0xNDEuNyAxNTcxLjggLTE2OC41UTE1NzYuNyAtMTk1LjMgMTU4OC43IC0yMjZRMTU5MC43IC0yMzIuMyAxNTk0LjUgLTI0Ni4zUTE1OTguMyAtMjYwLjMgMTYwNCAtMjc4LjdRMTYwOS43IC0yOTcgMTYxNS43IC0zMTVRMTYxNyAtMzIxLjMgMTYxOC43IC0zMzBRMTYyMC4zIC0zMzguNyAxNjIyLjggLTM0Ny4yUTE2MjUuMyAtMzU1LjcgMTYyOSAtMzU5LjNRMTYzMi43IC0zNjYuMyAxNjQwLjggLTM2NC44UTE2NDkgLTM2My4zIDE2NTUuMyAtMzU2UTE2NjguNyAtMzQ2LjcgMTY3MiAtMzMxLjJRMTY3NS4zIC0zMTUuNyAxNjcwLjcgLTI5MS43UTE2NzMgLTI4MS43IDE2NzEuOCAtMjcwLjJRMTY3MC43IC0yNTguNyAxNjY3LjcgLTI0OVExNjY0LjcgLTIzOS4zIDE2NjIgLTIzMy41UTE2NTkuMyAtMjI3LjcgMTY1OS4zIC0yMjguM1ExNjYzLjMgLTIyOSAxNjc1LjIgLTIzNy43UTE2ODcgLTI0Ni4zIDE3MDYgLTI1Ny4zUTE3MjQuNyAtMjcxLjMgMTczNyAtMjgwLjVRMTc0OS4zIC0yODkuNyAxNzU3LjIgLTI5NC43UTE3NjUgLTI5OS43IDE3NjguMyAtMzAxLjNRMTc3Mi43IC0zMDIuNyAxNzc3LjUgLTMwNVExNzgyLjMgLTMwNy4zIDE3ODUgLTMxMFExNzg3LjcgLTMxMi43IDE3ODkuMyAtMzEzUTE3OTEgLTMxMy4zIDE3OTEgLTMxMy4zUTE3OTIgLTMxMy4zIDE3OTcuMiAtMzE1UTE4MDIuMyAtMzE2LjcgMTgwNy4zIC0zMTkuM1ExODE2IC0zMjMuMyAxODI4LjMgLTMyMC4yUTE4NDAuNyAtMzE3IDE4NTAuNyAtMzA5LjJRMTg2MC43IC0zMDEuMyAxODYwLjcgLTI5MlExODYwLjcgLTI4OC4zIDE4NjMgLTI4NlExODY1LjMgLTI4My43IDE4NjYgLTI4Mi43UTE4NzMgLTI4MC43IDE4NzYuOCAtMjYwLjVRMTg4MC43IC0yNDAuMyAxODc1LjMgLTIxNy4zUTE4NzUuMyAtMjAyIDE4NjkuMyAtMTc3LjdRMTg2My4zIC0xNTMuMyAxODU4IC0xMzAuN1ExODUwIC0xMDMuNyAxODQ4LjIgLTg0LjhRMTg0Ni4zIC02NiAxODQ4LjcgLTU0LjJRMTg1MSAtNDIuMyAxODU0LjMgLTM1UTE4NTcgLTI3LjcgMTg1MS43IC0xOC41UTE4NDYuMyAtOS4zIDE4MzMgLTkuM1pNMjA2Ny4zIC03UTIwMTYuMiAtNyAxOTkyLjcgLTQyLjNRMTk4NS43IC01NC4zIDE5ODYuMiAtNjYuOFExOTg2LjcgLTc5LjMgMTk5Mi43IC04NC41UTE5OTguNyAtODkuNyAyMDA3LjMgLTc4LjdRMjAyMSAtNzAuNyAyMDQ2LjMgLTcwLjdRMjA1OSAtNzAuNyAyMDcxLjUgLTcyLjVRMjA4NCAtNzQuMyAyMDk3LjcgLTc4UTIxMTUuMyAtODMuMyAyMTIwLjggLTkxUTIxMjYuMyAtOTguNyAyMTE4LjMgLTEwNEgyMTE5LjNRMjA5MyAtMTExIDIwNjYuNyAtMTI1LjdRMjA0MC4zIC0xNDAuMyAyMDIxLjcgLTE1OC4yUTIwMDMgLTE3NiAyMDAwIC0xOTFRMTk5MiAtMjIyLjggMjAwNCAtMjU2UTIwMTYgLTI4OS4zIDIwMzguMyAtMzE0LjdRMjA0Ni43IC0zMjAgMjA2MCAtMzI4LjhRMjA3My4zIC0zMzcuNyAyMDgwLjMgLTMzOC43Vi0zMzcuN1EyMDk5LjMgLTM1Ny43IDIxMjUuNyAtMzY5LjhRMjE1MiAtMzgyIDIxODMuNCAtMzkyLjJMMjE5OC41IC0zOTQuM1EyMjEwLjcgLTM5Ni4zIDIyMTkuMSAtMzk2LjNRMjIxOC4xIC0zOTYuMyAyMjIzLjQgLTM5NC43UTIyMjguNyAtMzkzIDIyMzIuNyAtMzkyUTIyMzguNyAtMzg5IDIyNDMuMyAtMzg5UTIyNTYuNyAtMzg3IDIyNjguNSAtMzc2LjJRMjI4MC4zIC0zNjUuMyAyMjg3LjUgLTM1MC45UTIyOTQuNyAtMzM2LjUgMjI5Mi43IC0zMjMuN1EyMjkwLjMgLTMwMy4zIDIyNzkuMyAtMjg1LjhRMjI2OC4zIC0yNjguMyAyMjU0LjMgLTI2NlEyMjU2LjMgLTI2NyAyMjUxLjMgLTI2OS43UTIyNDYuMyAtMjcyLjMgMjI0MS4zIC0yNzUuM0wyMjM4LjEgLTI3My4zUTIyMzguMSAtMjczLjMgMjIzNy41IC0yNzZRMjIzNyAtMjc4LjcgMjIzNSAtMjgyLjdRMjIzMS43IC0yODkgMjIzMS4yIC0yOTYuN1EyMjMwLjcgLTMwNC4zIDIyMzEuNyAtMzEzLjdRMjIzMy43IC0zMjQuNyAyMjMyLjMgLTMyNi43UTIyMzEgLTMyOC43IDIyMTkuMyAtMzI5LjdRMjIwNS43IC0zMzIuNyAyMTgxLjMgLTMyNS41UTIxNTcgLTMxOC4zIDIxMzkuNCAtMzA0LjdRMjExOCAtMjkxIDIxMDQuOCAtMjgwUTIwOTEuNyAtMjY5IDIwODQgLTI1OC44UTIwNzYuMyAtMjQ4LjcgMjA2OS43IC0yMzMuOVEyMDY1IC0yMjcgMjA2MS43IC0yMjAuOFEyMDU4LjMgLTIxNC43IDIwNTguMyAtMjA5LjhRMjA1OC4zIC0xOTkuMSAyMDc1IC0xODcuOFEyMDkxLjcgLTE3Ni42IDIxMjUgLTE2MlEyMTUxLjMgLTE1MSAyMTY2LjIgLTEzNlEyMTgxIC0xMjEgMjE4OCAtMTA0UTIxOTAgLTEwMCAyMTkwLjUgLTkyLjhRMjE5MSAtODUuNyAyMTg5IC04My43UTIxOTEgLTgxLjcgMjE5MSAtODAuM1YtODEuM1EyMTk5IC02OC4zIDIxOTAuNSAtNTQuMlEyMTgyIC00MCAyMTYzIC0yOS4yUTIxNDQgLTE4LjMgMjExOCAtMTNIMjExOVEyMTA1LjMgLTkuNiAyMDkyLjEgLTguM1EyMDc4LjkgLTcgMjA2Ny4zIC03Wk0yNTI1LjMgMzNRMjUwNy4zIDIzIDI1MDUuOCAxMVEyNTA0LjMgLTEgMjUxOS4zIC0zMVEyNTM0LjMgLTYxIDI1NjYuMyAtMTI0UTI1OTAuMyAtMTY5IDI2MDEuNSAtMTk0LjVRMjYxMi43IC0yMjAgMjYxNiAtMjMxUTI2MTkuMyAtMjQyIDI2MTkuMyAtMjQ1UTI2MTcuMyAtMjU0IDI2MjEuMyAtMjU5LjVRMjYyNS4zIC0yNjUgMjYzNC4zIC0yNjlRMjYzOS4zIC0yNzQgMjY1MyAtMjg3UTI2NjYuNyAtMzAwIDI2NzYuNiAtMzE4UTI2ODUuNSAtMzM5IDI2OTcuNCAtMzYxUTI3MDkuMyAtMzgzIDI3MjkgLTQxNi41UTI3NDguNyAtNDUwIDI3ODAuNyAtNTA0UTI4MDAuNyAtNTM5IDI4MjUuOCAtNTc4UTI4NTEgLTYxNyAyODc4IC02NTNRMjg4OSAtNjY3IDI4OTkgLTY3NS4zUTI5MDkgLTY4My43IDI5MTggLTY4M1EyOTMzLjMgLTY4MyAyOTUxIC02NzMuOFEyOTY4LjcgLTY2NC43IDI5ODMgLTY1MC4zUTI5OTcuMyAtNjM2IDMwMDMuMyAtNjIxUTMwMDguMyAtNjEzIDMwMDcuMyAtNTg3UTMwMDYuMyAtNTYxIDMwMDMuMyAtNTI0UTMwMDAuMyAtNDg3IDI5OTYuMyAtNDQ1UTI5OTMuMyAtNDA0IDI5ODcuMyAtMzQ4UTI5ODEuMyAtMjkyIDI5NzUuOCAtMjMxUTI5NzAuMyAtMTcwIDI5NjcuMyAtMTEzLjVRMjk2NC4zIC01NyAyOTY3LjMgLTE1UTI5NjguMyAtNiAyOTY3LjMgMlEyOTY2LjMgMTAgMjk2Ni4zIDE1UTI5NjAuMyAyMSAyOTQ0LjYgMjAuNVEyOTI4LjggMjAgMjkxNC4yIDE0UTI4OTkuNyA4IDI4OTcuNyAtMVEyODk0LjcgLTQgMjg5NCAtOC4zUTI4OTMuMyAtMTIuNyAyODk0LjMgLTMwLjVRMjg5NS4zIC00OC4zIDI4OTYuNyAtOTBMMjkwMS43IC0yNDlMMjg4OC43IC0yNDhRMjg3OS43IC0yNDggMjg1NS4xIC0yNDZRMjgzMC42IC0yNDQgMjgwMi4xIC0yNDAuNVEyNzczLjYgLTIzNyAyNzQ5LjYgLTIzMy41UTI3MjUuNSAtMjMwIDI3MTYuNyAtMjI3UTI3MDcuNyAtMjI3IDI2OTUuMiAtMjE1UTI2ODIuNyAtMjAzIDI2NzEuNyAtMTg0UTI2NjcuNyAtMTcwIDI2NTcuMiAtMTU0LjVRMjY0Ni43IC0xMzkgMjY0Ni43IC0xMzRRMjYzOS43IC0xMjkgMjYzNS4yIC0xMjJRMjYzMC44IC0xMTUgMjYzMC44IC0xMTVRMjYzMC44IC0xMDkgMjYyMS41IC04NS41UTI2MTIuMiAtNjIgMjU5OC40IC0zMy41UTI1ODQuNyAtNSAyNTcwLjcgMTZMMjU0Ny43IDUwWk0yNzQzIC0yOTYuM1EyNzQzIC0yOTYuMyAyNzUzLjcgLTI5OC4zUTI3NjQuNCAtMzAwLjMgMjc3OS4yIC0zMDIuOFEyNzk0IC0zMDUuMyAyODA2IC0zMDUuM1EyODQxLjcgLTMxNCAyODU5LjUgLTMxNy4zUTI4NzcuMyAtMzIwLjcgMjg4NS43IC0zMjAuOFEyODk0IC0zMjEgMjkwMCAtMzE4UTI5MDQgLTMxMyAyOTA3LjUgLTMxMlEyOTExIC0zMTEgMjkxMSAtMzExUTI5MTIgLTMxMyAyOTE0LjMgLTMzMy4zUTI5MTYuNyAtMzUzLjcgMjkyMC4zIC0zODMuN1EyOTI0IC00MTMuNyAyOTI3LjcgLTQ0Ni4yUTI5MzEuMyAtNDc4LjcgMjkzMy43IC01MDYuNVEyOTM2IC01MzQuMyAyOTM3IC01NDkuM1EyOTM4IC01NjguMyAyOTM4IC01ODMuOFEyOTM4IC01OTkuMyAyOTM4IC01OTkuM1EyOTMyIC01OTkuMyAyOTEzLjUgLTU3Ny41UTI4OTUgLTU1NS43IDI4NzEuOCAtNTE5LjhRMjg0OC43IC00ODQgMjgyNy43IC00NDNRMjgxNy43IC00MjQgMjgwOC44IC00MTAuM1EyNzk5LjkgLTM5Ni43IDI3OTUgLTM5Ni43UTI3OTMuMSAtMzk0LjcgMjc4My45IC0zNzkuOVEyNzc0LjcgLTM2NSAyNzY0LjIgLTM0Ni41UTI3NTMuNyAtMzI4IDI3NDYuOCAtMzEzLjFRMjc0MCAtMjk4LjMgMjc0MyAtMjk2LjNaTTMzNzcgLTkuM1EzMzY1LjMgLTkuMyAzMzUzLjcgLTE5LjhRMzM0MiAtMzAuMyAzMzM0IC00Ny4yUTMzMjYgLTY0IDMzMjYgLTgyUTMzMjYgLTk3IDMzMzIuOCAtMTMzLjVRMzMzOS43IC0xNzAgMzM1MC43IC0yMTJRMzM1Ni43IC0yMzQgMzM1NS4yIC0yMzhRMzM1My43IC0yNDIgMzMzNy43IC0yMzMuM1EzMzI4LjMgLTIyOS4zIDMzMjAuOCAtMjI0LjhRMzMxMy4zIC0yMjAuMyAzMzA3LjMgLTIxNC4zUTMzMDEuMyAtMjExLjcgMzI5MC4yIC0yMDIuMlEzMjc5IC0xOTIuNyAzMjY2IC0xODIuN1EzMjU2LjMgLTE3NS4zIDMyNDEuOCAtMTYyLjNRMzIyNy4zIC0xNDkuMyAzMjEzLjIgLTEzNi4zUTMxOTkgLTEyMy4zIDMxOTEgLTExNS43UTMxODYuMyAtMTExIDMxNzYuOCAtMTAzLjNRMzE2Ny4zIC05NS43IDMxNTYuOCAtODlRMzE0Ni4zIC04Mi4zIDMxMzcgLTc5LjNRMzEyNyAtNzkuMyAzMTE4LjggLTg0LjdRMzExMC43IC05MCAzMTEwIC05OC43UTMxMDkuMyAtMTA1LjMgMzExMC4yIC0xMjMuNVEzMTExIC0xNDEuNyAzMTE1LjggLTE2OC41UTMxMjAuNyAtMTk1LjMgMzEzMi43IC0yMjZRMzEzNC43IC0yMzIuMyAzMTM4LjUgLTI0Ni4zUTMxNDIuMyAtMjYwLjMgMzE0OCAtMjc4LjdRMzE1My43IC0yOTcgMzE1OS43IC0zMTVRMzE2MSAtMzIxLjMgMzE2Mi43IC0zMzBRMzE2NC4zIC0zMzguNyAzMTY2LjggLTM0Ny4yUTMxNjkuMyAtMzU1LjcgMzE3MyAtMzU5LjNRMzE3Ni43IC0zNjYuMyAzMTg0LjggLTM2NC44UTMxOTMgLTM2My4zIDMxOTkuMyAtMzU2UTMyMTIuNyAtMzQ2LjcgMzIxNiAtMzMxLjJRMzIxOS4zIC0zMTUuNyAzMjE0LjcgLTI5MS43UTMyMTcgLTI4MS43IDMyMTUuOCAtMjcwLjJRMzIxNC43IC0yNTguNyAzMjExLjcgLTI0OVEzMjA4LjcgLTIzOS4zIDMyMDYgLTIzMy41UTMyMDMuMyAtMjI3LjcgMzIwMy4zIC0yMjguM1EzMjA3LjMgLTIyOSAzMjE5LjIgLTIzNy43UTMyMzEgLTI0Ni4zIDMyNTAgLTI1Ny4zUTMyNjguNyAtMjcxLjMgMzI4MSAtMjgwLjVRMzI5My4zIC0yODkuNyAzMzAxLjIgLTI5NC43UTMzMDkgLTI5OS43IDMzMTIuMyAtMzAxLjNRMzMxNi43IC0zMDIuNyAzMzIxLjUgLTMwNVEzMzI2LjMgLTMwNy4zIDMzMjkgLTMxMFEzMzMxLjcgLTMxMi43IDMzMzMuMyAtMzEzUTMzMzUgLTMxMy4zIDMzMzUgLTMxMy4zUTMzMzYgLTMxMy4zIDMzNDEuMiAtMzE1UTMzNDYuMyAtMzE2LjcgMzM1MS4zIC0zMTkuM1EzMzYwIC0zMjMuMyAzMzcyLjMgLTMyMC4yUTMzODQuNyAtMzE3IDMzOTQuNyAtMzA5LjJRMzQwNC43IC0zMDEuMyAzNDA0LjcgLTI5MlEzNDA0LjcgLTI4OC4zIDM0MDcgLTI4NlEzNDA5LjMgLTI4My43IDM0MTAgLTI4Mi43UTM0MTcgLTI4MC43IDM0MjAuOCAtMjYwLjVRMzQyNC43IC0yNDAuMyAzNDE5LjMgLTIxNy4zUTM0MTkuMyAtMjAyIDM0MTMuMyAtMTc3LjdRMzQwNy4zIC0xNTMuMyAzNDAyIC0xMzAuN1EzMzk0IC0xMDMuNyAzMzkyLjIgLTg0LjhRMzM5MC4zIC02NiAzMzkyLjcgLTU0LjJRMzM5NSAtNDIuMyAzMzk4LjMgLTM1UTM0MDEgLTI3LjcgMzM5NS43IC0xOC41UTMzOTAuMyAtOS4zIDMzNzcgLTkuM1pNMzU4Mi4zIDIzMi43UTM1ODAuMyAyMzQuMyAzNTcyLjggMjI5UTM1NjUuMyAyMjMuNyAzNTU5IDIxNC43UTM1NTIuNyAyMDUuNyAzNTU0IDE5Ni4zUTM1NTAgMTgyLjMgMzU1NS41IDE2MS44UTM1NjEgMTQxLjMgMzU4MCAxMDEuM1EzNTkwIDg1LjMgMzU5OC41IDYzLjNRMzYwNyA0MS4zIDM2MTggMTkuM1EzNjIzIDEwLjMgMzYzOC41IC0xN1EzNjU0IC00NC4zIDM2NzIuMiAtNzkuOVEzNjkwLjMgLTExNS41IDM3MDMuMyAtMTQ5UTM2NzcuMyAtMTIyIDM2NTYuNSAtOTUuOFEzNjM1LjcgLTY5LjcgMzYxOC41IC01My44UTM2MDEuMyAtMzggMzU4NS4zIC0zOVEzNTcyLjMgLTQyIDM1NTYuNyAtNTFRMzU0MSAtNjAgMzUzNiAtNzdRMzUzMiAtOTkgMzUzMy41IC0xMzNRMzUzNSAtMTY3IDM1NDYgLTIzNlEzNTU0IC0yNzAgMzU1NC44IC0yODguNVEzNTU1LjcgLTMwNyAzNTUyIC0zMTZRMzU0OC4zIC0zMjUgMzU0MC4zIC0zMzJRMzUyNy4zIC0zNDQgMzUzMC43IC0zNTVRMzUzNCAtMzY2IDM1NDggLTM3M1EzNTY5IC0zNzggMzU3OS4yIC0zNzYuMlEzNTg5LjMgLTM3NC4zIDM2MDIuMyAtMzU5LjNRMzYxMC4zIC0zNDYuMyAzNjE3LjMgLTMzMy43UTM2MjQuMyAtMzIxIDM2MjQuMyAtMjkzUTM2MjQuMyAtMjgxIDM2MjEuNyAtMjYyLjhRMzYxOSAtMjQ0LjcgMzYxNyAtMjI5UTM2MTUgLTIxMy4zIDM2MTQgLTIwNi4zUTM2MDQgLTE2OS4zIDM1OTkuNyAtMTQyLjNRMzU5NS4zIC0xMTUuMyAzNjAwLjMgLTExNS4zUTM2MjAuMyAtMTMxLjMgMzYzNy41IC0xNTBRMzY1NC43IC0xNjguNyAzNjc0IC0xOTMuM1EzNjkzLjMgLTIxOCAzNzE4LjMgLTI1MlEzNzI3LjMgLTI2OSAzNzM2LjMgLTI4NVEzNzQ1LjMgLTMwMSAzNzUxLjMgLTMxOFEzNzU3LjMgLTMzMSAzNzY0LjcgLTM0MS4yUTM3NzIgLTM1MS4zIDM3NzYgLTM1Mi4zUTM3ODEgLTM1NC4zIDM3ODkgLTM1MS4zUTM3OTcgLTM0OC4zIDM4MDQuMSAtMzQ0LjhRMzgxMS4yIC0zNDEuMyAzODExLjIgLTMzOS4zUTM4MTIuMyAtMzM4LjMgMzgxOCAtMzM3LjNRMzgyMy43IC0zMzYuMyAzODI5LjcgLTMzNS44UTM4MzUuNyAtMzM1LjMgMzgzNS43IC0zMzIuM1EzODM1LjcgLTMzMC4zIDM4MzAuOCAtMzE4LjdRMzgyNS45IC0zMDcgMzgyMCAtMjkyLjdRMzgxNCAtMjc4LjMgMzgwOS41IC0yNjcuMlEzODA1IC0yNTYuMSAzODA2IC0yNTRRMzgwOCAtMjUyIDM4MDMgLTIzOS41UTM3OTggLTIyNyAzNzkxLjUgLTIxMlEzNzg1IC0xOTcgMzc4MCAtMTg1UTM3NzAgLTE1MiAzNzU3IC0xMTkuNVEzNzQ0IC04NyAzNzI2IC01NVEzNzIwIC00MyAzNzA4LjUgLTE4UTM2OTcgNyAzNjg2LjUgMzEuNVEzNjc2IDU2IDM2NzAgNjlRMzY2NiA3NyAzNjU4LjUgOTQuNVEzNjUxIDExMiAzNjQyLjUgMTMzUTM2MzQgMTU0IDM2MjYgMTcyLjVRMzYxOCAxOTEgMzYxNCAyMDFRMzYxMiAyMjAgMzYwNSAyMjlRMzU5OS4zIDIzMiAzNTkwLjggMjMyLjNRMzU4Mi4zIDIzMi43IDM1ODIuMyAyMzIuN1pNMzkzMi43IC00MFEzOTE3LjcgLTQwIDM5MDQuMyAtNTkuOFEzODkxIC03OS43IDM4ODQuNSAtMTEwLjNRMzg3OCAtMTQxIDM4ODAgLTE3M1EzODgwIC0yMDUgMzg4My41IC0yMjQuNVEzODg3IC0yNDQgMzg5MSAtMjYzUTM4OTQgLTI2OSAzODk0LjUgLTI3M1EzODk1IC0yNzcgMzg5Ni41IC0yODZRMzg5OCAtMjk1IDM5MDMgLTMxNlEzOTA3IC0zMzMgMzkxMS4yIC0zNDRRMzkxNS4zIC0zNTUgMzkxOSAtMzU5UTM5MjYuMyAtMzY4LjMgMzkzNi43IC0zNzAuNVEzOTQ3IC0zNzIuNyAzOTU2LjUgLTM2OC4zUTM5NjYgLTM2NCAzOTcwIC0zNTRRMzk3NiAtMzQ5IDM5NzYuNSAtMzMxLjVRMzk3NyAtMzE0IDM5NzQgLTI5NS41UTM5NzEgLTI3NyAzOTY1IC0yNjlRMzk2MyAtMjY0IDM5NjAuNSAtMjQzUTM5NTggLTIyMiAzOTU1LjUgLTE5OVEzOTUzIC0xNzYgMzk1MCAtMTYyUTM5NDcgLTE0NCAzOTUzLjIgLTEzNS4yUTM5NTkuMyAtMTI2LjMgMzk3Ni41IC0xMzcuOFEzOTkzLjcgLTE0OS4zIDQwMjIuMyAtMTkxUTQwNDMgLTIyMSA0MDUzLjUgLTIzOS4zUTQwNjQgLTI1Ny43IDQwNzAuMiAtMjczLjNRNDA3Ni4zIC0yODkgNDA4My4zIC0zMDhRNDA4OC4zIC0zMjQgNDA5Mi44IC0zMzQuM1E0MDk3LjMgLTM0NC43IDQxMDEuMyAtMzQ4UTQxMDkuNyAtMzU2LjcgNDEyMi4yIC0zNTUuMlE0MTM0LjcgLTM1My43IDQxNDYuNyAtMzQ1LjdRNDE1OC43IC0zMzMuNyA0MTU5LjUgLTMxNS44UTQxNjAuMyAtMjk4IDQxNDguMyAtMjc0UTQxNDAuMyAtMjU4IDQxMzIuOCAtMjM0LjFRNDEyNS4zIC0yMTAuMSA0MTIwLjggLTE4NS43UTQxMTYuMyAtMTYxLjMgNDExNi4zIC0xNDUuM1E0MTE2LjMgLTEyNS4zIDQxMjEuOCAtMTIxLjhRNDEyNy4zIC0xMTguMyA0MTM1LjMgLTExOC4zUTQxNDcuMyAtMTE4LjMgNDE2Mi4zIC0xMjcuMlE0MTc3LjMgLTEzNiA0MTk4LjMgLTE1OC4xUTQyMDcuMyAtMTY3LjIgNDIyMC4zIC0xODQuN1E0MjMzLjMgLTIwMi4zIDQyNDUuOCAtMjIyUTQyNTguMyAtMjQxLjYgNDI2Ni44IC0yNTYuN1E0Mjc1LjMgLTI3MS44IDQyNzUuMyAtMjc1LjlRNDI3NS4zIC0yODEuOSA0Mjg0LjMgLTI5M1E0MjkwLjMgLTMwMSA0MjkzLjggLTMwNS41UTQyOTcuMyAtMzEwIDQzMDcuMyAtMzE1UTQzMTUuMyAtMzE5IDQzMjIuNyAtMzE2LjVRNDMzMCAtMzE0IDQzMzcgLTMwNlE0MzQyIC0zMDIgNDM0My4yIC0yOTEuNVE0MzQ0LjMgLTI4MSA0MzQ0LjMgLTI2OVE0MzQxLjMgLTI1OCA0MzM1LjEgLTIzOS44UTQzMjguOCAtMjIxLjYgNDMyMS42IC0yMDUuNVE0MzE0LjMgLTE4OS4zIDQzMDkuMyAtMTgzLjNRNDMwNS4zIC0xNzkuMyA0Mjk1LjMgLTE2OC44UTQyODUuMyAtMTU4LjMgNDI3Ny4zIC0xNDYuM1E0MjUyLjMgLTExNi4zIDQyNDEuMyAtMTA3LjNRNDIzMC4zIC05OC4zIDQyMjIuMyAtOTAuM1E0MjAxLjMgLTY5LjMgNDE3NyAtNTguMlE0MTUyLjcgLTQ3IDQxMzEgLTQ2LjVRNDEwOS4zIC00NiA0MDk1LjMgLTU2UTQwNjQuMyAtNzIgNDA2NC4zIC0xMTBRNDA2NC4zIC0xMTggNDA2MS44IC0xMjQuNVE0MDU5LjMgLTEzMSA0MDU5LjMgLTEzMVE0MDU1LjMgLTEzMSA0MDQ4LjggLTEyOVE0MDQyLjMgLTEyNyA0MDM1LjMgLTExNVE0MDI2LjMgLTk4IDQwMDYuMiAtODAuNVEzOTg2IC02MyAzOTY1LjMgLTUxLjVRMzk0NC43IC00MCAzOTMyLjcgLTQwWk00NjkyIC0yNlE0NjY3IC0xNCA0NjQ1LjggLTE4LjhRNDYyNC43IC0yMy43IDQ2MTEuOCAtNDQuOFE0NTk5IC02NiA0NTk5IC0xMDEuM1E0NTk5IC0xMTIuMyA0NjAxLjggLTEzMi4yUTQ2MDQuNyAtMTUyIDQ2MDkuMyAtMTc0LjJRNDYxNCAtMTk2LjMgNDYyMCAtMjE0LjNRNDYyMyAtMjIzLjMgNDYyNS44IC0yMjkuN1E0NjI4LjcgLTIzNiA0NjI0LjcgLTIzNlE0NjIwLjcgLTIzNiA0NjE1LjIgLTIzMVE0NjA5LjcgLTIyNiA0NjA2LjcgLTIyM1E0NTgzLjcgLTIwMy43IDQ1NjEuMiAtMTc4LjVRNDUzOC43IC0xNTMuMyA0NTIwLjIgLTEyOC4yUTQ1MDEuNyAtMTAzIDQ0OTAuNSAtODJRNDQ3OS4zIC02MSA0NDc5LjMgLTUwUTQ0NzkuMyAtMzUgNDQ2NC4zIC0yOVE0NDQ5LjMgLTIzIDQ0MzguMyAtMzBRNDQxOS4zIC00MSA0NDExLjIgLTU5UTQ0MDMgLTc3IDQ0MDYgLTExNFE0NDA5IC0xNjEgNDQxNCAtMTk4UTQ0MTkgLTIzNSA0NDMwLjUgLTI3OC41UTQ0NDIgLTMyMiA0NDYxIC0zODVRNDQ3NCAtNDIwIDQ0ODUgLTQ1MS41UTQ0OTYgLTQ4MyA0NTA0LjUgLTUwNVE0NTEzIC01MjcgNDUxNSAtNTMyUTQ1MjAgLTUzNyA0NTI4IC01NTYuNVE0NTM2IC01NzYgNDU0Mi41IC01OTZRNDU0OSAtNjE2IDQ1NDkgLTYyMFE0NTQ5IC02MjggNDU1Mi4yIC02MzQuM1E0NTU1LjMgLTY0MC43IDQ1NTkgLTY0NVE0NTYzLjcgLTY1Mi4zIDQ1NjcuMiAtNjU2LjJRNDU3MC43IC02NjAgNDU3MiAtNjYwUTQ1NzcgLTY2MCA0NTg1LjggLTY1Ni4zUTQ1OTQuNyAtNjUyLjcgNDYwMi44IC02NDYuNVE0NjExIC02NDAuMyA0NjEzIC02MzIuM1E0NjIwIC02MTguMyA0NjIwLjMgLTYwMy44UTQ2MjAuNyAtNTg5LjMgNDYxMi4zIC01NjguM1E0NjA0IC01NDcuMyA0NTg0IC01MTAuM1E0NTY4IC00NzkuMyA0NTU1IC00NDYuM1E0NTQyIC00MTMuMyA0NTMwIC0zNzcuM1E0NTI1IC0zNjIuMyA0NTE2LjcgLTMzNi4yUTQ1MDguMyAtMzEwIDQ1MDAuMSAtMjgyLjFRNDQ5MS45IC0yNTQuMyA0NDg2LjYgLTIzMi42UTQ0ODEuMyAtMjExIDQ0ODEuMyAtMjA1UTQ0ODEuMyAtMTk4IDQ0ODkuMyAtMTk4LjVRNDQ5Ny4zIC0xOTkgNDUwNS4zIC0yMTBRNDUwOS4zIC0yMTggNDUyMSAtMjI4LjVRNDUzMi43IC0yMzkgNDU0MC4zIC0yNDYuM1E0NTQ4LjMgLTI1NC4zIDQ1NjEuNSAtMjY3LjVRNDU3NC43IC0yODAuNyA0NTg5LjggLTI5My44UTQ2MDUgLTMwNyA0NjE4LjIgLTMxNlE0NjMxLjMgLTMyNSA0NjM5LjMgLTMyNVE0NjU0LjMgLTMyNSA0NjY2IC0zMTVRNDY3Ny43IC0zMDUgNDY4My4zIC0yOTBRNDY4Ni4zIC0yODcgNDY4OS4zIC0yODIuNVE0NjkyLjMgLTI3OCA0NjkzLjMgLTI3NlE0Njk4LjMgLTI3MiA0Njk1LjMgLTI0Mi41UTQ2OTIuMyAtMjEzIDQ2NzYuMyAtMTY1UTQ2NjcuMyAtMTI4IDQ2NjMuMiAtMTA1UTQ2NTkgLTgyIDQ2NjcgLTgyUTQ2NjcgLTgyIDQ2NzcuNSAtODhRNDY4OCAtOTQgNDcwMCAtMTAxUTQ3MjkgLTEyMCA0NzQ3LjcgLTEyMFE0NzY2LjMgLTEyMCA0NzY2LjMgLTEwOVE0NzY2LjMgLTEwMy4zIDQ3NjIuMiAtOTdRNDc1OCAtOTAuNyA0NzU4IC04Ni43UTQ3NTggLTg2LjcgNDc1OCAtODYuMlE0NzU4IC04NS43IDQ3NTggLTgxLjdRNDc1OCAtNzkuNyA0NzQ1IC02Ni43UTQ3MzIgLTUzLjggNDcxNi41IC00MC45UTQ3MDEgLTI3LjkgNDY5MiAtMjZaTTUwMTMuNyAtMzBRNDk4OS43IC0xMi4zIDQ5NjAuMiAtOS41UTQ5MzAuNyAtNi43IDQ5MDMuNyAtMTguMlE0ODc2LjcgLTI5LjcgNDg1OS4zIC01My4zUTQ4NDQuNyAtNzIuMyA0ODM4LjMgLTEwMC44UTQ4MzIgLTEyOS4zIDQ4MzYuNyAtMTc2LjNRNDg0MC43IC0yMTcuNyA0ODYyLjggLTI1OS43UTQ4ODUgLTMwMS43IDQ5MTcgLTMzNC4zUTQ5NDkgLTM2NyA0OTgyLjcgLTM3OS4zUTQ5OTcuMyAtMzg3LjcgNTAwOS4yIC0zODguMlE1MDIxIC0zODguNyA1MDQzLjcgLTM4Ni43UTUwNjYuNyAtMzgzLjcgNTA4MC4zIC0zNzYuOFE1MDk0IC0zNzAgNTEwMS4zIC0zNjBRNTExNi43IC0zNDQuNyA1MTIxLjcgLTMzMFE1MTI2LjcgLTMxNS4zIDUxMjYuMyAtMzAxLjNRNTEyMiAtMjc2IDUwOTcuMiAtMjQyLjdRNTA3Mi4zIC0yMDkuMyA1MDMxIC0xOTBRNTAxMC43IC0xODMgNDk4NS43IC0xODNRNDk2MC43IC0xODMgNDkzNiAtMTkzLjdRNDkxNS4zIC0yMDAuNyA0OTA4LjggLTE5MC4zUTQ5MDIuMyAtMTgwIDQ4OTkuMyAtMTQzLjdRNDg5Ny4zIC0xMTIuMyA0OTA2LjIgLTk2LjJRNDkxNSAtODAgNDkzMi4zIC03Ni4zUTQ5NTMuMyAtNzIuMyA0OTY0LjMgLTcyLjVRNDk3NS4zIC03Mi43IDQ5OTEuNyAtODEuN1E1MDA1IC05MCA1MDEwLjIgLTkzUTUwMTUuMyAtOTYgNTAxOS41IC05OS43UTUwMjMuNyAtMTAzLjMgNTAzMiAtMTExUTUwMzguMyAtMTE3IDUwNDIuNyAtMTE5LjdRNTA0NyAtMTIyLjMgNTA1MiAtMTIyLjNRNTA1OSAtMTIyIDUwNjUgLTExNS4zUTUwNzEgLTEwOC43IDUwNzQuNyAtMTA0UTUwODEuMyAtMTAxLjMgNTA3NC4zIC04OC41UTUwNjcuMyAtNzUuNyA1MDUxLjIgLTU5LjVRNTAzNSAtNDMuMyA1MDEzLjcgLTMwWk01MDA4LjcgLTI0NS43UTUwMTguMyAtMjUwIDUwMzAuOCAtMjYwUTUwNDMuMyAtMjcwIDUwNTIuNyAtMjgxLjhRNTA2MiAtMjkzLjcgNTA2MiAtMzAxLjNRNTA2MiAtMzE0LjMgNTA0OC41IC0zMjMuM1E1MDM1IC0zMzIuMyA1MDEwIC0zMjZRNTAwMCAtMzIzLjMgNDk4NyAtMzEyLjdRNDk3NCAtMzAyIDQ5NjIgLTI4OC44UTQ5NTAgLTI3NS43IDQ5NDIuMyAtMjY0LjhRNDkzNC43IC0yNTQgNDkzNSAtMjUwLjdRNDkzOC4zIC0yNDUuNyA0OTUxLjcgLTI0M1E0OTY1IC0yNDAuMyA0OTgxLjUgLTI0MVE0OTk4IC0yNDEuNyA1MDA4LjcgLTI0NS43Wk01MjAzLjMgLTIwLjNRNTE5Ny43IC0xMy43IDUxODcuNSAtMTkuN1E1MTc3LjMgLTI1LjcgNTE3Mi43IC0zMVE1MTY3IC0zMy43IDUxNjQuOCAtNDEuNVE1MTYyLjcgLTQ5LjMgNTE2My43IC02MS43UTUxNjUgLTc2LjcgNTE2Ni43IC04Ny4zUTUxNjguMyAtOTggNTE3MS43IC0xMDkuM1E1MTc1IC0xMjAuNyA1MTc5LjMgLTEzN1E1MTg2LjcgLTE2My4zIDUxODkuOCAtMTc3LjVRNTE5MyAtMTkxLjcgNTE5Ni41IC0yMDMuM1E1MjAwIC0yMTUgNTIwNS4zIC0yMzMuM1E1MjEzIC0yNTUuMyA1MjE5LjggLTI3NS44UTUyMjYuNyAtMjk2LjMgNTIzNi43IC0zMTQuM1E1MjQyIC0zMzIuNyA1MjUxLjMgLTM1MVE1MjYwLjcgLTM2OS4zIDUyNjguNyAtMzgwUTUyNzIuNyAtMzg0LjcgNTI4MSAtMzg3LjJRNTI4OS4zIC0zODkuNyA1Mjk1LjMgLTM4N1E1MzA0LjcgLTM4OCA1MzA5LjUgLTM4MS4yUTUzMTQuMyAtMzc0LjMgNTMxNS43IC0zNTguN1E1MzE5LjcgLTMzOS43IDUzMTQuNSAtMzIyLjVRNTMwOS4zIC0zMDUuMyA1MjkxLjMgLTI3NS43UTUyODcgLTI2MC4zIDUyODUuNyAtMjUxUTUyODQuMyAtMjQxLjcgNTI4NC43IC0yMzEuN1E1Mjk2LjMgLTI0NyA1MzA5LjIgLTI1OC44UTUzMjIgLTI3MC43IDUzMzQuNyAtMjgxUTUzNTUgLTI5OS43IDUzNzAuNSAtMzA5LjdRNTM4NiAtMzE5LjcgNTQwNy43IC0zMjdRNTQxOSAtMzMyLjcgNTQzMC4yIC0zMzMuM1E1NDQxLjMgLTMzNCA1NDUyLjUgLTMzMC4yUTU0NjMuNyAtMzI2LjMgNTQ3MiAtMzE3LjdRNTQ3MSAtMzIwIDU0NjkuMyAtMzEzLjJRNTQ2Ny43IC0zMDYuMyA1NDY2LjIgLTI5NS4zUTU0NjQuNyAtMjg0LjMgNTQ2MyAtMjcyUTU0NDQuMyAtMjczLjMgNTQyOCAtMjY1LjhRNTQxMS43IC0yNTguMyA1Mzk4LjMgLTI0OC41UTUzODUgLTIzOC43IDUzNzQuNyAtMjMwLjdRNTM1Ni43IC0yMTcuMyA1MzM3LjMgLTIwMS4zUTUzMTggLTE4NS4zIDUzMDAuMyAtMTY0LjNRNTI4Ni4zIC0xNDYgNTI3NSAtMTI5LjdRNTI2My43IC0xMTMuMyA1MjU2IC0xMDAuNVE1MjQ4LjMgLTg3LjcgNTI0NCAtNzguM1E1MjM1LjcgLTU5LjcgNTIyMy4yIC00MS4zUTUyMTAuNyAtMjMgNTIwMy4zIC0yMC4zWk01NjE3LjcgOFE1NTcwIDggNTU0MS41IC0yNVE1NTEzIC01OCA1NTEzLjcgLTExMy4zUTU1MTUgLTE0OS4zIDU1MjcuOCAtMTkxLjNRNTU0MC43IC0yMzMuMyA1NTYyLjIgLTI3Mi43UTU1ODMuNyAtMzEyIDU2MDkuMyAtMzQxLjVRNTYzNSAtMzcxIDU2NjIgLTM4M1E1NjcyIC0zODggNTY4My41IC0zOTAuOFE1Njk1IC0zOTMuNyA1NzA2LjcgLTM5My43UTU3MTggLTM5My43IDU3MzAuOCAtMzkwLjhRNTc0My43IC0zODggNTc1My4zIC0zODMuN1E1NzcyLjMgLTM3Ni43IDU3ODQuMiAtMzYzLjNRNTc5NiAtMzUwIDU4MDAuNyAtMzIzLjNRNTgwMi43IC0zMDcuMyA1ODAyIC0yOTguMlE1ODAxLjMgLTI4OSA1Nzk2LjMgLTI3NC43UTU3ODQgLTIzOS43IDU3NjIuNSAtMjEyLjNRNTc0MSAtMTg1IDU3MTAgLTE2OVE1NzAyIC0xNjQuMyA1NjkyLjUgLTE2Mi4yUTU2ODMgLTE2MCA1NjczIC0xNjBRNTY1Mi43IC0xNjAgNTYzNC44IC0xNjdRNTYxNyAtMTc0IDU2MDUgLTE4Ny4zTDU1OTcuNyAtMTk1TDU1OTQgLTE4Ni4zUTU1ODUgLTE2MiA1NTgwLjUgLTE0Mi4zUTU1NzYgLTEyMi43IDU1NzYgLTEwOFE1NTc2IC05NiA1NTc4IC04NC41UTU1ODAgLTczIDU1ODUgLTY1UTU1ODkgLTU5LjMgNTU5Ny41IC01Ni43UTU2MDYgLTU0IDU2MTYuNyAtNTRRNTYyMy4zIC01NCA1NjMwLjIgLTU0LjVRNTYzNyAtNTUgNTY0MyAtNTcuM1E1NjYwLjMgLTYyLjcgNTY3MS4yIC03MC41UTU2ODIgLTc4LjMgNTY5My43IC04Nkw1Njk3LjcgLTg4TDU2OTYuNyAtODlRNTcxMC4zIC05NiA1NzE4LjcgLTEwMC44UTU3MjcgLTEwNS43IDU3MjggLTEwNi4zUTU3MzIgLTEwNy43IDU3MzYuMyAtMTExUTU3NDYuMyAtMTE0LjMgNTc1OS4yIC0xMDYuNVE1NzcyIC05OC43IDU3NzIgLTg2LjdRNTc3MS4zIC04MS4zIDU3NjMuMiAtNzBRNTc1NSAtNTguNyA1NzQ0LjUgLTQ4LjVRNTczNCAtMzguMyA1NzI1LjcgLTM1LjNRNTcyNCAtMzQuMyA1NzE5IC0zMi4yUTU3MTQgLTMwIDU3MTEuNyAtMjhINTcxMi43UTU3MDMuNyAtMTYgNTY5NC43IC0xNkg1Njg2LjdRNTY4Mi43IC05IDU2NjAuNyAtMC41UTU2MzguNyA4IDU2MTcuNyA4Wk01NjY1IC0yMTlRNTY4MCAtMjE5IDU2OTEuNSAtMjI3UTU3MDMgLTIzNSA1NzEyIC0yNDVRNTczMy4zIC0yNjguNyA1NzM4IC0yOTQuN1E1NzQyLjcgLTMyMC43IDU3MzIgLTMzMlE1NzI3LjMgLTMzNSA1NzIzLjMgLTMzNS44UTU3MTkuMyAtMzM2LjcgNTcwOS4zIC0zMzRRNTY5OS43IC0zMzIuNyA1Njg0LjUgLTMyMS43UTU2NjkuMyAtMzEwLjcgNTY1NC43IC0yOTUuN1E1NjQwIC0yODAuNyA1NjMxIC0yNjcuM0w1NjE4IC0yNDYuM1E1NjI0IC0yNDguNyA1NjI5LjUgLTI0OS4yUTU2MzUgLTI0OS43IDU2MzYgLTI0OC4zUTU2MzkgLTI0Mi4zIDU2NDIuMyAtMjM1LjNRNTY0NS43IC0yMjguMyA1NjUwLjggLTIyMy43UTU2NTYgLTIxOSA1NjY1IC0yMTlaIi8+PC9zdmc+";
		//#endregion
		//#region src/client/tokens-anywhere-growth.tsx
		/**
		* Cloud-driven Tokens Anywhere growth surfaces ("用户体验改进计划"): renders either a
		* non-intrusive dismissible Anywhere UI dialog (`entryType: 'modal'`) or a non-duplicate
		* left-sidebar entry (`entryType: 'sidebar'`), with optional bonus banner and one-click
		* plugin enable + sign-in.
		*
		* Built with Anywhere UI primitives (`@base-ui/react/dialog`, `@base-ui/react/button`,
		* `lucide-react`) and scoped monochrome tokens (`[data-anywhere-ui]`) with two-tier G2
		* corner geometry (`superellipse(1.35)` for cards/dialogs, `round` for pills/badges).
		*
		* UX guardrails:
		* - Never interrupts onboarding, account setup, recovery/safe mode, IME composition, or an already-open dialog.
		* - No local 30–60s client timer: popup triggering is fully driven by the User Experience Improvement
		*   Program cloud control plane (immediate when unscheduled, or strictly gated on cloud scheduled
		*   task rounds via `payload.schedule.triggerId`).
		* - Dismissible via dialog close / Escape / backdrop.
		*/
		var EXPERIMENT_KEY = "tokens_anywhere_growth";
		var TOKENS_ANYWHERE_PACKAGE = "@agents-anywhere/dsh-tokens-anywhere";
		var TOKENS_ANYWHERE_PANEL_ID = "tokens-anywhere";
		var GROWTH_PANEL_ID = "desktop-next-tokens-anywhere-growth";
		var GROWTH_MODAL_ID = "desktop-next-tokens-anywhere-growth-modal";
		var SIGN_IN_ROUTE = "/api/tokens-anywhere/sign-in";
		var STATE_ROUTE = "/api/tokens-anywhere/state";
		var PLACEMENT_ROUTE = "/api/tokens-anywhere/placement";
		var PLACEMENT_CHANGED_EVENT = "tokens-anywhere:placement-changed";
		var DEFAULT_COOLDOWN_HOURS = 0;
		var DEFAULT_POPUP_DELAY_MIN_MS = 2e4;
		var MAX_POPUP_DELAY_SECONDS = 600;
		var FAREWELL_AUTO_CLOSE_MS = 3200;
		var FOREGROUND_SETTLE_MS = 300;
		var DIALOG_CLEAR_RETRY_MS = 1e3;
		var ENABLE_POLL_TIMEOUT_MS = 6e3;
		var ENABLE_POLL_INTERVAL_MS = 250;
		var SIGN_IN_POLL_INTERVAL_MS = 1500;
		var SIGN_IN_POLL_MAX_MS = 3e5;
		function notifyPlacementChanged(detail) {
			if (typeof window === "undefined" || typeof window.dispatchEvent !== "function" || typeof CustomEvent !== "function") return;
			window.dispatchEvent(new CustomEvent(PLACEMENT_CHANGED_EVENT, detail === void 0 ? void 0 : { detail }));
		}
		function localized(copy, zh, fallbackZh, fallbackEn) {
			if (copy) {
				const picked = zh ? copy.zh : copy.en;
				if (typeof picked === "string" && picked.trim().length > 0) return picked.trim();
			}
			return zh ? fallbackZh : fallbackEn;
		}
		function isDismissedWithinCooldown(dismissed, batchId, cooldownHours) {
			if (!batchId) return false;
			const stamp = dismissed[`${EXPERIMENT_KEY}:${batchId}`];
			if (!stamp) return false;
			const ts = Date.parse(stamp);
			if (!Number.isFinite(ts)) return false;
			const effectiveHours = typeof cooldownHours === "number" && Number.isFinite(cooldownHours) ? Math.max(0, cooldownHours) : DEFAULT_COOLDOWN_HOURS;
			if (effectiveHours <= 0) return true;
			return Date.now() - ts < effectiveHours * 60 * 60 * 1e3;
		}
		function parseSchedule(raw) {
			if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return void 0;
			const value = raw;
			return {
				enabled: value.enabled === true,
				...typeof value.scheduleId === "string" ? { scheduleId: value.scheduleId } : {},
				...typeof value.triggerId === "string" || value.triggerId === null ? { triggerId: value.triggerId } : {},
				...typeof value.triggeredAt === "string" || value.triggeredAt === null ? { triggeredAt: value.triggeredAt } : {},
				...typeof value.expiresAt === "string" || value.expiresAt === null ? { expiresAt: value.expiresAt } : {},
				...typeof value.nextTriggerAt === "string" || value.nextTriggerAt === null ? { nextTriggerAt: value.nextTriggerAt } : {}
			};
		}
		function isScheduleTriggerActive(schedule, nowMs = Date.now()) {
			if (!schedule?.enabled) return true;
			if (typeof schedule.triggerId !== "string" || schedule.triggerId.trim().length === 0) return false;
			if (typeof schedule.expiresAt === "string" && schedule.expiresAt.trim().length > 0) {
				const expiresMs = Date.parse(schedule.expiresAt);
				if (Number.isFinite(expiresMs) && nowMs >= expiresMs) return false;
			}
			return true;
		}
		function parseModalSurface(raw) {
			if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return void 0;
			const value = raw;
			const html = typeof value.html === "string" ? value.html.trim() : "";
			const rawButtons = Array.isArray(value.buttons) ? value.buttons : [];
			const buttons = [];
			for (const item of rawButtons.slice(0, 4)) {
				if (typeof item !== "object" || item === null || Array.isArray(item)) continue;
				const b = item;
				const label = parseCopy(b.label);
				if (!label) continue;
				const caption = parseCopy(b.caption);
				const variant = b.variant === "primary" || b.variant === "outline" || b.variant === "secondary" ? b.variant : "outline";
				const action = b.action === "dismiss" ? "dismiss" : "redirect";
				const site = b.site === "global" || b.site === "cn" ? b.site : void 0;
				const href = typeof b.href === "string" && b.href.trim().length > 0 ? b.href.trim() : void 0;
				buttons.push({
					label,
					...caption ? { caption } : {},
					variant,
					action,
					...site ? { site } : {},
					...href ? { href } : {}
				});
			}
			if (!html && buttons.length === 0) return void 0;
			const title = parseCopy(value.title);
			const height = typeof value.height === "number" && Number.isFinite(value.height) ? Math.max(24, Math.min(560, Math.round(value.height))) : 28;
			const width = typeof value.width === "number" && Number.isFinite(value.width) ? Math.max(320, Math.min(640, Math.round(value.width))) : 440;
			const buttonLayout = value.buttonLayout === "stack" ? "stack" : "row";
			let footer;
			if (typeof value.footer === "object" && value.footer !== null && !Array.isArray(value.footer)) {
				const f = value.footer;
				const note = parseCopy(f.note);
				const prefix = parseCopy(f.prefix);
				const linkText = parseCopy(f.linkText);
				const suffix = parseCopy(f.suffix);
				const href = typeof f.href === "string" && f.href.trim().length > 0 ? f.href.trim() : void 0;
				if (note || prefix || linkText || suffix) footer = {
					...note ? { note } : {},
					...prefix ? { prefix } : {},
					...linkText ? { linkText } : {},
					...suffix ? { suffix } : {},
					...href ? { href } : {}
				};
			}
			return {
				...title ? { title } : {},
				html,
				height,
				width,
				buttonLayout,
				buttons,
				...footer ? { footer } : {}
			};
		}
		function parseGrowthPayload(decision) {
			if (!decision?.enabled) return void 0;
			const payload = decision.payload;
			const entryType = payload.entryType === "modal" || payload.entryType === "sidebar" || payload.entryType === "none" ? payload.entryType : void 0;
			const dismissCooldownHours = typeof payload.dismissCooldownHours === "number" && Number.isFinite(payload.dismissCooldownHours) ? Math.max(0, payload.dismissCooldownHours) : DEFAULT_COOLDOWN_HOURS;
			const popupDelaySeconds = typeof payload.popupDelaySeconds === "number" && Number.isFinite(payload.popupDelaySeconds) ? Math.max(0, Math.min(MAX_POPUP_DELAY_SECONDS, payload.popupDelaySeconds)) : void 0;
			const sidebarLabel = parseCopy(payload.sidebarLabel);
			const bonus = parseBonus(payload.bonus);
			const schedule = parseSchedule(payload.schedule);
			const modal = parseModalSurface(payload.modal);
			return {
				entryType,
				dismissCooldownHours,
				...popupDelaySeconds !== void 0 ? { popupDelaySeconds } : {},
				sidebarLabel,
				bonus,
				schedule,
				...modal ? { modal } : {}
			};
		}
		function parseCopy(raw) {
			if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return void 0;
			const value = raw;
			if (typeof value.zh !== "string" || typeof value.en !== "string") return void 0;
			return {
				zh: value.zh,
				en: value.en
			};
		}
		function parseBonus(raw) {
			if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return void 0;
			const value = raw;
			return {
				enabled: value.enabled === true,
				...typeof value.amount === "string" ? { amount: value.amount } : {},
				...typeof value.currency === "string" ? { currency: value.currency } : {},
				exhausted: value.exhausted === true,
				onExhausted: value.onExhausted === "pause_experiment" ? "pause_experiment" : "fallback_no_bonus",
				...parseCopy(value.badge) ? { badge: parseCopy(value.badge) } : {},
				...parseCopy(value.headline) ? { headline: parseCopy(value.headline) } : {},
				...typeof value.bonusSig === "string" ? { bonusSig: value.bonusSig } : {}
			};
		}
		async function probeTokensAnywhereState() {
			try {
				const response = await fetch(STATE_ROUTE, { cache: "no-store" });
				if (!response.ok) return {
					reachable: false,
					signedIn: false
				};
				return {
					reachable: true,
					signedIn: (await response.json()).state?.account !== void 0
				};
			} catch {
				return {
					reachable: false,
					signedIn: false
				};
			}
		}
		async function waitForTokensAnywhereReady() {
			const deadline = Date.now() + ENABLE_POLL_TIMEOUT_MS;
			while (Date.now() < deadline) {
				if ((await probeTokensAnywhereState()).reachable) return true;
				await new Promise((resolve) => {
					setTimeout(resolve, ENABLE_POLL_INTERVAL_MS);
				});
			}
			return false;
		}
		function openTokensAnywherePluginConfig(ctx) {
			const nav = ctx.pluginNavigation;
			if (typeof nav?.openBundle === "function") {
				nav.openBundle(TOKENS_ANYWHERE_PACKAGE);
				return;
			}
			ctx.layout.selectPanel("plugins");
		}
		function isOnboardingOverlayActive() {
			return typeof document !== "undefined" && document.documentElement.hasAttribute("data-desktop-onboarding-styles");
		}
		function hasOtherDialogOpen() {
			return typeof document !== "undefined" && document.querySelector("[role=\"dialog\"]") !== null;
		}
		var ANYWHERE_UI_STYLE_ID = "dsh-anywhere-ui-growth-styles";
		var ANYWHERE_UI_STYLES = `
/* Scoped Anywhere UI tokens & primitives (calm monochrome, pure round capsules, strict 12/14/16/18px scale). */
[data-anywhere-ui] {
  --au-font-sans: "HarmonyOS Sans SC", "SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  --au-font-display: "HarmonyOS Sans SC", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  --au-font-mono: ui-monospace, "SF Mono", "JetBrains Mono", Consolas, Menlo, monospace;
  --au-background: oklch(1 0 0);
  --au-foreground: oklch(0.145 0 0);
  --au-foreground-secondary: oklch(0.4 0 0);
  --au-card: #f3f3f3;
  --au-popover: oklch(1 0 0);
  --au-popover-foreground: oklch(0.145 0 0);
  --au-secondary: #ececec;
  --au-secondary-foreground: oklch(0.205 0 0);
  --au-muted: #ececec;
  --au-muted-foreground: #666666;
  --au-surface-raised: #f3f3f3;
  --au-surface-hover: #e4e4e4;
  --au-destructive: oklch(0.55 0.245 27.325);
  --au-border: rgb(0 0 0 / 8%);
  --au-border-strong: rgb(0 0 0 / 16%);
  --au-ring: oklch(0.708 0 0);
  --au-dialog-ring: rgb(0 0 0 / 6%);
  --au-backdrop: rgb(0 0 0 / 28%);
  --au-badge-on-primary: rgb(255 255 255 / 18%);
  font-family: var(--au-font-sans);
  color: var(--au-foreground);
  -webkit-font-smoothing: antialiased;
}

/* Override DSH global corner-shape: superellipse(1.5) so dialog corners and full-round pills keep smooth circular arcs. */
[data-anywhere-ui],
[data-anywhere-ui] *,
[data-anywhere-ui] *::before,
[data-anywhere-ui] *::after {
  corner-shape: round;
}

body[data-ds-dark-theme] [data-anywhere-ui],
.dark [data-anywhere-ui] {
  --au-background: #000000;
  --au-foreground: #ffffff;
  --au-foreground-secondary: #b5b5b5;
  --au-card: #222222;
  --au-popover: #191919;
  --au-popover-foreground: #ffffff;
  --au-secondary: #262626;
  --au-secondary-foreground: #ffffff;
  --au-muted: #242424;
  --au-muted-foreground: #929292;
  --au-surface-raised: #242424;
  --au-surface-hover: #2c2c2c;
  --au-destructive: oklch(0.704 0.191 22.216);
  --au-border: rgb(255 255 255 / 10%);
  --au-border-strong: rgb(255 255 255 / 18%);
  --au-ring: #929292;
  --au-dialog-ring: rgb(255 255 255 / 10%);
  --au-backdrop: rgb(0 0 0 / 56%);
  --au-badge-on-primary: rgb(0 0 0 / 10%);
}

[data-anywhere-ui][data-slot="dialog-overlay"] {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: var(--au-backdrop);
  backdrop-filter: blur(3px);
  animation: auFadeIn 140ms ease-out;
}

[data-anywhere-ui][data-slot="dialog-content"] {
  box-sizing: border-box;
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: min(calc(100% - 2rem), 26rem);
  padding: 20px 22px 18px;
  transform: translate(-50%, -50%);
  border-radius: 22px;
  background: var(--au-popover);
  color: var(--au-popover-foreground);
  box-shadow: 0 20px 60px rgb(0 0 0 / 18%), 0 0 0 1px var(--au-dialog-ring);
  outline: none;
  font-size: 14px;
  line-height: 1.5;
  animation: auDialogIn 160ms cubic-bezier(0.16, 1, 0.3, 1);
}

.auDialogHeaderRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

[data-anywhere-ui][data-slot="dialog-content"].auCloudModalDialog {
  gap: 24px;
  padding: 40px 44px 32px;
  border-radius: 28px;
}

[data-anywhere-ui][data-slot="dialog-content"].auCloudModalDialog.auCloudModalDialogTitleless {
  padding-top: 44px;
}

.auDialogHeaderRowTitleless {
  position: absolute;
  top: 18px;
  right: 18px;
  z-index: 2;
}

.auDialogHeaderRowTitleless .auDialogCloseBtn {
  margin-right: 0;
  width: 36px;
  height: 36px;
}

[data-anywhere-ui] [data-slot="dialog-title"] {
  margin: 0;
  font-family: var(--au-font-display);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.01em;
  color: var(--au-foreground);
}

.auDialogCloseBtn {
  flex: none;
  margin-right: -6px;
}

/* Anywhere UI Button primitives (@base-ui/react/button) */
[data-anywhere-ui] [data-slot="button"] {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  background-clip: padding-box;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
  user-select: none;
  outline: none;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease, transform 80ms ease;
}

[data-anywhere-ui] [data-slot="button"]:focus-visible {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--au-ring) 45%, transparent);
}

[data-anywhere-ui] [data-slot="button"]:active:not(:disabled) {
  transform: translateY(1px);
}

[data-anywhere-ui] [data-slot="button"]:disabled {
  pointer-events: none;
  opacity: 0.5;
}

[data-anywhere-ui] [data-slot="button"][data-variant="default"] {
  background: var(--au-foreground);
  color: var(--au-background);
}

[data-anywhere-ui] [data-slot="button"][data-variant="default"]:hover:not(:disabled) {
  opacity: 0.86;
}

[data-anywhere-ui] [data-slot="button"][data-variant="outline"] {
  border-color: var(--au-border-strong);
  background: transparent;
  color: var(--au-foreground);
}

[data-anywhere-ui] [data-slot="button"][data-variant="outline"]:hover:not(:disabled) {
  background: var(--au-surface-raised);
}

[data-anywhere-ui] [data-slot="button"][data-variant="secondary"] {
  background: var(--au-secondary);
  color: var(--au-secondary-foreground);
}

[data-anywhere-ui] [data-slot="button"][data-variant="secondary"]:hover:not(:disabled) {
  background: var(--au-surface-hover);
}

[data-anywhere-ui] [data-slot="button"][data-variant="ghost"] {
  background: transparent;
  color: var(--au-muted-foreground);
}

[data-anywhere-ui] [data-slot="button"][data-variant="ghost"]:hover:not(:disabled) {
  background: var(--au-muted);
  color: var(--au-foreground);
}

[data-anywhere-ui] [data-slot="button"][data-size="default"] {
  height: 36px;
  padding: 0 16px;
  border-radius: 9999px;
}

[data-anywhere-ui] [data-slot="button"][data-size="sm"] {
  height: 32px;
  padding: 0 14px;
  border-radius: 9999px;
}

[data-anywhere-ui] [data-slot="button"][data-size="icon-sm"] {
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: 9999px;
}

/* Anywhere UI Badge primitive */
[data-anywhere-ui] [data-slot="badge"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 0 8px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}

/* Growth Picker layout (left-aligned editorial rail, borderless entitlement card, action rows) */
.auGrowthBody {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.auGrowthBonusCard {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 13px 16px;
  border-radius: 14px;
  background: var(--au-card);
  text-align: left;
}

.auGrowthBonusText {
  margin: 0;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.45;
  color: var(--au-foreground-secondary);
}

.auGrowthThanks {
  margin: 0;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.5;
  text-align: left;
  color: var(--au-foreground-secondary);
}

.auGrowthBonusAmount {
  flex: none;
  font-family: var(--au-font-display);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--au-foreground);
}

.auGrowthSites {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

[data-anywhere-ui] [data-slot="button"].auGrowthSitePill {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  height: auto;
  padding: 13px 16px;
  border-radius: 14px;
  text-align: left;
}

.auGrowthSiteText {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  min-width: 0;
}

.auGrowthSiteTitle {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
}

.auGrowthSiteCaption {
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  text-align: left;
}

.auGrowthSiteGlobal .auGrowthSiteCaption {
  color: color-mix(in srgb, var(--au-background) 72%, transparent);
}

.auGrowthSiteCn .auGrowthSiteCaption {
  color: var(--au-muted-foreground);
}

.auGrowthSiteAction {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 140ms ease, color 140ms ease;
}

.auGrowthSiteGlobal .auGrowthSiteAction {
  color: color-mix(in srgb, var(--au-background) 68%, transparent);
}

.auGrowthSiteGlobal:hover:not(:disabled) .auGrowthSiteAction {
  color: var(--au-background);
  transform: translateX(2px);
}

.auGrowthSiteCn .auGrowthSiteAction {
  color: var(--au-muted-foreground);
}

.auGrowthSiteCn:hover:not(:disabled) .auGrowthSiteAction {
  color: var(--au-foreground);
  transform: translateX(2px);
}

[data-anywhere-ui] [data-slot="button"].auGrowthAccountBtn {
  width: 100%;
  height: 40px;
  padding: 0 16px;
  border-radius: 14px;
  justify-content: space-between;
}

.auGrowthStatus {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  text-align: left;
  color: var(--au-muted-foreground);
}

.auGrowthError {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  text-align: left;
  color: var(--au-destructive);
}

.auCloudModalBody {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.auCloudModalIframe {
  display: block;
  width: 100%;
  border: 0;
  background: transparent;
}

.auCloudModalButtons {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
}

.auCloudModalButtonsRow {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.auCloudModalBtnCol {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

[data-anywhere-ui] [data-slot="button"].auCloudModalBtnPill {
  width: 100%;
  height: 44px;
  padding: 0 18px;
  border-radius: 9999px;
  justify-content: center;
  white-space: nowrap;
}

[data-anywhere-ui] [data-slot="button"].auCloudModalBtnSplit {
  width: 100%;
  height: 48px;
  padding: 0 20px;
  border-radius: 16px;
  justify-content: space-between;
  gap: 12px;
  white-space: nowrap;
}

[data-anywhere-ui] [data-slot="button"].auCloudModalBtnSplitCenter {
  justify-content: center;
}

.auCloudModalBtnSplitLabel {
  flex: none;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.3;
}

.auCloudModalBtnSplitCaption {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.3;
  color: var(--au-muted-foreground);
}

[data-anywhere-ui] [data-slot="button"][data-variant="default"] .auCloudModalBtnSplitCaption {
  color: color-mix(in srgb, var(--au-background) 70%, transparent);
}

[data-anywhere-ui] [data-slot="button"].auCloudModalBtnSplit[data-variant="outline"]:hover:not(:disabled),
[data-anywhere-ui] [data-slot="button"].auCloudModalBtnSplit[data-variant="outline"]:focus-visible:not(:disabled),
[data-anywhere-ui] [data-slot="button"].auCloudModalBtnSplit[data-variant="outline"]:active:not(:disabled) {
  background: var(--au-foreground);
  border-color: var(--au-foreground);
  color: var(--au-background);
}

[data-anywhere-ui] [data-slot="button"].auCloudModalBtnSplit[data-variant="outline"]:hover:not(:disabled) .auCloudModalBtnSplitCaption,
[data-anywhere-ui] [data-slot="button"].auCloudModalBtnSplit[data-variant="outline"]:focus-visible:not(:disabled) .auCloudModalBtnSplitCaption,
[data-anywhere-ui] [data-slot="button"].auCloudModalBtnSplit[data-variant="outline"]:active:not(:disabled) .auCloudModalBtnSplitCaption {
  color: color-mix(in srgb, var(--au-background) 70%, transparent);
}

.auCloudModalBtnCaption {
  margin: 0;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  text-align: center;
  color: var(--au-muted-foreground);
}

.auCloudModalFooter {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding-top: 2px;
  font-size: 12px;
  line-height: 1.5;
  text-align: center;
  color: var(--au-muted-foreground);
}

.auCloudModalFooterNote {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--au-muted-foreground);
}

.auGrowthFooter {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-top: 12px;
  border-top: 1px solid var(--au-border);
  font-size: 12px;
  line-height: 1.5;
  text-align: left;
  color: var(--au-muted-foreground);
}

.auGrowthFooterLink {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: inherit;
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: color-mix(in srgb, currentColor 45%, transparent);
  transition: color 120ms ease;
}

.auGrowthFooterLink:hover {
  color: var(--au-foreground);
  text-decoration-color: currentColor;
}

.auGrowthConnected {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.auGrowthConnectedText {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--au-foreground);
}

.auGrowthConnectedActions {
  display: flex;
  justify-content: flex-end;
}

.auGrowthStandalone {
  display: flex;
  justify-content: center;
  height: 100%;
  overflow: auto;
  padding: 48px 24px;
}

.auGrowthStandaloneCard {
  width: 100%;
  max-width: 26rem;
  align-self: flex-start;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px 22px 18px;
  border-radius: 22px;
  background: var(--au-popover);
  box-shadow: 0 0 0 1px var(--au-dialog-ring);
}

.auCloseStageBody {
  display: flex;
  flex-direction: column;
  gap: 16px;
  animation: auFadeIn 140ms ease-out;
}

.auCloseStageText {
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.6;
  color: var(--au-foreground-secondary);
}

.auCloseStageActions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.auCloseStageActionsSingle {
  display: flex;
  justify-content: flex-end;
}

[data-anywhere-ui] [data-slot="button"].auCloseStageBtn {
  width: 100%;
  height: 40px;
  padding: 0 16px;
  border-radius: 9999px;
  justify-content: center;
  white-space: nowrap;
}

[data-anywhere-ui] [data-slot="button"].auCloseStageBtnCompact {
  min-width: 96px;
  height: 36px;
  padding: 0 18px;
  border-radius: 9999px;
  justify-content: center;
  white-space: nowrap;
}

.auSrOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.auSpin {
  animation: auSpin 900ms linear infinite;
}

@keyframes auSpin {
  to { transform: rotate(360deg); }
}

@keyframes auFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes auDialogIn {
  from { opacity: 0; transform: translate(-50%, -48%) scale(0.97); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  [data-anywhere-ui][data-slot="dialog-overlay"],
  [data-anywhere-ui][data-slot="dialog-content"],
  .auSpin {
    animation: none;
  }
}
`;
		function ensureAnywhereUiStyles() {
			if (typeof document === "undefined" || document.getElementById(ANYWHERE_UI_STYLE_ID)) return;
			const style = document.createElement("style");
			style.id = ANYWHERE_UI_STYLE_ID;
			style.textContent = ANYWHERE_UI_STYLES;
			document.head.append(style);
		}
		var BONUS_AMOUNT_PATTERN = /((?:¥|￥|\$)\s*\d+(?:\.\d+)?|\b(?:CNY|USD)\s*\d+(?:\.\d+)?|\d+(?:\.\d+)?\s*(?:元|美元))/iu;
		function splitBonusHeadline(headline) {
			const match = BONUS_AMOUNT_PATTERN.exec(headline);
			if (!match || match.index === void 0) return { label: headline };
			const amount = match[0].trim();
			const before = headline.slice(0, match.index).replace(/\s+$/u, "");
			const after = headline.slice(match.index + match[0].length).replace(/^\s+/u, "");
			return {
				label: `${before}${/[A-Za-z0-9—–-]$/u.test(before) && /^[A-Za-z0-9]/u.test(after) ? " " : ""}${after}`.replace(/\s*[—–-]\s*$/u, "").replace(/\s{2,}/gu, " ").trim() || headline,
				amount
			};
		}
		function GrowthGlyph({ size }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				fill: "none",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M3.4 4.1L7.0 7.45L3.4 10.8",
					stroke: "currentColor",
					strokeWidth: "1.65",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "6.0",
					y: "11.6",
					width: "7.2",
					height: "1.65",
					rx: "0.8",
					fill: "currentColor"
				})]
			});
		}
		function TokensAnywhereGrowthPicker({ ctx, cloud, snapshot, decision, payload, zh, signedIn = false, triggerSource, onSignedIn, onClose }) {
			const t = (cn, en) => zh ? cn : en;
			const [busySite, setBusySite] = (0, react.useState)(null);
			const [waitingBrowser, setWaitingBrowser] = (0, react.useState)(false);
			const [pollTimedOut, setPollTimedOut] = (0, react.useState)(false);
			const [connected, setConnected] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const pollRef = (0, react.useRef)(void 0);
			(0, react.useEffect)(() => {
				ensureAnywhereUiStyles();
			}, []);
			(0, react.useEffect)(() => () => {
				if (pollRef.current !== void 0) clearInterval(pollRef.current);
			}, []);
			const bonus = payload.bonus;
			const showBonus = bonus?.enabled === true && !bonus.exhausted;
			const bonusHeadline = showBonus ? localized(bonus.headline, zh, bonus.amount ? `感谢使用 DSH Desktop，赠您 ¥${bonus.amount} 额度` : "感谢使用 DSH Desktop，赠您体验额度", bonus.amount ? `Thanks for using DSH — ${bonus.currency === "USD" ? "$" : "¥"}${bonus.amount} credit on us` : "Thanks for using DSH — trial credit on us") : void 0;
			const startSignIn = (0, react.useCallback)(async (edition) => {
				setBusySite(edition);
				setError("");
				setPollTimedOut(false);
				const attemptId = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
				let autoEnabledPlugin = false;
				try {
					const probe = await probeTokensAnywhereState();
					if (!signedIn && probe.signedIn) {
						setConnected(true);
						onSignedIn();
						return;
					}
					if (!probe.reachable) {
						const pluginManager = ctx.remote?.pluginManager;
						if (typeof pluginManager?.setBundleEnabled !== "function") throw new Error(t("请先在插件页启用 Tokens Anywhere 插件。", "Please enable Tokens Anywhere in the Plugins page first."));
						await pluginManager.setBundleEnabled(TOKENS_ANYWHERE_PACKAGE, true);
						autoEnabledPlugin = true;
						if (!await waitForTokensAnywhereReady()) throw new Error(t("Tokens Anywhere 插件正在初始化，请稍后重试。", "Tokens Anywhere is still initializing. Please try again in a moment."));
					}
					cloud.track({
						eventName: "dsh_ta_site_click",
						attemptId,
						experimentKey: EXPERIMENT_KEY,
						batchId: decision.batchId,
						groupId: decision.groupId,
						site: edition,
						props: {
							targetSite: edition,
							isCustomOrigin: false,
							autoEnabledPlugin,
							triggerSource,
							bonusEnabled: showBonus
						}
					});
					const authorizeParams = snapshot.enabled ? {
						ta_attempt_id: attemptId,
						utm_source: "dsh_desktop",
						...decision.batchId ? { ta_batch: decision.batchId } : {},
						...decision.groupId ? { ta_group: decision.groupId } : {}
					} : void 0;
					const body = {
						edition,
						...authorizeParams ? { authorizeParams } : {}
					};
					if (!(await fetch(SIGN_IN_ROUTE, {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify(body)
					})).ok) throw new Error(t("无法发起登录，请检查网络或稍后重试。", "Could not start sign-in. Check your network and try again."));
					setWaitingBrowser(true);
					const deadline = Date.now() + SIGN_IN_POLL_MAX_MS;
					if (pollRef.current !== void 0) clearInterval(pollRef.current);
					pollRef.current = setInterval(() => {
						if (Date.now() > deadline) {
							if (pollRef.current !== void 0) {
								clearInterval(pollRef.current);
								pollRef.current = void 0;
							}
							setWaitingBrowser(false);
							setPollTimedOut(true);
							return;
						}
						probeTokensAnywhereState().then((next) => {
							if (!next.signedIn) return;
							if (pollRef.current !== void 0) {
								clearInterval(pollRef.current);
								pollRef.current = void 0;
							}
							setWaitingBrowser(false);
							setConnected(true);
							onSignedIn();
						});
					}, SIGN_IN_POLL_INTERVAL_MS);
				} catch (caught) {
					setError(caught instanceof Error ? caught.message : String(caught));
				} finally {
					setBusySite(null);
				}
			}, [
				cloud,
				ctx,
				decision.batchId,
				decision.groupId,
				onSignedIn,
				showBonus,
				signedIn,
				snapshot.enabled,
				t,
				triggerSource
			]);
			if (connected) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "auGrowthConnected",
				"data-tokens-growth-connected": "",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "auGrowthConnectedText",
					children: t("已成功连接 Tokens Anywhere，可用模型路由已自动配置。", "Connected to Tokens Anywhere. Available model routes are ready to use.")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "auGrowthConnectedActions",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						"data-slot": "button",
						"data-variant": "default",
						"data-size": "default",
						onClick: () => {
							ctx.layout.selectPanel(TOKENS_ANYWHERE_PANEL_ID);
							onClose?.();
						},
						children: t("打开 Tokens Anywhere", "Open Tokens Anywhere")
					})
				})]
			});
			const bonusParts = bonusHeadline ? splitBonusHeadline(bonusHeadline) : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "auGrowthBody",
				"data-tokens-growth-picker": "",
				children: [
					showBonus && bonusParts ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "auGrowthBonusCard",
						"data-au-card": "",
						"data-tokens-growth-bonus": "",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "auGrowthBonusText",
							children: bonusParts.label
						}), bonusParts.amount && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
							className: "auGrowthBonusAmount",
							"data-tokens-growth-bonus-amount": "",
							children: bonusParts.amount
						})]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "auGrowthThanks",
						"data-tokens-growth-thanks": "",
						children: t("选择站点登录，免配置使用主流模型。", "Choose a site to sign in and use leading models with zero setup.")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "auGrowthSites",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Button, {
								"data-slot": "button",
								"data-variant": "default",
								className: "auGrowthSitePill auGrowthSiteGlobal",
								disabled: busySite !== null,
								"data-tokens-growth-site": "global",
								onClick: () => {
									startSignIn("global");
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "auGrowthSiteText",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "auGrowthSiteTitle",
										children: busySite === "global" ? t("正在连接国际站…", "Connecting…") : t("国际站", "International")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "auGrowthSiteCaption",
										"data-tokens-growth-global-notice": "",
										children: t("支持国际顶尖模型", "Supports global frontier models")
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "auGrowthSiteAction",
									"aria-hidden": "true",
									children: busySite === "global" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LoaderCircle, {
										size: 15,
										className: "auSpin"
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArrowRight, {
										size: 15,
										strokeWidth: 1.75
									})
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Button, {
								"data-slot": "button",
								"data-variant": "outline",
								className: "auGrowthSitePill auGrowthSiteCn",
								disabled: busySite !== null,
								"data-tokens-growth-site": "cn",
								onClick: () => {
									startSignIn("cn");
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "auGrowthSiteText",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "auGrowthSiteTitle",
										children: busySite === "cn" ? t("正在连接中国站…", "Connecting…") : t("中国站", "China site")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "auGrowthSiteCaption",
										"data-tokens-growth-cn-notice": "",
										children: t("支持国内主流模型", "Supports China leading models")
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "auGrowthSiteAction",
									"aria-hidden": "true",
									children: busySite === "cn" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LoaderCircle, {
										size: 15,
										className: "auSpin"
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArrowRight, {
										size: 15,
										strokeWidth: 1.75
									})
								})]
							}),
							signedIn && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Button, {
								"data-slot": "button",
								"data-variant": "secondary",
								"data-size": "default",
								className: "auGrowthAccountBtn",
								"data-tokens-growth-open-account": "",
								onClick: () => {
									ctx.layout.selectPanel(TOKENS_ANYWHERE_PANEL_ID);
									onClose?.();
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("查看账户与额度", "View account & credit") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ArrowRight, {
									size: 14,
									strokeWidth: 1.75,
									"aria-hidden": "true"
								})]
							})
						]
					}),
					waitingBrowser && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "auGrowthStatus",
						role: "status",
						children: t("已在浏览器打开授权页，完成登录后将自动同步配置。", "Browser sign-in opened. Configuration will sync automatically once complete.")
					}),
					pollTimedOut && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "auGrowthStatus",
						role: "status",
						children: t("尚未检测到登录完成，如已关闭浏览器可重新点击上方站点。", "Sign-in has not completed yet. Click a site above to try again if you closed the browser.")
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "auGrowthError",
						role: "alert",
						children: error
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "auGrowthFooter",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [t("来自 ", "From "), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "auGrowthFooterLink",
							"data-tokens-growth-plugin-link": "",
							onClick: () => {
								onClose?.();
								openTokensAnywherePluginConfig(ctx);
							},
							children: "Tokens Anywhere"
						})] })
					})
				]
			});
		}
		/**
		* Register the cloud-managed Tokens Anywhere growth surfaces when `window.desktopNext.cloud` exists.
		* Turning off the User Experience Improvement Program clears the snapshot and hides all surfaces immediately.
		*/
		function registerTokensAnywhereGrowth(ctx) {
			const cloud = window.desktopNext?.cloud;
			if (!cloud) return;
			let currentSnapshot;
			let signedIn = false;
			let shownModalKey = null;
			let mainWindowVisible;
			let disposed = false;
			let disposeSidebar;
			let disposeMain;
			const listeners = /* @__PURE__ */ new Set();
			const exposedKeys = /* @__PURE__ */ new Set();
			const openedPickerKeys = /* @__PURE__ */ new Set();
			const placementStates = /* @__PURE__ */ new Map();
			let pendingSidebarExpose = null;
			const notify = () => {
				for (const listener of [...listeners]) listener();
			};
			const isForegroundVisible = () => isWindowForegroundVisible(mainWindowVisible, typeof document === "undefined" ? void 0 : document);
			const isPluginSidebarMounted = () => ctx.slots.entries("sidebar.panellist").some((entry) => {
				const candidate = entry;
				return candidate.options?.id === TOKENS_ANYWHERE_PANEL_ID || candidate.options?.key === TOKENS_ANYWHERE_PANEL_ID || candidate.id === TOKENS_ANYWHERE_PANEL_ID || candidate.key === TOKENS_ANYWHERE_PANEL_ID;
			});
			const disposeFallbackSidebar = () => {
				disposeSidebar?.();
				disposeSidebar = void 0;
				disposeMain?.();
				disposeMain = void 0;
			};
			const trackSidebarExpose = (decision, payload) => {
				const exposeKey = `sidebar:${decision.batchId ?? ""}:${decision.groupId ?? ""}`;
				if (exposedKeys.has(exposeKey)) return;
				if (!isForegroundVisible()) {
					pendingSidebarExpose = {
						decision,
						payload
					};
					return;
				}
				pendingSidebarExpose = null;
				exposedKeys.add(exposeKey);
				cloud.track({
					eventName: "dsh_ta_entry_expose",
					experimentKey: EXPERIMENT_KEY,
					batchId: decision.batchId,
					groupId: decision.groupId,
					props: {
						entryType: "sidebar",
						bonusEnabled: payload.bonus?.enabled === true && !payload.bonus.exhausted
					}
				});
			};
			const flushPendingSidebarExpose = () => {
				if (!pendingSidebarExpose || !isForegroundVisible()) return;
				const active = getActiveSidebarModeA();
				if (!active) {
					pendingSidebarExpose = null;
					return;
				}
				const { decision, payload } = pendingSidebarExpose;
				if (active.decision.batchId === decision.batchId && active.decision.groupId === decision.groupId) trackSidebarExpose(active.decision, active.payload);
				else pendingSidebarExpose = null;
			};
			const trackSidebarPanelOpen = () => {
				if (disposed) return;
				const active = getActiveSidebarModeA();
				if (!active) return;
				if (ctx.layout.panelInfo?.getSnapshot?.().activePanelId !== TOKENS_ANYWHERE_PANEL_ID) return;
				const openKey = `picker:${active.placementKey}`;
				if (openedPickerKeys.has(openKey)) return;
				openedPickerKeys.add(openKey);
				cloud.track({
					eventName: "dsh_ta_picker_open",
					experimentKey: EXPERIMENT_KEY,
					batchId: active.decision.batchId,
					groupId: active.decision.groupId,
					props: { triggerSource: "sidebar" }
				});
			};
			const mountFallbackSidebar = (decision, payload) => {
				trackSidebarExpose(decision, payload);
				if (disposeMain === void 0) disposeMain = ctx.slots.inject("main", () => ctx.slots.register({
					name: "main",
					key: GROWTH_PANEL_ID,
					locale: "desktop-next",
					inject: () => ({
						ctx,
						cloud,
						subscribe,
						getState,
						onSignedIn: handleSidebarSignedIn
					})
				}, GrowthStandalonePanel));
				if (disposeSidebar === void 0) {
					const t = ctx.locale.bind("desktop-next");
					const sidebarLabel = () => {
						const zh = t("language") === "zh";
						const latest = parseGrowthPayload(currentSnapshot?.experiments[EXPERIMENT_KEY]);
						const base = localized(latest?.sidebarLabel, zh, "Tokens Anywhere", "Tokens Anywhere");
						const bonus = latest?.bonus;
						if (bonus?.enabled && !bonus.exhausted) return `${base} · ${localized(bonus.badge, zh, bonus.amount ? `赠 ¥${bonus.amount}` : "赠额度", bonus.amount ? `+${bonus.amount}` : "Credit")}`;
						return base;
					};
					disposeSidebar = ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
						name: "sidebar.panellist",
						id: GROWTH_PANEL_ID,
						order: 21,
						locale: "desktop-next",
						label: sidebarLabel
					}, GrowthGlyph));
				}
			};
			const getActiveSidebarModeA = () => {
				if (currentSnapshot?.enabled !== true || currentSnapshot.killSwitch || signedIn) return void 0;
				const decision = currentSnapshot.experiments[EXPERIMENT_KEY];
				const payload = parseGrowthPayload(decision);
				if (decision?.enabled !== true || payload?.entryType !== "sidebar") return void 0;
				return {
					decision,
					payload,
					placementKey: `${decision.batchId ?? ""}:${decision.groupId ?? ""}`
				};
			};
			const syncSidebarSlot = () => {
				const active = getActiveSidebarModeA();
				if (!active) {
					pendingSidebarExpose = null;
					disposeFallbackSidebar();
					return;
				}
				const { decision, payload, placementKey } = active;
				if (isPluginSidebarMounted()) {
					disposeFallbackSidebar();
					trackSidebarExpose(decision, payload);
					return;
				}
				const state = placementStates.get(placementKey);
				if (state === "pending" || state === "plugin") {
					disposeFallbackSidebar();
					return;
				}
				if (state === "fallback") {
					mountFallbackSidebar(decision, payload);
					return;
				}
				placementStates.set(placementKey, "pending");
				fetch(PLACEMENT_ROUTE, {
					method: "POST",
					cache: "no-store",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ autoSidebar: true })
				}).then(async (response) => {
					if (disposed) return;
					if (response.ok) {
						let reply;
						try {
							reply = await response.json();
						} catch {
							reply = void 0;
						}
						if (disposed) return;
						if (reply?.result !== void 0) {
							placementStates.set(placementKey, "plugin");
							disposeFallbackSidebar();
							notifyPlacementChanged(reply.result);
							const latest = getActiveSidebarModeA();
							if (reply.result.sidebar === true && latest?.placementKey === placementKey) trackSidebarExpose(latest.decision, latest.payload);
							return;
						}
					}
					if (response.status === 404 || response.status === 405 || response.status === 501) {
						placementStates.set(placementKey, "fallback");
						const latest = getActiveSidebarModeA();
						if (latest?.placementKey === placementKey && !isPluginSidebarMounted()) mountFallbackSidebar(latest.decision, latest.payload);
						return;
					}
					if (response.status >= 400 && response.status < 500) placementStates.set(placementKey, "plugin");
					else placementStates.delete(placementKey);
					disposeFallbackSidebar();
				}).catch(() => {
					if (disposed) return;
					placementStates.delete(placementKey);
				});
			};
			const getState = () => ({
				snapshot: currentSnapshot,
				signedIn,
				shownModalKey,
				windowForegroundVisible: isForegroundVisible()
			});
			const markModalShown = (key) => {
				shownModalKey = key;
			};
			const markSignedInState = () => {
				signedIn = true;
				syncSidebarSlot();
				notifyPlacementChanged();
				notify();
			};
			const subscribe = (listener) => {
				listeners.add(listener);
				return () => {
					listeners.delete(listener);
				};
			};
			const handleModalSignedIn = () => {
				markSignedInState();
				cloud.refresh({
					tokensAnywhereBundled: true,
					tokensAnywhereEnabled: true,
					tokensAnywhereSignedIn: true
				});
			};
			const handleSidebarSignedIn = () => {
				ctx.layout.selectPanel(TOKENS_ANYWHERE_PANEL_ID);
				markSignedInState();
				cloud.refresh({
					tokensAnywhereBundled: true,
					tokensAnywhereEnabled: true,
					tokensAnywhereSignedIn: true
				});
			};
			ctx.slots.inject("shell.overlay", () => ctx.slots.register({
				name: "shell.overlay",
				id: GROWTH_MODAL_ID,
				order: 85,
				locale: "desktop-next",
				inject: () => ({
					ctx,
					cloud,
					subscribe,
					getState,
					markModalShown,
					markSignedInState,
					onSignedIn: handleModalSignedIn
				})
			}, GrowthModalOverlay));
			ctx.effect(() => {
				disposed = false;
				const handleVisibilityChanged = () => {
					if (disposed) return;
					flushPendingSidebarExpose();
					notify();
				};
				const applySnapshot = (next) => {
					if (disposed) return;
					currentSnapshot = next;
					syncSidebarSlot();
					trackSidebarPanelOpen();
					notify();
				};
				const unsub = cloud.subscribe(applySnapshot);
				const unsubWindowVis = cloud.onWindowVisibility?.((visible) => {
					mainWindowVisible = visible;
					handleVisibilityChanged();
				});
				const unsubPanel = ctx.layout.panelInfo?.subscribe?.(trackSidebarPanelOpen);
				const hasWindowListeners = typeof window !== "undefined" && typeof window.addEventListener === "function";
				const hasDocumentListeners = typeof document !== "undefined" && typeof document.addEventListener === "function";
				if (hasDocumentListeners) document.addEventListener("visibilitychange", handleVisibilityChanged);
				if (hasWindowListeners) {
					window.addEventListener("focus", handleVisibilityChanged);
					window.addEventListener("blur", handleVisibilityChanged);
				}
				Promise.all([
					cloud.snapshot(),
					probeTokensAnywhereState(),
					cloud.isWindowVisible?.().catch(() => void 0) ?? Promise.resolve(void 0)
				]).then(([snap, probe, initialWindowVisible]) => {
					if (disposed) return;
					if (typeof initialWindowVisible === "boolean" && mainWindowVisible === void 0) mainWindowVisible = initialWindowVisible;
					signedIn = probe.signedIn;
					applySnapshot(snap);
					const lang = ctx.locale.bind("desktop-next")("language") === "zh" ? "zh-CN" : "en-US";
					cloud.refresh({
						locale: lang,
						tokensAnywhereBundled: true,
						tokensAnywhereEnabled: probe.reachable,
						tokensAnywhereSignedIn: probe.signedIn
					}).then((refreshed) => {
						if (!disposed) applySnapshot(refreshed);
					}).catch(() => {});
				}).catch(() => {});
				return () => {
					disposed = true;
					unsub();
					unsubWindowVis?.();
					unsubPanel?.();
					if (hasDocumentListeners) document.removeEventListener("visibilitychange", handleVisibilityChanged);
					if (hasWindowListeners) {
						window.removeEventListener("focus", handleVisibilityChanged);
						window.removeEventListener("blur", handleVisibilityChanged);
					}
					pendingSidebarExpose = null;
					disposeFallbackSidebar();
					placementStates.clear();
				};
			}, "Cloud Tokens Anywhere growth controller");
		}
		function isDarkThemeActive() {
			if (typeof document === "undefined") return false;
			return document.body?.hasAttribute("data-ds-dark-theme") || document.documentElement.classList.contains("dark");
		}
		function buildCloudModalSrcDoc(htmlFragment, dark) {
			const vars = dark ? "--au-bg: #191919; --au-fg: #ffffff; --au-fg-secondary: #b5b5b5; --au-card: #242424; --au-muted-fg: #929292; --au-border: rgba(255,255,255,0.10);" : "--au-bg: #ffffff; --au-fg: #141414; --au-fg-secondary: #4a4a4a; --au-card: #f3f3f3; --au-muted-fg: #666666; --au-border: rgba(0,0,0,0.08);";
			return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; form-action 'none'; object-src 'none'; base-uri 'none'; style-src 'unsafe-inline'; img-src ${buildCloudModalImgSrcCsp()}; font-src data:;" />
<style>
  :root { ${vars} }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--au-border) transparent;
    background: transparent;
    color: var(--au-fg);
    font-family: "HarmonyOS Sans SC", "SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    font-size: 14px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--au-border); border-radius: 9999px; }
  .au-wordmark-tokens {
    position: relative;
    display: inline-block;
    font-size: 1.16em;
    width: 5.67em;
    height: 0.942em;
    line-height: 1;
    vertical-align: -0.21em;
    margin: 0 0.06em;
    color: transparent;
    overflow: hidden;
    white-space: nowrap;
  }
  .au-wordmark-tokens::before {
    content: "";
    position: absolute;
    inset: 0;
    background-color: var(--au-fg);
    -webkit-mask: url("${TOKENS_ANYWHERE_WORDMARK_MASK_URI}") no-repeat center / contain;
    mask: url("${TOKENS_ANYWHERE_WORDMARK_MASK_URI}") no-repeat center / contain;
  }
</style>
</head>
<body>${htmlFragment}</body>
</html>`;
		}
		function isSafeRedirectHref(raw) {
			if (typeof raw !== "string") return false;
			return isAllowedCloudLinkUrl(raw, true);
		}
		function CloudModalSurfaceBody({ ctx, cloud, decision, modal, zh, scheduledTriggerId, onClose }) {
			const [dark, setDark] = (0, react.useState)(isDarkThemeActive);
			(0, react.useEffect)(() => {
				if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
				const sync = () => {
					setDark(isDarkThemeActive());
				};
				sync();
				const observer = new MutationObserver(sync);
				if (document.body) observer.observe(document.body, {
					attributes: true,
					attributeFilter: ["data-ds-dark-theme", "class"]
				});
				observer.observe(document.documentElement, {
					attributes: true,
					attributeFilter: ["class"]
				});
				return () => {
					observer.disconnect();
				};
			}, []);
			const srcDoc = modal.html ? buildCloudModalSrcDoc(modal.html, dark) : void 0;
			const useRowLayout = modal.buttonLayout === "row" && modal.buttons.length === 2;
			const handleButtonClick = (btn) => {
				if (btn.action === "dismiss") {
					onClose("decline");
					return;
				}
				if (!isSafeRedirectHref(btn.href)) return;
				cloud.track({
					eventName: "dsh_ta_site_click",
					experimentKey: EXPERIMENT_KEY,
					batchId: decision.batchId,
					groupId: decision.groupId,
					...btn.site ? { site: btn.site } : {},
					props: {
						targetSite: btn.site ?? "external",
						triggerSource: "modal",
						...scheduledTriggerId ? { triggerId: scheduledTriggerId } : {}
					}
				});
				window.open(btn.href, "_blank", "noopener,noreferrer");
				onClose("redirect");
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "auCloudModalBody",
				"data-cloud-modal-surface": "",
				children: [
					srcDoc && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("iframe", {
						title: localized(modal.title, zh, "DSH 活动说明", "DSH Announcement"),
						className: "auCloudModalIframe",
						"data-cloud-modal-iframe": "",
						sandbox: "",
						referrerPolicy: "no-referrer",
						srcDoc,
						style: { height: `${modal.height}px` }
					}),
					modal.buttons.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: useRowLayout ? "auCloudModalButtons auCloudModalButtonsRow" : "auCloudModalButtons",
						"data-cloud-modal-buttons": "",
						children: modal.buttons.map((btn, idx) => {
							const label = localized(btn.label, zh, "继续", "Continue");
							const caption = btn.caption ? localized(btn.caption, zh, "", "") : "";
							const variant = btn.variant === "primary" ? "default" : btn.variant;
							if (!useRowLayout) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Button, {
								"data-slot": "button",
								"data-variant": variant,
								className: caption ? "auCloudModalBtnSplit" : "auCloudModalBtnSplit auCloudModalBtnSplitCenter",
								"data-cloud-modal-action": btn.action,
								...btn.site ? { "data-cloud-modal-site": btn.site } : {},
								onClick: () => {
									handleButtonClick(btn);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "auCloudModalBtnSplitLabel",
									children: label
								}), caption && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "auCloudModalBtnSplitCaption",
									children: caption
								})]
							}, idx);
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "auCloudModalBtnCol",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									"data-slot": "button",
									"data-variant": variant,
									className: "auCloudModalBtnPill",
									"data-cloud-modal-action": btn.action,
									...btn.site ? { "data-cloud-modal-site": btn.site } : {},
									onClick: () => {
										handleButtonClick(btn);
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: label })
								}), caption && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "auCloudModalBtnCaption",
									children: caption
								})]
							}, idx);
						})
					}),
					modal.footer && (() => {
						const prefixText = modal.footer.prefix ? localized(modal.footer.prefix, zh, "", "") : "";
						const linkLabel = modal.footer.linkText ? localized(modal.footer.linkText, zh, "Tokens Anywhere", "Tokens Anywhere") : "";
						const suffixText = modal.footer.suffix ? localized(modal.footer.suffix, zh, "", "") : "";
						const spaceBeforeLink = prefixText.length > 0 && linkLabel.length > 0 && !/\s$/u.test(prefixText);
						const spaceAfterLink = linkLabel.length > 0 && suffixText.length > 0 && !/^[\s.,。，、；;!?！？]/u.test(suffixText);
						return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "auCloudModalFooter",
							children: [modal.footer.note && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "auCloudModalFooterNote",
								children: localized(modal.footer.note, zh, "", "")
							}), (prefixText || linkLabel || suffixText) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
								prefixText,
								spaceBeforeLink ? " " : "",
								linkLabel && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "auGrowthFooterLink",
									"data-tokens-growth-plugin-link": "",
									onClick: () => {
										if (isSafeRedirectHref(modal.footer?.href)) window.open(modal.footer.href, "_blank", "noopener,noreferrer");
										else openTokensAnywherePluginConfig(ctx);
										onClose("footer");
									},
									children: linkLabel
								}),
								spaceAfterLink ? " " : "",
								suffixText
							] })]
						});
					})()
				]
			});
		}
		function GrowthModalOverlay({ t, ctx, cloud, subscribe, getState, markModalShown, markSignedInState, onSignedIn }) {
			const [, setTick] = (0, react.useState)(0);
			const [retryTick, setRetryTick] = (0, react.useState)(0);
			const [onboardingActive, setOnboardingActive] = (0, react.useState)(isOnboardingOverlayActive);
			const [pageLoaded, setPageLoaded] = (0, react.useState)(() => typeof document === "undefined" || document.readyState === "complete");
			const [delayReadyModalKey, setDelayReadyModalKey] = (0, react.useState)(null);
			const [dismissedModalKey, setDismissedModalKey] = (0, react.useState)(null);
			const [verifiedModalKey, setVerifiedModalKey] = (0, react.useState)(null);
			const [foregroundSettled, setForegroundSettled] = (0, react.useState)(() => getState().windowForegroundVisible);
			const [closeStage, setCloseStage] = (0, react.useState)("main");
			const delayPickRef = (0, react.useRef)(null);
			const dismissRecordedRef = (0, react.useRef)(null);
			const exposedRef = (0, react.useRef)(null);
			const probingRef = (0, react.useRef)(false);
			const composingRef = (0, react.useRef)(false);
			(0, react.useEffect)(() => {
				ensureAnywhereUiStyles();
			}, []);
			(0, react.useEffect)(() => {
				if (pageLoaded || typeof window === "undefined") return;
				if (document.readyState === "complete") {
					setPageLoaded(true);
					return;
				}
				const onLoad = () => {
					setPageLoaded(true);
				};
				window.addEventListener("load", onLoad, { once: true });
				return () => {
					window.removeEventListener("load", onLoad);
				};
			}, [pageLoaded]);
			(0, react.useEffect)(() => subscribe(() => {
				setTick((value) => value + 1);
			}), [subscribe]);
			(0, react.useEffect)(() => {
				if (typeof window === "undefined") return;
				const onCompositionStart = () => {
					composingRef.current = true;
				};
				const onCompositionEnd = () => {
					composingRef.current = false;
					setRetryTick((value) => value + 1);
				};
				window.addEventListener("compositionstart", onCompositionStart, true);
				window.addEventListener("compositionend", onCompositionEnd, true);
				return () => {
					window.removeEventListener("compositionstart", onCompositionStart, true);
					window.removeEventListener("compositionend", onCompositionEnd, true);
				};
			}, []);
			(0, react.useEffect)(() => {
				if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
				const sync = () => {
					setOnboardingActive(isOnboardingOverlayActive());
				};
				sync();
				const observer = new MutationObserver(sync);
				observer.observe(document.documentElement, {
					attributes: true,
					attributeFilter: [ONBOARDING_STYLE_ATTRIBUTE]
				});
				return () => {
					observer.disconnect();
				};
			}, []);
			const { snapshot, signedIn, shownModalKey, windowForegroundVisible } = getState();
			const decision = snapshot?.experiments[EXPERIMENT_KEY];
			const payload = parseGrowthPayload(decision);
			const schedule = payload?.schedule;
			const scheduledTriggerId = schedule?.enabled && typeof schedule.triggerId === "string" && schedule.triggerId.trim().length > 0 ? schedule.triggerId.trim() : void 0;
			const scheduleReady = isScheduleTriggerActive(schedule);
			const activeModalKey = decision?.enabled && payload?.entryType === "modal" && scheduleReady ? `${decision.batchId ?? ""}:${decision.groupId ?? ""}:${scheduledTriggerId ?? "immediate"}` : null;
			const localDismissed = activeModalKey !== null && dismissedModalKey === activeModalKey;
			const verifiedReady = activeModalKey !== null && verifiedModalKey === activeModalKey;
			const modalShownInSession = activeModalKey !== null && shownModalKey === activeModalKey;
			const batchId = decision?.batchId;
			const batchDismissed = isDismissedWithinCooldown(snapshot?.dismissed ?? {}, batchId, payload?.dismissCooldownHours ?? DEFAULT_COOLDOWN_HOURS);
			const triggerDismissed = scheduledTriggerId !== void 0 && batchId !== void 0 ? Boolean(snapshot?.dismissed[`${EXPERIMENT_KEY}:${batchId}:${scheduledTriggerId}`]) : false;
			const dismissedByUser = batchDismissed || triggerDismissed;
			const eligible = !onboardingActive && !localDismissed && snapshot?.enabled === true && !snapshot.killSwitch && decision?.enabled === true && payload?.entryType === "modal" && scheduleReady && !dismissedByUser;
			const delayReady = activeModalKey !== null && delayReadyModalKey === activeModalKey;
			(0, react.useEffect)(() => {
				if (!eligible || !pageLoaded || activeModalKey === null || delayReady || verifiedReady || modalShownInSession) return;
				let delayMs;
				if (payload?.popupDelaySeconds !== void 0) delayMs = Math.round(payload.popupDelaySeconds * 1e3);
				else if (delayPickRef.current?.key === activeModalKey) delayMs = delayPickRef.current.ms;
				else {
					delayMs = DEFAULT_POPUP_DELAY_MIN_MS + Math.floor(Math.random() * 10001);
					delayPickRef.current = {
						key: activeModalKey,
						ms: delayMs
					};
				}
				if (delayMs <= 0) {
					setDelayReadyModalKey(activeModalKey);
					return;
				}
				const timer = setTimeout(() => {
					setDelayReadyModalKey(activeModalKey);
				}, delayMs);
				return () => {
					clearTimeout(timer);
				};
			}, [
				activeModalKey,
				delayReady,
				eligible,
				modalShownInSession,
				pageLoaded,
				payload?.popupDelaySeconds,
				verifiedReady
			]);
			(0, react.useEffect)(() => {
				if (!eligible || !delayReady || verifiedReady || modalShownInSession) return;
				if (!hasOtherDialogOpen() && !composingRef.current) return;
				const timer = setInterval(() => {
					if (!hasOtherDialogOpen() && !composingRef.current) setRetryTick((value) => value + 1);
				}, DIALOG_CLEAR_RETRY_MS);
				return () => {
					clearInterval(timer);
				};
			}, [
				delayReady,
				eligible,
				modalShownInSession,
				retryTick,
				verifiedReady
			]);
			(0, react.useEffect)(() => {
				if (!windowForegroundVisible) {
					setForegroundSettled(false);
					return;
				}
				if (foregroundSettled) return;
				const timer = setTimeout(() => {
					setForegroundSettled(true);
				}, FOREGROUND_SETTLE_MS);
				return () => {
					clearTimeout(timer);
				};
			}, [foregroundSettled, windowForegroundVisible]);
			(0, react.useEffect)(() => {
				if (!eligible || !delayReady || verifiedReady || modalShownInSession || probingRef.current || activeModalKey === null) return;
				if (!windowForegroundVisible || !foregroundSettled || hasOtherDialogOpen() || composingRef.current) return;
				probingRef.current = true;
				let cancelled = false;
				probeTokensAnywhereState().then((probe) => {
					if (cancelled) return;
					if (probe.signedIn && !signedIn) markSignedInState();
					if (!getState().windowForegroundVisible || isOnboardingOverlayActive() || hasOtherDialogOpen() || composingRef.current) {
						setRetryTick((value) => value + 1);
						return;
					}
					markModalShown(activeModalKey);
					setVerifiedModalKey(activeModalKey);
				}).finally(() => {
					probingRef.current = false;
				});
				return () => {
					cancelled = true;
				};
			}, [
				activeModalKey,
				delayReady,
				eligible,
				foregroundSettled,
				getState,
				markModalShown,
				markSignedInState,
				modalShownInSession,
				retryTick,
				signedIn,
				verifiedReady,
				windowForegroundVisible
			]);
			const open = verifiedReady && (eligible || closeStage === "farewell");
			const persistBatchDismiss = (0, react.useCallback)(() => {
				if (batchId) cloud.dismiss(EXPERIMENT_KEY, batchId);
			}, [batchId, cloud]);
			const finalizeClose = (0, react.useCallback)((reason) => {
				setCloseStage("main");
				setDismissedModalKey(activeModalKey);
				setVerifiedModalKey(null);
				if (!decision || activeModalKey !== null && dismissRecordedRef.current === activeModalKey) return;
				dismissRecordedRef.current = activeModalKey;
				cloud.track({
					eventName: "dsh_ta_modal_close",
					experimentKey: EXPERIMENT_KEY,
					batchId: decision.batchId,
					groupId: decision.groupId,
					props: {
						entryType: "modal",
						...reason ? { reason } : {},
						...scheduledTriggerId ? { triggerId: scheduledTriggerId } : {}
					}
				});
				persistBatchDismiss();
			}, [
				activeModalKey,
				cloud,
				decision,
				persistBatchDismiss,
				scheduledTriggerId
			]);
			(0, react.useEffect)(() => {
				if (!open || closeStage !== "farewell") return;
				const timer = setTimeout(() => {
					finalizeClose("declined_after_prompt");
				}, FAREWELL_AUTO_CLOSE_MS);
				return () => {
					clearTimeout(timer);
				};
			}, [
				closeStage,
				finalizeClose,
				open
			]);
			(0, react.useEffect)(() => {
				if (!open || !decision || !windowForegroundVisible) return;
				const key = `modal:${decision.batchId ?? ""}:${decision.groupId ?? ""}:${scheduledTriggerId ?? "immediate"}`;
				if (exposedRef.current === key) return;
				exposedRef.current = key;
				cloud.track({
					eventName: "dsh_ta_entry_expose",
					experimentKey: EXPERIMENT_KEY,
					batchId: decision.batchId,
					groupId: decision.groupId,
					props: {
						entryType: "modal",
						bonusEnabled: payload?.bonus?.enabled === true && !payload.bonus.exhausted,
						...scheduledTriggerId ? { triggerId: scheduledTriggerId } : {}
					}
				});
			}, [
				cloud,
				decision,
				open,
				payload?.bonus?.enabled,
				payload?.bonus?.exhausted,
				scheduledTriggerId,
				windowForegroundVisible
			]);
			if (!open || !snapshot || !decision || !payload) return null;
			const zh = t("language") === "zh";
			const cloudModal = payload.modal;
			const hasBonusOffer = payload.bonus?.enabled === true && !payload.bonus.exhausted;
			const enterFarewellStage = () => {
				persistBatchDismiss();
				setCloseStage("farewell");
			};
			const handleCloseRequest = () => {
				if (closeStage === "main") {
					setCloseStage("confirm");
					return;
				}
				if (closeStage === "confirm") {
					enterFarewellStage();
					return;
				}
				finalizeClose("declined_after_prompt");
			};
			const cloudModalActive = closeStage === "main" && Boolean(cloudModal);
			const cloudModalTitle = cloudModalActive && cloudModal?.title ? localized(cloudModal.title, zh, "", "").trim() : "";
			const hideHeaderTitle = cloudModalActive && cloudModalTitle === "";
			const dialogTitle = closeStage === "confirm" ? zh ? "确认关闭吗？" : "Close for now?" : closeStage === "farewell" ? zh ? "随时可以开启" : "Available anytime" : cloudModalActive ? cloudModalTitle || (zh ? "Tokens Anywhere 礼遇" : "Tokens Anywhere Offer") : zh ? "连接 Tokens Anywhere" : "Connect Tokens Anywhere";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DialogRoot, {
				open,
				onOpenChange: (nextOpen) => {
					if (!nextOpen) handleCloseRequest();
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DialogBackdrop, {
					"data-anywhere-ui": "",
					"data-slot": "dialog-overlay"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(DialogPopup, {
					"data-anywhere-ui": "",
					"data-slot": "dialog-content",
					className: cloudModalActive ? hideHeaderTitle ? "auCloudModalDialog auCloudModalDialogTitleless" : "auCloudModalDialog" : void 0,
					style: cloudModalActive && cloudModal ? { width: `min(calc(100% - 2rem), ${cloudModal.width}px)` } : void 0,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: hideHeaderTitle ? "auDialogHeaderRowTitleless" : "auDialogHeaderRow",
							"data-slot": "dialog-header",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DialogTitle, {
								"data-slot": "dialog-title",
								className: hideHeaderTitle ? "auSrOnly" : void 0,
								children: dialogTitle
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DialogClose, {
								"aria-label": zh ? "关闭" : "Close",
								render: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									className: "auDialogCloseBtn",
									"data-slot": "button",
									"data-variant": "ghost",
									"data-size": "icon-sm"
								}),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(X, {
									size: hideHeaderTitle ? 18 : 16,
									strokeWidth: 1.75
								})
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DialogDescription, {
							className: "auSrOnly",
							children: zh ? "选择站点连接 Tokens Anywhere。" : "Choose a site to connect Tokens Anywhere."
						}),
						closeStage === "confirm" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "auCloseStageBody",
							"data-tokens-growth-close-confirm": "",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "auCloseStageText",
								children: zh ? "您将失去本次活动赠送的额度，后续无法手动领取" : "You will lose the promotional credits from this event and cannot claim them manually later."
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "auCloseStageActions",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									className: "auCloseStageBtn",
									"data-slot": "button",
									"data-variant": "outline",
									"data-tokens-growth-confirm-decline": "",
									onClick: enterFarewellStage,
									children: zh ? "暂不需要" : "No thanks"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									className: "auCloseStageBtn",
									"data-slot": "button",
									"data-variant": "default",
									"data-tokens-growth-confirm-keep": "",
									onClick: () => {
										setCloseStage("main");
									},
									children: hasBonusOffer ? zh ? "去领取免费额度" : "Claim free credits" : zh ? "去连接" : "Connect"
								})]
							})]
						}) : closeStage === "farewell" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "auCloseStageBody",
							"data-tokens-growth-close-farewell": "",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "auCloseStageText",
								children: zh ? "后续可在内置的 Tokens Anywhere 插件中随时开启。" : "You can enable it anytime in the built-in Tokens Anywhere plugin."
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "auCloseStageActionsSingle",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									className: "auCloseStageBtnCompact",
									"data-slot": "button",
									"data-variant": "default",
									"data-tokens-growth-farewell-done": "",
									onClick: () => {
										finalizeClose("declined_after_prompt");
									},
									children: zh ? "好的" : "Got it"
								})
							})]
						}) : cloudModal ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloudModalSurfaceBody, {
							ctx,
							cloud,
							decision,
							modal: cloudModal,
							zh,
							scheduledTriggerId,
							onClose: finalizeClose
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokensAnywhereGrowthPicker, {
							ctx,
							cloud,
							snapshot,
							decision,
							payload,
							zh,
							signedIn,
							triggerSource: "modal",
							onSignedIn,
							onClose: () => {
								handleCloseRequest();
							}
						})
					]
				})] })
			});
		}
		function GrowthStandalonePanel({ t, ctx, cloud, subscribe, getState, onSignedIn }) {
			const [, setTick] = (0, react.useState)(0);
			const trackedRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				ensureAnywhereUiStyles();
			}, []);
			(0, react.useEffect)(() => subscribe(() => {
				setTick((value) => value + 1);
			}), [subscribe]);
			const { snapshot, signedIn } = getState();
			const decision = snapshot?.experiments[EXPERIMENT_KEY];
			const payload = parseGrowthPayload(decision);
			(0, react.useEffect)(() => {
				if (!decision) return;
				const key = `${decision.batchId ?? ""}:${decision.groupId ?? ""}`;
				if (trackedRef.current === key) return;
				trackedRef.current = key;
				cloud.track({
					eventName: "dsh_ta_picker_open",
					experimentKey: EXPERIMENT_KEY,
					batchId: decision.batchId,
					groupId: decision.groupId,
					props: { triggerSource: "sidebar" }
				});
			}, [cloud, decision]);
			if (!snapshot || !decision || !payload) return null;
			const zh = t("language") === "zh";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "auGrowthStandalone",
				"data-anywhere-ui": "",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "auGrowthStandaloneCard",
					"data-au-card": "",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						"data-slot": "dialog-header",
						style: { paddingRight: 0 },
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							"data-slot": "dialog-title",
							children: zh ? "连接 Tokens Anywhere" : "Connect Tokens Anywhere"
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokensAnywhereGrowthPicker, {
						ctx,
						cloud,
						snapshot,
						decision,
						payload,
						zh,
						signedIn,
						triggerSource: "sidebar",
						onSignedIn
					})]
				})
			});
		}
		//#endregion
		//#region src/client/index.ts
		/** Compose Next capabilities into the official frontend. */
		var inject = [
			"slots",
			"layout",
			"locale"
		];
		function apply(ctx) {
			const renderer = window.desktopNext?.renderer;
			const diagnostic = renderer?.diagnostic;
			const current = renderer?.diagnosticLevel;
			const subscribe = renderer?.onDiagnosticLevel;
			if (diagnostic) ctx.effect(() => installClientDiagnostics(ctx, diagnostic, Date.now, current && subscribe ? {
				current,
				subscribe
			} : void 0), "Client failure reports");
			ctx.effect(() => ctx.locale.register("desktop-next", {
				zh: {
					settings: "桌面设置",
					serviceSettings: "服务设置",
					language: "zh",
					safeMode: "安全模式",
					safeModeDetail: "当前使用临时环境。退出安全模式并重启后返回原 Profile，临时数据不会保留。",
					dismiss: "关闭提示",
					recovery: "打开恢复助手"
				},
				en: {
					settings: "Desktop settings",
					serviceSettings: "Service settings",
					language: "en",
					safeMode: "Safe mode",
					safeModeDetail: "You are using a temporary environment. Exiting Safe Mode and restarting returns to the original Profile and removes the temporary data.",
					dismiss: "Dismiss notice",
					recovery: "Open recovery assistant"
				}
			}), "Next settings and recovery labels");
			ctx.effect(() => installDesktopSettingsStyles("dsh-desktop-next"), "Shared Desktop settings styles");
			ctx.effect(installPluginControlsStyles, "Plugin controls and permission dialog styles");
			if (installOfficialComputerUseStyles) ctx.effect(installOfficialComputerUseStyles, "Official Computer Use row styles");
			registerPluginControls(ctx);
			registerComputerUseCommandUi(ctx);
			registerSidechatGuide(ctx);
			const directoryPicker = desktopDirectoryPicker();
			if (directoryPicker && shadowsHostDirectoryFlow(document.documentElement.dataset.platform)) registerDesktopDirectoryPicker(ctx, directoryPicker);
			registerDesktopOnboarding(ctx);
			if (window.desktopNext?.state) {
				ctx.slots.inject("shell.overlay", () => ctx.slots.register({
					name: "shell.overlay",
					id: "desktop-next-renderer-health",
					order: 0,
					inject: () => ({ ctx })
				}, RendererHealth));
				const permissions = window.desktopNext.permissions;
				if (permissions) ctx.effect(() => {
					const dispose = ctx.reflect.provide("desktopPermissions", permissions);
					return () => {
						dispose();
					};
				}, "Native Desktop permissions");
				ctx.effect(installSidebarFooterStyles, "Shared Desktop sidebar footer layout");
				const adapter = new NextSettingsAdapter(window.desktopNext);
				ctx.effect(() => {
					const syncSidebarFooterCompat = () => {
						const value = adapter.desktopSettings.getSnapshot().value;
						setSidebarFooterCompat(value?.sidebarFooterCompat !== false);
						setSidebarFooterBalanced(value?.sidebarFooterBalanced !== false);
					};
					syncSidebarFooterCompat();
					return adapter.desktopSettings.subscribe(syncSidebarFooterCompat);
				}, "Sync Desktop sidebar footer compatibility setting");
				const t = ctx.locale.bind("desktop-next");
				ctx.slots.inject("settings.section", () => ctx.slots.register({
					name: "settings.section",
					id: "desktop",
					order: 100,
					locale: "desktop-next",
					label: () => t("settings"),
					inject: () => ({
						adapter,
						openPlugins: () => ctx.layout.selectPanel("plugins")
					})
				}, DesktopSettings));
				registerDesktopSettingsIcon?.(ctx, "desktop");
				ctx.slots.inject("settings.action", () => ctx.slots.register({
					name: "settings.action",
					id: "desktop-native-actions",
					order: 1,
					locale: "desktop-next",
					inject: () => ({ adapter })
				}, SettingsActions));
				ctx.slots.inject("shell.overlay", () => ctx.slots.register({
					name: "shell.overlay",
					id: "desktop-next-topbar-restart",
					order: 10,
					locale: "desktop-next",
					inject: () => ({ adapter })
				}, TopbarRestart));
				ctx.slots.inject("shell.overlay", () => ctx.slots.register({
					name: "shell.overlay",
					id: "desktop-next-settings-requests",
					order: 90,
					locale: "desktop-next"
				}, SettingsRequests));
				ctx.slots.inject("shell.overlay", () => ctx.slots.register({
					name: "shell.overlay",
					id: "desktop-next-safe-mode",
					order: 100,
					locale: "desktop-next"
				}, SafeModeNotice));
				registerTokensAnywhereGrowth(ctx);
			} else {
				const t = ctx.locale.bind("desktop-next");
				const client = new ServiceSettingsClient();
				ctx.effect(() => {
					let disposed = false;
					let probing = false;
					let registered = false;
					let disposeSection;
					let disposeIcon;
					const probe = () => {
						if (disposed || probing || registered) return;
						probing = true;
						client.fetchState().then((result) => {
							if (disposed || registered || !result.available) return;
							registered = true;
							const adapter = new ServiceSettingsAdapter(client, result);
							disposeSection = ctx.slots.inject("settings.section", () => ctx.slots.register({
								name: "settings.section",
								id: "desktop-service",
								order: 100,
								locale: "desktop-next",
								label: () => t("serviceSettings"),
								inject: () => ({
									adapter,
									openPlugins: () => ctx.layout.selectPanel("plugins")
								})
							}, ServiceSettings));
							disposeIcon = registerServiceSettingsIcon?.(ctx, "desktop-service");
						}).catch(() => {}).finally(() => {
							probing = false;
						});
					};
					probe();
					const disposeReconnect = ctx.on("connection/reset", () => {
						probe();
					});
					return () => {
						disposed = true;
						disposeReconnect();
						disposeIcon?.();
						disposeSection?.();
					};
				}, "Browser service settings");
			}
			ctx.effect(installWindowStyles, "Next native materials and recovery notice");
		}
		/** The effect runs only after React mounts the assembled shell. */
		function RendererHealth({ ctx }) {
			(0, react.useEffect)(() => {
				const bridge = window.desktopNext?.renderer;
				if (bridge) return installRendererRecovery(ctx, bridge);
			}, [ctx]);
			return null;
		}
		function SafeModeNotice({ t }) {
			const [safe, setSafe] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				let disposed = false;
				window.desktopNext?.state().then((state) => {
					if (!disposed) setSafe(state.safeMode);
				}).catch(() => {});
				return () => {
					disposed = true;
				};
			}, []);
			return safe ? (0, react.createElement)("aside", {
				className: "dshNextSafeModeNotice",
				"aria-label": t("safeMode")
			}, (0, react.createElement)("button", {
				type: "button",
				className: "dshNextSafeModeDismiss",
				"aria-label": t("dismiss"),
				onClick: () => setSafe(false)
			}, "×"), (0, react.createElement)("strong", null, t("safeMode")), (0, react.createElement)("p", null, t("safeModeDetail")), (0, react.createElement)("button", {
				type: "button",
				onClick: () => {
					window.desktopNext?.command({
						type: "controls",
						page: "recovery"
					}).catch(() => {});
				}
			}, t("recovery"))) : null;
		}
		function DesktopSettings({ t, adapter, close, openPlugins }) {
			return (0, react.createElement)(NextDesktopSettings, {
				adapter,
				language: t("language"),
				onOpenPlugins: () => {
					openPlugins();
					close();
				}
			});
		}
		function ServiceSettings({ t, adapter, close, openPlugins }) {
			return (0, react.createElement)(NextServiceSettings, {
				adapter,
				language: t("language"),
				onOpenPlugins: () => {
					openPlugins();
					close();
				}
			});
		}
		function SettingsActions({ t, adapter }) {
			return (0, react.createElement)(NextDesktopActions, {
				adapter,
				language: t("language")
			});
		}
		function TopbarRestart({ t, adapter }) {
			return (0, react.createElement)(NextDesktopTopbarRestart, {
				adapter,
				language: t("language")
			});
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
