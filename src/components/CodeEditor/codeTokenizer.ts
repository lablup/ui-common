/**
 * Tokenizers for the languages Astryx ships as values
 * (`@astryxdesign/core/CodeBlock/languages/*`) instead of built-in names.
 * Lab's `CodeEditor` takes a language by name only, so ui-common's resolves
 * these from `language` and passes them as its `tokenizer`.
 */
import {
  tokenize,
  type CodeLanguage,
  type TokenLine,
} from "@astryxdesign/core/CodeBlock";
import { dockerfile } from "@astryxdesign/core/CodeBlock/languages/dockerfile";
import { graphql } from "@astryxdesign/core/CodeBlock/languages/graphql";
import { java } from "@astryxdesign/core/CodeBlock/languages/java";
import { lua } from "@astryxdesign/core/CodeBlock/languages/lua";
import { objectiveC } from "@astryxdesign/core/CodeBlock/languages/objective-c";
import { powershell } from "@astryxdesign/core/CodeBlock/languages/powershell";
import { ruby } from "@astryxdesign/core/CodeBlock/languages/ruby";
import { thrift } from "@astryxdesign/core/CodeBlock/languages/thrift";
import { toml } from "@astryxdesign/core/CodeBlock/languages/toml";

export type CodeTokenizer = (code: string, language: string) => TokenLine[];

/** Every language value Astryx ships. `codeTokenizer.test.ts` checks the list on a bump. */
export const LANGUAGE_VALUES: ReadonlyArray<CodeLanguage> = [
  dockerfile,
  graphql,
  java,
  lua,
  objectiveC,
  powershell,
  ruby,
  thrift,
  toml,
];

// One function per language value: CodeEditor highlights again whenever the
// identity of `tokenizer` changes.
const TOKENIZERS = new Map<string, CodeTokenizer>(
  LANGUAGE_VALUES.flatMap((language) => {
    const tokenizer: CodeTokenizer = (code) => tokenize(code, language);
    return language.identifiers.map((id) => [id, tokenizer] as const);
  }),
);

/** The tokenizer of a language Astryx has no built-in name for, by any of its identifiers. */
export function codeTokenizerFor(language: string): CodeTokenizer | undefined {
  return TOKENIZERS.get(language);
}
