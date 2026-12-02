/**
 * Tooltip and useTooltip, Astryx's with one change: the content of the
 * inverted bubble renders inside `MediaTheme`, as Toast's inverted card does.
 * Astryx paints the bubble's own background and text colour but leaves the
 * tokens inside it on the page's side, so content that reads a token itself
 * (a code box, an icon, a ghost button, a link) came out dark-on-dark.
 * The API is Astryx's, unchanged.
 *
 * Astryx mounts a closed tooltip's content too, and `mode="auto"` measures
 * the painted bubble on every render, so only a shown bubble measures. A
 * closed one keeps the side it last showed on (through its exit animation
 * and into its next open), or before its first open the side opposite the
 * page's.
 */
import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import {
  Tooltip as AstryxTooltip,
  useTooltip as useAstryxTooltip,
  type TooltipOptions,
  type TooltipProps,
  type TooltipReturn,
} from "@astryxdesign/core/Tooltip";
import { MediaTheme, useTheme, type MediaThemeMode } from "@astryxdesign/core/theme";

import "./Tooltip.css";

export type { TooltipOptions, TooltipProps, TooltipReturn };

type Side = Exclude<MediaThemeMode, "auto">;
type PageMode = "light" | "dark";

interface BubbleState {
  isShown: boolean;
  /** The side the bubble last showed on, and the page mode it was measured in. */
  closedSide: { side: Side; pageMode: PageMode } | null;
  hostRef: RefObject<HTMLSpanElement | null>;
}

function readSide(host: HTMLSpanElement | null): Side | null {
  const media = host?.firstElementChild;
  if (media == null) return null;
  const side = media.getAttribute("data-astryx-media");
  return side === "dark" || side === "light" ? side : "off";
}

/** Whether the bubble is shown, from Astryx's show and hide reports. */
function useBubbleState(isOpen: boolean | undefined) {
  const { mode: pageMode } = useTheme();
  const hostRef = useRef<HTMLSpanElement>(null);
  const [isShown, setShown] = useState(false);
  const [closedSide, setClosedSide] = useState<BubbleState["closedSide"]>(null);
  const show = useCallback(() => setShown(true), []);
  const hide = useCallback(() => {
    // Read before the re-render that ends the measurement.
    const side = readSide(hostRef.current);
    if (side != null) setClosedSide({ side, pageMode });
    setShown(false);
  }, [pageMode]);
  // Held closed, a focus that would open it still reports a show.
  const isBubbleShown = isOpen !== false && isShown;
  const state = useMemo<BubbleState>(
    () => ({ isShown: isBubbleShown, closedSide, hostRef }),
    [isBubbleShown, closedSide],
  );
  return { state, show, hide };
}

function Bubble({ state, children }: { state: BubbleState; children: ReactNode }) {
  const { mode: pageMode } = useTheme();
  const { isShown, closedSide, hostRef } = state;
  const guess: Side = pageMode === "dark" ? "light" : "dark";
  const side = closedSide?.pageMode === pageMode ? closedSide.side : guess;
  return (
    <span ref={hostRef} className="uic-tooltip__content">
      <MediaTheme
        mode={isShown ? "auto" : side}
        fallback={side === "off" ? guess : side}
      >
        {children}
      </MediaTheme>
    </span>
  );
}

function onBubble(content: ReactNode, state: BubbleState): ReactNode {
  return content == null ? content : <Bubble state={state}>{content}</Bubble>;
}

export function Tooltip({ content, onOpenChange, isOpen, ...rest }: TooltipProps) {
  const { state, show, hide } = useBubbleState(isOpen);
  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (next) show();
      else hide();
      onOpenChange?.(next);
    },
    [show, hide, onOpenChange],
  );
  return (
    <AstryxTooltip
      {...rest}
      isOpen={isOpen}
      onOpenChange={handleOpenChange}
      content={onBubble(content, state)}
    />
  );
}

Tooltip.displayName = "Tooltip";

export function useTooltip(options: TooltipOptions = {}): TooltipReturn {
  const { onShow, onHide } = options;
  const { state, show, hide } = useBubbleState(options.isOpen);
  const handleShow = useCallback(() => {
    show();
    onShow?.();
  }, [show, onShow]);
  const handleHide = useCallback(() => {
    hide();
    onHide?.();
  }, [hide, onHide]);
  const tooltip = useAstryxTooltip({
    ...options,
    onShow: handleShow,
    onHide: handleHide,
  });
  const { renderTooltip: renderAstryxTooltip } = tooltip;
  const renderTooltip = useCallback<TooltipReturn["renderTooltip"]>(
    (children, props) => renderAstryxTooltip(onBubble(children, state), props),
    [renderAstryxTooltip, state],
  );
  return { ...tooltip, renderTooltip };
}
