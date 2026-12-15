import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { LANGUAGE_VALUES, codeTokenizerFor } from "./codeTokenizer";

const ROOT = join(__dirname, "..", "..", "..");

describe("codeTokenizerFor", () => {
  it("returns one tokenizer per language value, under each of its identifiers", () => {
    expect(codeTokenizerFor("toml")).toBe(codeTokenizerFor("toml"));
    expect(codeTokenizerFor("graphql")).toBe(codeTokenizerFor("gql"));
    expect(codeTokenizerFor("dockerfile")).toBe(codeTokenizerFor("docker"));
    expect(codeTokenizerFor("toml")).not.toBe(codeTokenizerFor("graphql"));
  });

  it("tokenizes the language", () => {
    const lines = codeTokenizerFor("toml")?.(
      '[server]\nport = 8080\nname = "a"',
      "toml",
    );
    expect(lines).toHaveLength(3);
    expect(lines?.flat().some((token) => token.type !== "plain")).toBe(true);
  });

  it("returns none for a built-in name or an unknown one", () => {
    expect(codeTokenizerFor("json")).toBeUndefined();
    expect(codeTokenizerFor("python")).toBeUndefined();
    expect(codeTokenizerFor("no-such-language")).toBeUndefined();
  });

  it("covers every language value Astryx ships", () => {
    const pkg = JSON.parse(
      readFileSync(join(ROOT, "node_modules/@astryxdesign/core/package.json"), "utf8"),
    ) as { exports: Record<string, unknown> };
    const shipped = Object.keys(pkg.exports)
      .filter((key) => key.startsWith("./CodeBlock/languages/"))
      .map((key) => key.slice("./CodeBlock/languages/".length))
      .sort();
    expect(LANGUAGE_VALUES.map((language) => language.name).sort()).toEqual(shipped);
    for (const language of LANGUAGE_VALUES) {
      for (const id of language.identifiers)
        expect(codeTokenizerFor(id), id).toBeDefined();
    }
  });
});
