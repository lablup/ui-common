/**
 * Tooltip and useTooltip, Astryx's with one change: the bubble is always a
 * dark surface, and its content renders inside `MediaTheme mode="dark"`, as
 * Toast's inverted card does. Astryx inverts the bubble with the page (light
 * on a dark page) and leaves the tokens inside it on the page's side, so
 * content that reads a token itself (a code box, an icon, a ghost button, a
 * link) came out dark-on-dark. A theme styles that content through `onDark`.
 * The API is Astryx's, unchanged.
 */
import { useCallback, type ReactNode } from "react";
import {
  Tooltip as AstryxTooltip,
  useTooltip as useAstryxTooltip,
  type TooltipOptions,
  type TooltipProps,
  type TooltipReturn,
} from "@astryxdesign/core/Tooltip";
import { MediaTheme } from "@astryxdesign/core/theme";

import "./Tooltip.css";

export type { TooltipOptions, TooltipProps, TooltipReturn };

function onBubble(content: ReactNode): ReactNode {
  return content == null ? (
    content
  ) : (
    // The host marks the bubble for Tooltip.css, which keeps it dark.
    <span className="uic-tooltip__content">
      <MediaTheme mode="dark">{content}</MediaTheme>
    </span>
  );
}

export function Tooltip({ content, ...rest }: TooltipProps) {
  return <AstryxTooltip {...rest} content={onBubble(content)} />;
}

Tooltip.displayName = "Tooltip";

export function useTooltip(options?: TooltipOptions): TooltipReturn {
  const tooltip = useAstryxTooltip(options);
  const { renderTooltip: renderAstryxTooltip } = tooltip;
  const renderTooltip = useCallback<TooltipReturn["renderTooltip"]>(
    (children, props) => renderAstryxTooltip(onBubble(children), props),
    [renderAstryxTooltip],
  );
  return { ...tooltip, renderTooltip };
}
