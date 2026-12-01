// Copyright (c) Meta Platforms, Inc. and affiliates.
// Modifications copyright (c) Lablup Inc.
//
// Forked from @astryxdesign/lab 0.7.17-canary.g4493a3c, src/Tour/TourStep.tsx
// (MIT; see NOTICE). Provenance and the drift guard: src/forks/provenance.json.

"use client";

/**
 * TourStep, ui-common's copy of Astryx lab's, with one fix applied (not yet
 * upstream): the highlight overlay is promoted into the top layer exactly
 * once and never hidden and re-shown. Top-layer order is promotion order, so
 * the re-promotion React StrictMode's double-invoked effect caused moved the
 * overlay ABOVE the callout and painted the spotlight dim over it. Detaching
 * the node takes it out of the top layer, so no cleanup is needed.
 *
 * `Tour`, `TourContext` and `useTour` are forked unchanged with it, since the
 * step reads the controller's context. Everything else is upstream's. Its
 * style namespace is Astryx's compiled output (src/forks/compiled.ts). Lab
 * reads two things from `@astryxdesign/core/internal/touch`, core's entry
 * for its own packages: the end-of-tour focus return, which here is
 * ../focusReturn.ts (upstream's helper less its focus-ring rule), and
 * `useInteractionModalityTracking`, which only feeds that rule and is left
 * out.
 *
 * Delete this fork, and its exports.exclude.json entry, once lab ships the
 * fix (CONTRIBUTING, "Forks of Astryx components").
 */

/*
 * Upstream's file notes, kept:
 *
 * One step of a Tour. It draws a highlight ring over its target and a
 * non-modal callout anchored to that ring. The target gets no trigger
 * wiring, and its own styles are never changed. Escape ends the tour through
 * the shared layer dismissal stack. The ring and the callout open in the top
 * layer in place, so they keep the consumer's theme tokens.
 */

import {
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import * as stylex from "@stylexjs/stylex";
import {
  LayerDepthProvider,
  useLayer,
  useLayerDismissal,
  type LayerAlignment,
  type LayerPlacement,
} from "@astryxdesign/core/Layer";
import { Button } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Icon } from "@astryxdesign/core/Icon";
import { Text } from "@astryxdesign/core/Text";
import { focusOutlineStyles } from "@astryxdesign/core/utils";
import { Heading } from "@astryxdesign/core/Heading";
import { VStack, HStack } from "@astryxdesign/core/Layout";
import { spacingVars } from "@astryxdesign/core/theme/tokens.stylex";

import { compiledStyles } from "../compiled";
import { prepareFocusReturnOnRemoval } from "../focusReturn";
import * as compiled from "./TourStep.styles";
import { TourContext } from "./TourContext";

// Client-only layout effect (SSR renders no overlay, so this only runs on the
// client). Kept local since core does not export its isomorphic variant.
const useClientLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Gap between the target's edge and the highlight ring, in px.
const HIGHLIGHT_PADDING = 4;

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
  radius: string;
}

// @astryxdesign/lab dist/Tour/TourStep.js `styles`.
const styles = compiledStyles(compiled.styles);

// Upstream's `overlayRoot`/`overlayInteractive`, `highlight`/`cutout`/`hidden`
// and `content` styles, which its compiler folded into these class lists
// (dist/Tour/TourStep.js).
const OVERLAY_CLASS_NAME = {
  coachmark:
    "xixxii4 x10a8y8t xh8yej3 x5yr21d x1ghz6dp x1717udv xc342km xng3xce xjbqb8w x1rea2x4 x47corl",
  backdrop:
    "xixxii4 x10a8y8t xh8yej3 x5yr21d x1ghz6dp x1717udv xc342km xng3xce xjbqb8w x1rea2x4 x67bb7w",
};
function highlightClassName(hasBackdrop: boolean, isHidden: boolean): string {
  if (hasBackdrop) {
    return isHidden
      ? "x10l6tqk x47corl x1gfj591 xuedmi6 xlr8y92 xefcaua xg01cxk"
      : "x10l6tqk x47corl x1gfj591 xuedmi6 xlr8y92 xefcaua";
  }
  return isHidden
    ? "x10l6tqk x47corl xr5mita x1gfj591 xuedmi6 xlr8y92 xg01cxk"
    : "x10l6tqk x47corl xr5mita x1gfj591 xuedmi6 xlr8y92";
}
const CONTENT_CLASS_NAME = "x78zum5 xdt5ytf xjcht0a x1va8c73";

const calloutGapStyles = {
  below: styles.calloutGapBelow,
  above: styles.calloutGapAbove,
  start: styles.calloutGapStart,
  end: styles.calloutGapEnd,
} as const;

/**
 * The highlight overlay: a top-layer box sized to the target, plus an optional
 * spotlight-cutout dim. Rendered inline (not portaled) so it stays inside the
 * consumer's Theme subtree and inherits theme tokens — the popover API promotes
 * it into the top layer in place. Rendered before the callout so the callout
 * promotes on top of it; promoted once (never re-promoted) so that ordering
 * holds across re-measures.
 */
