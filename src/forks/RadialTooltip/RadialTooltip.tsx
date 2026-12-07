// Copyright (c) Meta Platforms, Inc. and affiliates.
// Modifications copyright (c) Lablup Inc.
//
// Forked from @astryxdesign/lab 0.7.17-canary.g4493a3c, src/Radial/RadialTooltip.tsx
// (MIT; see NOTICE). Provenance and the drift guard: src/forks/provenance.json.

/**
 * RadialTooltip, ui-common's copy of Astryx lab's, with the change the
 * ChartTooltip fork makes: the floating card is ui-common's dark
 * `ChartTooltipSurface`, not lab's light popover card (#199). `render`'s
 * output goes inside it; a `ChartTooltipSurface` returned from `render` paints
 * no box inside the card, and a card whose content renders nothing is hidden.
 * The default content (no `render`) is the label as the title, then the value
 * and, for a pie or donut, the share.
 *
 * Hit testing, highlight, touch handling and positioning are upstream's.
 * Lab's `useRadialInteractive` is not exported, so the fork reads
 * `interactive` from the context object `useRadial` returns, which is the
 * same value RadialChart provides. The default rows' names are ui-common
 * catalog strings, overridable with `valueLabel` and `shareLabel`.
 *
 * Delete this fork with the ChartTooltip one (CONTRIBUTING, "Forks of Astryx
 * components").
 */

/*
 * Upstream's file notes, kept:
 *
 * @file RadialTooltip.tsx
 * @output Hover tooltip for radial charts (pie/donut/spider)
 * @position Child of RadialChart; reads geometry from radial context
 *
 * Uses the Astryx Layer system for top-layer rendering.
 * Hit-tests pointer position against slices (pie/donut) or axis proximity (spider).
 * Portals the popover div outside the SVG into the chart container.
 */

"use client";

import { useState, useCallback, useLayoutEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useLayer } from "@astryxdesign/core/Layer";
import { useRadial } from "@astryxdesign/lab";

import { useUicTranslator } from "../../i18n/useUicTranslator";

import { ChartTooltipSurface } from "../../components/ChartTooltip";
import { ChartTooltipCard } from "../../components/ChartTooltip/ChartTooltipCard";

export interface RadialTooltipDatum {
  /** The slice key or axis name */
  label: string;
  /** The numeric value */
  value: number;
  /** For pie/donut: the percentage of total */
  percentage?: number;
  /** Index in the dataset */
  index: number;
}

export interface RadialTooltipProps {
  /**
   * Custom render function for tooltip content.
   * Receives the hovered slice/point info.
   * The output goes inside the dark tooltip surface: return plain content, or
   * a `ChartTooltipSurface` with `title` and `items` for the default layout.
   *
   * @default A `ChartTooltipSurface`: the label as the title, then the value
   *   and the percentage
   */
  render?: (datum: RadialTooltipDatum) => ReactNode;

  /**
   * Whether to highlight the hovered slice by scaling it outward.
   * @default true
   */
  highlight?: boolean;

  /**
   * Highlight offset in pixels (how far the slice pushes out).
   * @default 6
   */
  highlightOffset?: number;

  /**
   * Name of the value row in the default content (no `render`).
   * @default "Value", from ui-common's catalog (`uic.RadialTooltip.value`)
   */
  valueLabel?: string;

  /**
   * Name of a pie or donut's share row in the default content (no `render`).
   * @default "Share", from ui-common's catalog (`uic.RadialTooltip.share`)
   */
  shareLabel?: string;
}

/**
 * Tooltip for radial charts. Detects which slice the pointer is over
 * using polar coordinate math and renders a tooltip in the top layer.
 *
 * @example
 * ```
 * <RadialChart data={data} valueKey="revenue" labelKey="region" height={400}>
 *   <RadialSlice colors={colors} />
 *   <RadialTooltip />
 * </RadialChart>
 * ```
 */
