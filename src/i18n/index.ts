/**
 * `@lablup/ui-common/i18n-catalog`: ui-common's strings, for the consumer's
 * Astryx `InternationalizationProvider`.
 *
 * Supply them once, at the provider. Load the active locale on demand with
 * `loadUiCommonMessages`, which ships one translation per dynamic import:
 *
 *   import { InternationalizationProvider } from "@lablup/ui-common/i18n";
 *   import { loadUiCommonMessages, mergeMessages } from "@lablup/ui-common/i18n-catalog";
 *
 *   const [uic, astryx] = await Promise.all([
 *     loadUiCommonMessages("ko-KR"),
 *     import("@lablup/ui-common/locales/ko-KR.json"),
 *   ]);
 *   <InternationalizationProvider
 *     locale="ko-KR"
 *     messages={mergeMessages({ "ko-KR": astryx.default }, uic)}
 *   >
 *
 * `uiCommonMessages` holds every locale at once, and importing it bundles all
 * of them. Astryx's own locale catalogs are mirrored at
 * `@lablup/ui-common/locales/<locale>.json`; ui-common's are at
 * `@lablup/ui-common/ui-common-locales/<locale>.json`.
 */
export { uiCommonCatalog } from "./catalog";
export type { UicMessageKey } from "./catalog";
export { loadUiCommonMessages, resolveUiCommonLocale } from "./loadMessages";
export { mergeMessages } from "./mergeMessages";
export { uiCommonMessages } from "./messages";
