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
  /** Extra classes on the surface. `className` stays after the surface's own. */
  className?: string;
  /** Inline styles on the surface, e.g. a series-specific border. */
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
  const hasDefaultLayout = children == null && (title != null || items?.length);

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
      </MediaTheme>
    </div>
  );
}

ChartTooltipSurface.displayName = "ChartTooltipSurface";
