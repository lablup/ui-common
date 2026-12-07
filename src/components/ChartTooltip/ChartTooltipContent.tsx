/**
 * ChartTooltipContent
 *
 * A recharts `Tooltip` content element, drawn on `ChartTooltipSurface`. Pass
 * it as `content` and recharts hands it `active`, `payload` and `label`:
 *
 * ```tsx
 * <Tooltip content={<ChartTooltipContent />} />
 * ```
 *
 * It takes no recharts types and no recharts dependency: the props are the
 * shape recharts passes, declared structurally. The default layout is the
 * hovered point's label as the title and one row per series (colour swatch,
 * name, value); `formatLabel` and `formatValue` change the text, `items` and
 * `title` replace the derived ones, and `children` replaces the layout. All of
 * that also works outside recharts, where `active` is left out. An active
 * tooltip with no payload, label or children renders nothing at all, as
 * recharts' own content does.
 */
import type { ReactNode } from "react";

import {
  ChartTooltipSurface,
  type ChartTooltipItem,
  type ChartTooltipSurfaceProps,
} from "./ChartTooltipSurface";

/** One entry of recharts' `payload`, as far as this component reads it. */
export interface ChartTooltipPayloadItem {
  /** Series name from the data key or the series' `name` prop. */
  name?: ReactNode;
  /** The point's value. */
  value?: number | string | null;
  /** Unit appended to a value that has no `formatValue`. */
  unit?: ReactNode;
  /** Series colour, as recharts resolves it. */
  color?: string;
  /** Fallback colour when `color` is missing. */
  fill?: string;
  /** Fallback colour when `color` and `fill` are missing. */
  stroke?: string;
  /** The data key the entry belongs to, when it has no `name`. */
  dataKey?: string | number;
}

export interface ChartTooltipContentProps extends Omit<
  ChartTooltipSurfaceProps,
  "title" | "items"
> {
  /**
   * recharts: whether the tooltip is shown for the hovered point. `false`
   * renders nothing; left out (used outside recharts) the content always
   * renders.
   */
  active?: boolean;
  /** recharts: one entry per series at the hovered point. */
  payload?: ReadonlyArray<ChartTooltipPayloadItem>;
  /** recharts: the hovered point's axis label. */
  label?: ReactNode;
  /**
   * Title line. Defaults to `formatLabel(label)`; `null` leaves the title
   * out for a rows-only tooltip.
   */
  title?: ReactNode;
  /** Series rows. Default to one row per `payload` entry. */
  items?: ReadonlyArray<ChartTooltipItem>;
  /** Formats the title. Defaults to the label as it is. */
  formatLabel?: (label: ReactNode) => ReactNode;
  /** Formats a value. Defaults to the value and its `unit`. */
  formatValue?: (
    value: ChartTooltipPayloadItem["value"],
    item: ChartTooltipPayloadItem,
  ) => ReactNode;
}

function seriesName(item: ChartTooltipPayloadItem): ReactNode {
  return item.name ?? item.dataKey ?? "";
}

function seriesColor(item: ChartTooltipPayloadItem): string | undefined {
  return item.color ?? item.fill ?? item.stroke;
}

function defaultValue(
  value: ChartTooltipPayloadItem["value"],
  item: ChartTooltipPayloadItem,
): ReactNode {
  if (value == null) return null;
  return item.unit != null ? (
    <>
      {value}
      {item.unit}
    </>
  ) : (
    value
  );
}

export function ChartTooltipContent({
  active,
  payload,
  label,
  title,
  items,
  formatLabel,
  formatValue = defaultValue,
  children,
  ...surfaceProps
}: ChartTooltipContentProps) {
  if (active === false) return null;

  const resolvedTitle =
    title !== undefined ? title : formatLabel ? formatLabel(label) : label;
  const resolvedItems =
    items ??
    (payload == null
      ? undefined
      : payload.map((item) => ({
          name: seriesName(item),
          value: formatValue(item.value, item),
          color: seriesColor(item),
        })));

  return (
    <ChartTooltipSurface {...surfaceProps} title={resolvedTitle} items={resolvedItems}>
      {children}
    </ChartTooltipSurface>
  );
}

ChartTooltipContent.displayName = "ChartTooltipContent";