function TourHighlight({
  rect,
  hasBackdrop,
  onBackdropClick,
  highlightRef,
}: {
  rect: TargetRect | null;
  hasBackdrop: boolean;
  onBackdropClick: () => void;
  highlightRef: (node: HTMLDivElement | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useClientLayoutEffect(() => {
    const el = ref.current;
    if (el == null || typeof el.showPopover !== "function") {
      return;
    }
    // ui-common: promote exactly once, and never hide-then-reshow: top-layer
    // order is promotion order, so a re-promotion (React StrictMode's dev
    // double-invoke of this effect) would move the overlay ABOVE the callout
    // and paint the spotlight dim over it. Detaching the node drops it from
    // the top layer.
    if (!el.matches(":popover-open")) {
      el.showPopover();
    }
  }, []);

  return (
    <div
      ref={ref}
      popover="manual"
      data-testid={hasBackdrop ? "tour-backdrop" : undefined}
      aria-hidden="true"
      onClick={hasBackdrop ? onBackdropClick : undefined}
      className={
        hasBackdrop ? OVERLAY_CLASS_NAME.backdrop : OVERLAY_CLASS_NAME.coachmark
      }
    >
      <div
        ref={highlightRef}
        data-testid="tour-highlight"
        className={highlightClassName(hasBackdrop, rect == null)}
        style={
          rect != null
            ? {
                top: rect.top - HIGHLIGHT_PADDING,
                left: rect.left - HIGHLIGHT_PADDING,
                width: rect.width + HIGHLIGHT_PADDING * 2,
                height: rect.height + HIGHLIGHT_PADDING * 2,
                borderRadius: rect.radius,
              }
            : undefined
        }
      />
    </div>
  );
}

export interface TourStepProps {
  /**
   * Ref to the element this step points at: any element, such as a button, a
   * card, a table cell or a chart region. The callout sits beside it. The
   * target keeps its own behavior: without a backdrop, pressing it does not
   * end the tour, and keyboard focus can reach it while the step shows.
   * Accepts a ref to any HTMLElement subtype (e.g.
   * `useRef<HTMLDivElement>(null)`).
   */
  targetRef: React.RefObject<HTMLElement | null>;
  /** Step heading. */
  heading: ReactNode;
  /** Step body content. */
  children?: ReactNode;
  /**
   * Which side of the target the callout sits on.
   * @default 'below'
   */
  placement?: LayerPlacement;
  /**
   * How the callout aligns along the placement side — e.g. with `placement="below"`,
   * `start` left-aligns it under the target, `center` centers it, `end` right-aligns it.
   * @default 'start'
   */
  alignment?: LayerAlignment;
  /** Test id applied to the callout content. */
  "data-testid"?: string;
}

/**
 * A single spotlight step within a `<Tour>`. Renders its callout only while
 * active.
 *
 * @example
 * ```
 * <TourStep targetRef={saveRef} heading="Save your work">
 *   Changes save automatically.
 * </TourStep>
 * ```
 */
export function TourStep({
  targetRef,
  heading,
  children,
  placement = "below",
  alignment = "start",
  "data-testid": testId,
}: TourStepProps) {
  const tour = useContext(TourContext);
  const id = useId();
  const headingId = useId();
  const isActiveStep = tour != null && tour.activeStepId === id;
  const regionRef = useRef<HTMLElement | null>(null);
  // Prepared when the callout mounts, since the layer mounts its content
  // after the step's first commit. Kept on unmount: the cleanup that returns
  // focus runs after the callout leaves the DOM.
  const returnFocusOnRemovalRef = useRef<((opener: Element | null) => void) | null>(
    null,
  );
  // ui-common: upstream also tracks the last input's modality here, for the
  // focus ring of the return (see the header).
  const setRegion = useCallback((node: HTMLElement | null) => {
    regionRef.current = node;
    if (node != null) {
      returnFocusOnRemovalRef.current = prepareFocusReturnOnRemoval(node);
    }
  }, []);

  // A non-modal anchored layer with no light dismiss. Without a backdrop, a
  // press on the page or the target leaves the tour running. The backdrop owns
  // the press that ends a dimmed tour.
  const layer = useLayer({ mode: "context" });
  const { ref: anchorLayerTo, show: showLayer, hide: hideLayer } = layer;
  const layerId = layer.id;

  // Whether any step of the tour is active after the latest commit. The
  // passive cleanup below runs after this layout effect, so it can tell a
  // step change from the end of the tour.
  const isTourRunningRef = useRef(false);
  const getOpener = tour?.getOpener;
  const isTourRunning = tour?.activeStepId != null;
  // An unmounted tour is not running: an app that removes Tour from
  // onDismiss still gets the focus return.
  useClientLayoutEffect(() => {
    isTourRunningRef.current = isTourRunning;
    return () => {
      isTourRunningRef.current = false;
    };
  }, [isTourRunning]);

  // The active target's viewport box, tracked so the highlight overlay can sit
  // exactly over it. null until measured (or when inactive).
  const [rect, setRect] = useState<TargetRect | null>(null);

  // Register with the controller on mount so the tour learns this step (and
  // its position among siblings). Unregister on unmount.
  useEffect(() => {
    if (tour == null) {
      return;
    }
    return tour.registerStep(id);
  }, [tour, id]);

  // Track the target's box while this step is active. Re-measure on
  // scroll/resize so the highlight stays glued to the target.
  useEffect(() => {
    const el = targetRef.current;
    if (el == null || !isActiveStep) {
      setRect(null);
      return;
    }
    const measure = () => {
      const box = el.getBoundingClientRect();
      setRect({
        top: box.top,
        left: box.left,
        width: box.width,
        height: box.height,
        radius: getComputedStyle(el).borderRadius || "0px",
      });
    };
    measure();
    window.addEventListener("scroll", measure, true);
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure, true);
      window.removeEventListener("resize", measure);
      setRect(null);
    };
  }, [targetRef, isActiveStep]);

  // The callout anchors to the highlight box, not to the target. The box is
  // placed from the target's measured rect, so a press that scales the
  // target does not move the callout. The target gets no anchor name, no
  // trigger ARIA and no press handler.
  const setHighlight = useCallback(
    (node: HTMLDivElement | null) => {
      anchorLayerTo(node);
    },
    [anchorLayerTo],
  );

  // Shows the callout after the highlight overlay promotes itself, so the
  // callout stays above the highlight in the top layer.
  useEffect(() => {
    if (!isActiveStep) {
      return;
    }
    showLayer();
    // Focus moves to the step region, so assistive technology reads the new
    // step. The popover opens through the layer's own scheduling, so focus
    // waits one frame.
    const frame = requestAnimationFrame(() => {
      regionRef.current?.focus({ preventScroll: true });
    });
    const target = targetRef.current;
    return () => {
      cancelAnimationFrame(frame);
      hideLayer();
      if (isTourRunningRef.current) {
        return;
      }
      // Focus returns only when the callout's removal lost it. It goes to
      // the target when the target is in the tab order. Otherwise it goes to
      // the element that had focus when the tour started.
      returnFocusOnRemovalRef.current?.(
        target != null && target.tabIndex >= 0 ? target : (getOpener?.() ?? null),
      );
    };
  }, [isActiveStep, targetRef, showLayer, hideLayer, getOpener]);

  const onDismiss = tour?.onDismiss;
  useLayerDismissal({
    isActive: isActiveStep,
    onDismiss: () => onDismiss?.("escape"),
    getContainer: () =>
      regionRef.current?.ownerDocument.getElementById(layerId) ?? null,
  });

  // Outside a <Tour>, or when this isn't the active step, render nothing.
  if (tour == null || !isActiveStep || onDismiss == null) {
    return null;
  }

  const {
    activeStepIndex,
    stepCount,
    isStepCountShown,
    hasBackdrop,
    onNext,
    onPrevious,
  } = tour;

  const isFirstStep = activeStepIndex <= 0;
  const isLastStep = stepCount > 0 && activeStepIndex === stepCount - 1;

  const content = (
    <section
      ref={setRegion}
      aria-labelledby={headingId}
      tabIndex={-1}
      {...stylex.props(styles.surface, focusOutlineStyles.focusVisible)}
      data-testid={testId}
    >
      <div className={CONTENT_CLASS_NAME}>
        <VStack gap={1}>
          <HStack gap={2} xstyle={styles.header}>
            <Heading level={4} id={headingId}>
              {heading}
            </Heading>
            <IconButton
              variant="ghost"
              size="sm"
              label="Close tour"
              icon={<Icon icon="close" size="sm" />}
              onClick={() => onDismiss("close")}
            />
          </HStack>
          {children != null && <Text type="body">{children}</Text>}
        </VStack>
        <HStack gap={2} xstyle={styles.footer}>
          {isStepCountShown && stepCount > 0 ? (
            <Text type="supporting" color="secondary">
              {`${activeStepIndex + 1} of ${stepCount}`}
            </Text>
          ) : (
            <span />
          )}
          <HStack gap={2}>
            {!isFirstStep && (
              <Button variant="ghost" size="sm" label="Back" onClick={onPrevious} />
            )}
            <Button
              variant="primary"
              size="sm"
              label={isLastStep ? "Done" : "Next"}
              onClick={onNext}
            />
          </HStack>
        </HStack>
      </div>
    </section>
  );

  return (
    <>
      {/* Rendered before the callout so the callout promotes above it in the
          top layer (callout > highlight > page). */}
      <TourHighlight
        rect={rect}
        hasBackdrop={hasBackdrop}
        onBackdropClick={() => onDismiss("backdrop")}
        highlightRef={setHighlight}
      />
      {layer.render(<LayerDepthProvider>{content}</LayerDepthProvider>, {
        placement,
        alignment,
        offset: spacingVars["--spacing-1"],
        // Push the callout clear of the highlight ring so the ring is never
        // covered (placement-aware; adds to the layer's anchor offset).
        xstyle: calloutGapStyles[placement],
      })}
    </>
  );
}

TourStep.displayName = "TourStep";
