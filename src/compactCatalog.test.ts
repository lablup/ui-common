/**
 * The build drops translator descriptions from the translation modules the
 * JS imports (`scripts/compact-catalog.mjs`, wired in `vite.config.ts`).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { compactCatalog, TRANSLATION_CATALOG } from "../scripts/compact-catalog.mjs";

describe("compactCatalog", () => {
  it("keeps every key and message, and drops the descriptions", () => {
    const source = readFileSync(join(__dirname, "i18n/locales/ko-KR.json"), "utf8");
    const full = JSON.parse(source) as Record<string, Record<string, unknown>>;
    const compact = JSON.parse(compactCatalog(source)) as typeof full;

    expect(Object.keys(compact)).toEqual(Object.keys(full));
    for (const [key, entry] of Object.entries(full)) {
      const { description: _description, ...rest } = entry;
      expect(compact[key]).toEqual(rest);
    }
    expect(compactCatalog(source).length).toBeLessThan(source.length / 2);
  });

  it("matches the translation catalogs and nothing else", () => {
    expect(TRANSLATION_CATALOG.test("/repo/src/i18n/locales/ko-KR.json")).toBe(true);
    expect(
      TRANSLATION_CATALOG.test(
        "/repo/node_modules/@astryxdesign/core/locales/ko-KR.json",
      ),
    ).toBe(false);
    expect(TRANSLATION_CATALOG.test("/repo/src/i18n/catalog.ts")).toBe(false);
  });
});
