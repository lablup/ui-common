/**
 * ChartTooltipSurface
 *
 * The dark balloon a chart tooltip draws, built to look like ui-common's
 * `Tooltip`: the same background pair, radius, font, padding and text colours,
 * and the theme's `astryx-tooltip` class, so a theme that styles tooltips
 * styles this surface too.
 *
 * It is a plain `div`: it knows nothing about a chart library, so a hand-made
 * SVG chart, a recharts `Tooltip` and a lab `Chart` can all put it inside
 * their own tooltip. `ChartTooltipContent` is the recharts adapter over it.
 *
 * The surface paints the dark pair itself and renders its children in
 * `MediaTheme mode="dark"`, so text and tokens inside it (a secondary line, an
 * icon) read as they do inside `Tooltip`, on a light page and on a dark one.
 * A theme repaints the balloon through the component's knob,
 * `--chart-tooltip-background`, which a `components.tooltip` rule can set on
 * the `astryx-tooltip` class.
 * Like Tooltip, it puts the page's own values back around the content, so a
 * nested component that reads a background token paints the page and not the
 * bubble. It renders nothing when it has neither content nor a default layout.
 * Inside the card of the lab `ChartTooltip` / `RadialTooltip` forks
 * (`ChartTooltipCard.tsx`) it paints no box of its own, so a surface returned from
 * a tooltip's `render` adds no second balloon. The rule is a DOM descendant
 * selector in ChartTooltip.css, so it stops at a portal and leaves a surface
 * inside a plain surface alone.
 * It is not interactive: a chart tooltip follows the pointer, it is never a
 * drop target.
 */
import type { CSSProperties, ReactNode } from "react";
import { MediaTheme } from "@astryxdesign/core/theme";
import { themeProps } from "@astryxdesign/core/utils";

import "./ChartTooltip.css";

/** One series row in a chart tooltip. */
export interface ChartTooltipItem {
  /** Series name, e.g. "Sessions". */
  name: ReactNode;
  /** Value already formatted for display, e.g. "1,284". */
  value: ReactNode;
  /** Series colour, drawn as a swatch before the name. */
  color?: string;
}

export interface ChartTooltipSurfaceProps {
  /** Heading line, usually the hovered point's axis label. */
  title?: ReactNode;
  /** Series rows, rendered under the title. */
  items?: ReadonlyArray<ChartTooltipItem>;
  /**
   * Arbitrary content, rendered instead of `title` and `items`. Use it for a
   * layout the default two-part shape cannot express.
   */
  children?: ReactNode;
  /**
   * Extra classes on the surface. `className` stays after the surface's own.
   * Inside a lab `ChartTooltip` / `RadialTooltip` card the surface is an inner
   * wrapper with no box, so its classes style that wrapper, not the balloon.
   */
  className?: string;
  /**
   * Inline styles on the surface, e.g. a series-specific border. Inside a lab
   * `ChartTooltip` / `RadialTooltip` card they apply to the inner wrapper, not
   * the balloon.
   */
  style?: CSSProperties;
}

export function ChartTooltipSurface({
  title,
  items,
  children,
  className,
  style,
}: ChartTooltipSurfaceProps) {
  const { className: themeClassName } = themeProps("tooltip");
  // `false` and "" are what a conditional child evaluates to when it is not
  // shown; React renders nothing for them, so they are not content either.
  const hasChildren = children != null && children !== false && children !== "";
  const hasDefaultLayout =
    !hasChildren && (title != null || (items != null && items.length > 0));

  if (!hasChildren && !hasDefaultLayout) return null;

  return (
    <div
      className={
        className
          ? `${themeClassName} uic-chart-tooltip-surface ${className}`
          : `${themeClassName} uic-chart-tooltip-surface`
      }
      style={style}
    >
      <MediaTheme mode="dark">
        <div className="uic-chart-tooltip-content">
          {hasDefaultLayout ? (
            <div className="uic-chart-tooltip-layout">
              {title != null && <div className="uic-chart-tooltip-title">{title}</div>}
              {items != null && items.length > 0 && (
                <ul className="uic-chart-tooltip-items">
                  {items.map((item, index) => (
                    <li key={index} className="uic-chart-tooltip-item">
                      {item.color != null && (
                        <span
                          aria-hidden="true"
                          className="uic-chart-tooltip-swatch"
                          style={{ backgroundColor: item.color }}
                        />
                      )}
                      <span className="uic-chart-tooltip-name">{item.name}</span>
                      <span className="uic-chart-tooltip-value">{item.value}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            children
          )}
        </div>
      </MediaTheme>
    </div>
  );
}

ChartTooltipSurface.displayName = "ChartTooltipSurface";
