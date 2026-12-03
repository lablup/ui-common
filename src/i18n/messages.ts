/**
 * ui-common's catalog for every locale it ships, as one `MessagesByLocale`.
 *
 * English is the code catalog. Every other locale is the matching
 * `./locales/<locale>.json` file, picked up automatically: adding a
 * translation needs no code change.
 *
 * Importing `uiCommonMessages` bundles every translation. An application that
 * shows one locale at a time loads it with `loadUiCommonMessages` instead.
 */
import type { Catalog, MessagesByLocale } from "@astryxdesign/core/i18n";

import { uiCommonCatalog } from "./catalog";
import { localeOfPath } from "./localeFiles";

const translations = import.meta.glob<Catalog>("./locales/*.json", {
  eager: true,
  import: "default",
});

export const uiCommonMessages: MessagesByLocale = {
  en: uiCommonCatalog,
  ...Object.fromEntries(
    Object.entries(translations).map(([path, catalog]) => [
      localeOfPath(path),
      catalog,
    ]),
  ),
};
