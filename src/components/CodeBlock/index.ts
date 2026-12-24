/**
 * `@lablup/ui-common/CodeBlock`: Astryx's CodeBlock subpath, with `CodeBlock`
 * replaced by ui-common's, whose copy button also works on a page served over
 * http. Astryx's is excluded (exports.exclude.json).
 */
export * from "@astryxdesign/core/CodeBlock";
export { CodeBlock } from "./CodeBlock";
export type { CodeBlockProps } from "./CodeBlock";
