/**
 * `astryx component ChartTooltipSurface` (and `ui-common component ChartTooltipSurface`).
 *
 * @type {import('@astryxdesign/cli/authoring').ComponentDoc}
 */
export default {
  type: "component",
  name: "ChartTooltipSurface",
  displayName: "ChartTooltipSurface",
  import: "@lablup/ui-common",
  category: "Data Visualization",
  keywords: [
    "chart tooltip",
    "tooltip surface",
    "dark tooltip",
    "hover card",
    "chart balloon",
    "recharts",
  ],
  description:
    "The dark balloon a chart draws on hover, as a plain box: the same background pair, radius, font, padding and secondary text as ui-common's Tooltip, with the theme's astryx-tooltip class and its content in the dark media context. It knows nothing about a chart library, so a hand-made SVG chart or a recharts Tooltip can put it inside its own tooltip. The lab ChartTooltip and RadialTooltip from @lablup/ui-common/lab already draw their card as this surface: return a ChartTooltipSurface from their render and, inside another surface, it draws only its title and rows, with no second box.",
  props: [
    {
      name: "title",
      type: "ReactNode",
      description: "Heading line, usually the hovered point's axis label.",
    },
    {
      name: "items",
      type: "ReadonlyArray<ChartTooltipItem>",
      description:
        "Series rows: `name`, an already formatted `value`, and an optional `color` drawn as a swatch.",
    },
    {
      name: "children",
      type: "ReactNode",
      description:
        "Arbitrary content, rendered instead of `title` and `items` for a layout the two-part shape cannot express.",
    },
    {
      name: "className",
      type: "string",
      description: "Extra classes, kept after the surface's own.",
    },
    {
      name: "style",
      type: "CSSProperties",
      description: "Inline styles on the surface.",
    },
  ],
  usage: {
    description:
      "Put it inside a chart's hover layer. The surface paints the dark pair itself, so it stays a dark balloon on a light page and on a dark one.",
  },
  examples: [
    {
      label: "In a lab ChartTooltip's render (one balloon)",
      code: '<ChartTooltip\n  render={(d) => (\n    <ChartTooltipSurface\n      title={String(d.month)}\n      items={[{ name: "Revenue", value: String(d.revenue) }]}\n    />\n  )}\n/>',
    },
    {
      label: "In a hand-made chart tooltip",
      code: "<ChartTooltipSurface\n  title={formatDateTime(point.time)}\n  items={series.map((s) => ({ name: s.name, value: formatValue(s.value), color: s.color }))}\n/>",
    },
  ],
};
