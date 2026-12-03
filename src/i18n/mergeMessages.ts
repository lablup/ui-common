import type { MessagesByLocale } from "@astryxdesign/core/i18n";

/**
 * Merge several `MessagesByLocale` maps into one, locale by locale. A later
 * map wins on the same key. Use it to hand Astryx's provider ui-common's
 * catalog together with your own:
 *
 *   <InternationalizationProvider
 *     locale={locale}
 *     messages={mergeMessages(await loadUiCommonMessages(locale), myMessages)}
 *   />
 */
export function mergeMessages(...sources: MessagesByLocale[]): MessagesByLocale {
  const merged: MessagesByLocale = {};
  for (const source of sources) {
    for (const [locale, catalog] of Object.entries(source)) {
      merged[locale] = { ...merged[locale], ...catalog };
    }
  }
  return merged;
}
