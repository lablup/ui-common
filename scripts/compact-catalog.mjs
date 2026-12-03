/**
 * The run-time form of a translation catalog, for the build.
 *
 * Each entry of `src/i18n/locales/<locale>.json` carries the English
 * `description` its translator works from. Nothing reads it at run time, and
 * it is about half of each file, so the JS modules the build emits for the
 * translations (`uiCommonMessages`, `loadUiCommonMessages`) leave it out.
 * The sources keep it, and so do the `ui-common-locales/*.json` files the
 * package ships, as Astryx's `locales/*.json` keep theirs.
 */

/** Matches the module id of a translation catalog under `src/i18n/locales/`. */
export const TRANSLATION_CATALOG = /\/src\/i18n\/locales\/[^/]+\.json$/;

/** `json` with every entry's `description` removed, as compact JSON. */
export function compactCatalog(json) {
  const catalog = JSON.parse(json);
  return JSON.stringify(
    Object.fromEntries(
      Object.entries(catalog).map(([key, entry]) => {
        const rest = { ...entry };
        delete rest.description;
        return [key, rest];
      }),
    ),
  );
}
