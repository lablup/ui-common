/**
 * ui-common's catalog for one locale, loaded on demand. Each translation is
 * its own module behind a dynamic import, so an application ships the locale
 * its user sees instead of all of them (`uiCommonMessages` holds every one).
 *
 *   const messages = await loadUiCommonMessages("ko-KR");
 *   <InternationalizationProvider locale="ko-KR" messages={messages} />
 */
import type { Catalog, MessagesByLocale } from "@astryxdesign/core/i18n";

import { uiCommonCatalog } from "./catalog";
import { localeOfPath } from "./localeFiles";

const loaders = new Map<string, () => Promise<Catalog>>(
  Object.entries(
    import.meta.glob<Catalog>("./locales/*.json", { import: "default" }),
  ).map(([path, load]) => [localeOfPath(path), load]),
);

/** Every locale ui-common has strings for: `en` (in code) and each file. */
const LOCALES = ["en", ...loaders.keys()];

function maximize(tag: string): Intl.Locale | undefined {
  try {
    return new Intl.Locale(tag).maximize();
  } catch {
    return undefined;
  }
}

/**
 * The ui-common locale that serves `locale`, or `"en"` when none does.
 *
 * Matches the locale itself, ignoring case and `_` for `-`, then each parent
 * (`de-DE-x-foo`, `de-DE`, `de`). Failing that, a locale of the same language
 * and script: the one with the same region, else the language's own default
 * region, else the first. So `ko` resolves to `ko-KR`, `pt` to `pt-BR`,
 * `zh-Hant` and `zh-HK` to `zh-TW`, and `sw` to `en`.
 */
export function resolveUiCommonLocale(locale: string): string {
  const requested = locale.trim().replace(/_/g, "-");
  const byLowerCase = new Map(LOCALES.map((name) => [name.toLowerCase(), name]));

  const parts = requested.split("-");
  for (let i = parts.length; i > 0; i--) {
    const match = byLowerCase.get(parts.slice(0, i).join("-").toLowerCase());
    if (match) return match;
  }

  const wanted = maximize(requested);
  if (!wanted) return "en";
  const sameScript = LOCALES.filter((name) => {
    const candidate = maximize(name);
    return (
      candidate?.language === wanted.language && candidate.script === wanted.script
    );
  });
  const regionOf = (name: string) => maximize(name)?.region;
  const defaultRegion = maximize(`${wanted.language}-${wanted.script}`)?.region;
  return (
    sameScript.find((name) => regionOf(name) === wanted.region) ??
    sameScript.find((name) => regionOf(name) === defaultRegion) ??
    sameScript[0] ??
    "en"
  );
}

/**
 * Load ui-common's catalog for `locale`, in the shape Astryx's
 * `InternationalizationProvider` takes as `messages`. The catalog is keyed by
 * the locale it resolved to (`resolveUiCommonLocale`) and by `locale` itself,
 * so a provider given either name finds it. A locale ui-common has no
 * translation for gets English, under `en`, with nothing to load.
 */
export async function loadUiCommonMessages(locale: string): Promise<MessagesByLocale> {
  const resolved = resolveUiCommonLocale(locale);
  const load = loaders.get(resolved);
  if (!load) return { en: uiCommonCatalog };
  const catalog = await load();
  return { [resolved]: catalog, [locale]: catalog };
}