export function RadialTooltip({
  render,
  highlight = true,
  highlightOffset = 6,
  valueLabel,
  shareLabel,
}: RadialTooltipProps) {
  const {
    cx,
    cy,
    radius,
    innerRadius,
    slices,
    mode,
    data,
    axes,
    angleByAxis,
    axisDomains,
    interactive = false,
  } = useRadial() as ReturnType<typeof useRadial> & { interactive?: boolean };
  const t = useUicTranslator();

  const [hoverState, setHoverState] = useState<RadialTooltipDatum | null>(null);
  const [tooltipCoords, setTooltipCoords] = useState({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement | null>(null);
  const portalRef = useRef<HTMLElement | null>(null);
  const active = useRef(false);

  const layer = useLayer({ mode: "fixed" });
  const { hide } = layer;

  // Resolve SVG + portal target from the <g> mount
  const gRef = useCallback((el: SVGGElement | null) => {
    if (el) {
      svgRef.current = el.ownerSVGElement;
      portalRef.current = el.ownerSVGElement?.parentElement ?? null;
    }
  }, []);

  const hitTestPie = useCallback(
    (localX: number, localY: number): RadialTooltipDatum | null => {
      if (!slices || slices.length === 0) {
        return null;
      }

      const dx = localX - cx;
      const dy = localY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > radius || dist < innerRadius) {
        return null;
      }

      let angle = Math.atan2(dy, dx);
      if (angle < -Math.PI / 2) {
        angle += 2 * Math.PI;
      }

      for (let i = 0; i < slices.length; i++) {
        const slice = slices[i]!;
        if (angle >= slice.startAngle && angle <= slice.endAngle) {
          return {
            label: slice.key,
            value: slice.value,
            percentage: slice.percentage,
            index: i,
          };
        }
      }

      return null;
    },
    [slices, cx, cy, radius, innerRadius],
  );

  const hitTestSpider = useCallback(
    (localX: number, localY: number): RadialTooltipDatum | null => {
      if (!axes || !angleByAxis || !axisDomains) {
        return null;
      }

      const dx = localX - cx;
      const dy = localY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > radius + 20) {
        return null;
      }

      const angle = Math.atan2(dy, dx);
      let nearestAxis = axes[0]!;
      let minAngleDist = Infinity;

      for (const [key, axisAngle] of angleByAxis) {
        let diff = Math.abs(angle - axisAngle);
        if (diff > Math.PI) {
          diff = 2 * Math.PI - diff;
        }
        if (diff < minAngleDist) {
          minAngleDist = diff;
          nearestAxis = key;
        }
      }

      if (minAngleDist > Math.PI / axes.length) {
        return null;
      }

      let bestIdx = 0;
      let bestVal = 0;
      for (let i = 0; i < data.length; i++) {
        const v = data[i]![nearestAxis];
        if (typeof v === "number" && v > bestVal) {
          bestVal = v;
          bestIdx = i;
        }
      }

      return {
        label: nearestAxis,
        value: bestVal,
        index: bestIdx,
      };
    },
    [axes, angleByAxis, axisDomains, cx, cy, radius, data],
  );

  const updateTooltip = useCallback(
    (e: React.PointerEvent<SVGCircleElement>) => {
      const svg = svgRef.current;
      if (!svg) {
        return;
      }

      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const ctm = svg.getScreenCTM()?.inverse();
      if (!ctm) {
        return;
      }
      const local = pt.matrixTransform(ctm);

      const hit =
        mode === "pie" ? hitTestPie(local.x, local.y) : hitTestSpider(local.x, local.y);

      if (hit) {
        setHoverState(hit);
        setTooltipCoords({ x: e.clientX + 12, y: e.clientY - 8 });
        layer.show();
      } else {
        setHoverState(null);
        layer.hide();
      }
    },
    [mode, hitTestPie, hitTestSpider, layer],
  );

  // Touch: tap to show, drag to scrub
  const handlePointerDown = useCallback(
    (e: React.PointerEvent<SVGCircleElement>) => {
      if (interactive && e.pointerType !== "mouse") {
        e.preventDefault();
        active.current = true;
        updateTooltip(e);
      }
    },
    [interactive, updateTooltip],
  );

  // Mouse: hover. Touch: drag (only if active).
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<SVGCircleElement>) => {
      if (e.pointerType !== "mouse" && (!interactive || !active.current)) {
        return;
      }
      updateTooltip(e);
    },
    [interactive, updateTooltip],
  );

  // Touch: lift to dismiss
  const handlePointerUp = useCallback(() => {
    if (active.current) {
      active.current = false;
      setHoverState(null);
      hide();
    }
  }, [hide]);

  // Sync the top-layer popover with touch interaction availability.
  useLayoutEffect(() => {
    if (!interactive) {
      handlePointerUp();
    }
  }, [interactive, handlePointerUp]);

  const handlePointerLeave = useCallback(() => {
    if (!active.current) {
      setHoverState(null);
      layer.hide();
    }
  }, [layer]);

  const defaultRender = (d: RadialTooltipDatum) => (
    <ChartTooltipSurface
      title={d.label}
      items={[
        {
          name: valueLabel ?? t("uic.RadialTooltip.value"),
          value: d.value.toLocaleString(),
        },
        ...(d.percentage != null
          ? [
              {
                name: shareLabel ?? t("uic.RadialTooltip.share"),
                value: `${Math.round(d.percentage * 100)}%`,
              },
            ]
          : []),
      ]}
    />
  );

  const highlightSlice =
    highlight && hoverState && mode === "pie" && slices?.[hoverState.index];

  return (
    <>
      <g ref={gRef}>
        {/* Event capture — circle covering the chart area, no pointer capture */}
        <circle
          cx={cx}
          cy={cy}
          r={radius + 10}
          fill="transparent"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
        />

        {/* Highlight: translate hovered slice outward */}
        {highlightSlice && (
          <g
            transform={(() => {
              const midAngle =
                (highlightSlice.startAngle + highlightSlice.endAngle) / 2;
              const tx = Math.cos(midAngle) * highlightOffset;
              const ty = Math.sin(midAngle) * highlightOffset;
              return `translate(${tx},${ty})`;
            })()}
            pointerEvents="none"
            opacity={0.3}
          >
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="var(--color-border-emphasized)"
              strokeWidth={2}
            />
          </g>
        )}
      </g>

      {/* Tooltip in top layer, unpainted — portaled outside SVG */}
      {portalRef.current &&
        createPortal(
          layer.render(
            hoverState ? (
              <ChartTooltipCard>
                {render ? render(hoverState) : defaultRender(hoverState)}
              </ChartTooltipCard>
            ) : null,
            { x: tooltipCoords.x, y: tooltipCoords.y },
          ),
          portalRef.current,
        )}
    </>
  );
}
