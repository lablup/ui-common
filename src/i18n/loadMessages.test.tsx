import { readdirSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import { describe, expect, it } from "vitest";

import { DataGrid } from "../components/DataGrid";
import { uiCommonCatalog } from "./catalog";
import { loadUiCommonMessages, resolveUiCommonLocale } from "./loadMessages";
import { mergeMessages } from "./mergeMessages";
import { uiCommonMessages } from "./messages";

const FILE_LOCALES = readdirSync(join(__dirname, "locales"))
  .filter((file) => file.endsWith(".json"))
  .map((file) => file.replace(/\.json$/, ""));

describe("loadUiCommonMessages", () => {
  it.each(FILE_LOCALES)("loads %s, equal to the eager catalog's", async (locale) => {
    expect(resolveUiCommonLocale(locale)).toBe(locale);
    expect(await loadUiCommonMessages(locale)).toEqual({
      [locale]: uiCommonMessages[locale],
    });
  });

  it("serves English from code, with nothing to load", async () => {
    expect(await loadUiCommonMessages("en")).toEqual({ en: uiCommonCatalog });
    expect(await loadUiCommonMessages("en-GB")).toEqual({ en: uiCommonCatalog });
  });

  it("falls back to English for a locale it has no translation for", async () => {
    expect(resolveUiCommonLocale("sw-KE")).toBe("en");
    expect(resolveUiCommonLocale("not a locale")).toBe("en");
    expect(await loadUiCommonMessages("sw-KE")).toEqual({ en: uiCommonCatalog });
  });

  it("keys the catalog by the requested name too", async () => {
    const messages = await loadUiCommonMessages("ko");
    expect(Object.keys(messages).sort()).toEqual(["ko", "ko-KR"]);
    expect(messages.ko).toBe(messages["ko-KR"]);
  });

  it("loads, across all locales, exactly the eager catalog", async () => {
    const loaded = mergeMessages(
      ...(await Promise.all(["en", ...FILE_LOCALES].map(loadUiCommonMessages))),
    );
    expect(loaded).toEqual(uiCommonMessages);
  });

  it("feeds Astryx's provider", async () => {
    render(
      <InternationalizationProvider
        locale="ko"
        messages={await loadUiCommonMessages("ko")}
      >
        <DataGrid<{ id: string }> idKey="id" columns={[]} data={[]} />
      </InternationalizationProvider>,
    );
    expect(screen.getByText("표시할 데이터가 없습니다")).toBeInTheDocument();
  });
});

describe("resolveUiCommonLocale", () => {
  it.each([
    ["ko", "ko-KR"],
    ["ko-kr", "ko-KR"],
    ["ko_KR", "ko-KR"],
    ["ja", "ja-JP"],
    ["pt", "pt-BR"],
    ["pt-PT", "pt-PT"],
    ["de-AT", "de-DE"],
    ["de-DE-u-co-phonebk", "de-DE"],
    ["zh", "zh-CN"],
    ["zh-Hans", "zh-CN"],
    ["zh-Hant", "zh-TW"],
    ["zh-HK", "zh-TW"],
    ["en-US", "en"],
  ])("resolves %s to %s", (requested, resolved) => {
    expect(resolveUiCommonLocale(requested)).toBe(resolved);
  });
});
