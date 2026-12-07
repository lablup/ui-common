/**
 * `@lablup/ui-common/Tooltip`: Astryx's Tooltip subpath, with `Tooltip` and
 * `useTooltip` replaced by ui-common's, whose bubble content takes the
 * inverted surface's token side. Astryx's is excluded (exports.exclude.json).
 */
export * from "@astryxdesign/core/Tooltip";
export { Tooltip, useTooltip } from "./Tooltip";
export type { TooltipOptions, TooltipProps, TooltipReturn } from "./Tooltip";
