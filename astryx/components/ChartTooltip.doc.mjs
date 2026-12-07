/**
 * `astryx component ChartTooltip` (and `ui-common component ChartTooltip`).
 *
 * @type {import('@astryxdesign/cli/authoring').ComponentDoc}
 */
export default {
  type: "component",
  name: "ChartTooltip",
  displayName: "ChartTooltip",
  import: "@lablup/ui-common/lab",
  category: "Data Visualization",
  keywords: [
    "chart tooltip",
    "crosshair",
    "hover",
    "data point",
    "dark tooltip",
    "lab chart",
  ],
  description:
    "Hover tooltip with an optional crosshair for a lab Chart. ui-common's copy of Astryx lab's ChartTooltip: the floating card is the dark ChartTooltipSurface (the balloon Tooltip draws), not lab's light popover card. render's output goes inside that surface, in its dark media context; a ChartTooltipSurface returned from render paints no box inside the card, so it is still one balloon, and a card whose content renders nothing is hidden. Import ChartTooltip from @lablup/ui-common/lab.",
  props: [
    {
      name: "render",
      type: "(datum: Record<string, unknown>, index: number) => ReactNode",
      description:
        "Content for the hovered datum, drawn on the dark surface. Return a ChartTooltipSurface with title and items for the standard layout, or plain content (Text, a list) for anything else. Return null to hide the card and keep the crosshair.",
      default:
        "a ChartTooltipSurface: the x value as the title, every other key as a row",
    },
    {
      name: "crosshair",
      type: "'x' | 'y' | 'xy' | false",
      description: "Crosshair lines: vertical, horizontal, both, or none.",
      default: "'x'",
    },
    {
      name: "crosshairLabels",
      type: "boolean",
      description: "Axis value labels on the crosshair lines.",
      default: "false",
    },
    {
      name: "snap",
      type: "boolean",
      description:
        "Snap to the nearest datum (true) or follow the pointer freely (false).",
      default: "true",
    },
    {
      name: "xFormat",
      type: "(value: number | string | null) => string",
      description: "Formats the x crosshair label.",
    },
    {
      name: "yFormat",
      type: "(value: number) => string",
      description: "Formats the y crosshair label.",
    },
    {
      name: "crosshairColor",
      type: "string",
      description: "Colour of the crosshair lines.",
      default: "'var(--color-border-emphasized)'",
    },
    {
      name: "dot",
      type: "boolean",
      description: "A dot on the snapped data point.",
      default: "true",
    },
  ],
  usage: {
    description:
      "Put it inside a lab Chart. For a custom tooltip return a ChartTooltipSurface from render, with the hovered point's label as title and one item per series (name, formatted value, series colour); do not paint a background of your own, the card already is the dark surface.",
  },
  examples: [
    {
      label: "Series rows on the dark surface",
      code: 'import { Chart, ChartLine, ChartTooltip } from "@lablup/ui-common/lab";\nimport { ChartTooltipSurface } from "@lablup/ui-common";\n\n<Chart data={data} xKey="time" yKeys={["used"]}>\n  <ChartLine dataKey="used" />\n  <ChartTooltip\n    render={(d) => (\n      <ChartTooltipSurface\n        title={formatTime(d.time)}\n        items={[{ name: "GPU", value: `${d.used}%`, color: gpuColor }]}\n      />\n    )}\n  />\n</Chart>',
    },
  ],
};
