/**
 * `astryx component RadialTooltip` (and `ui-common component RadialTooltip`).
 *
 * @type {import('@astryxdesign/cli/authoring').ComponentDoc}
 */
export default {
  type: "component",
  name: "RadialTooltip",
  displayName: "RadialTooltip",
  import: "@lablup/ui-common/lab",
  category: "Data Visualization",
  keywords: [
    "radial tooltip",
    "pie tooltip",
    "donut tooltip",
    "spider",
    "dark tooltip",
  ],
  description:
    "Hover tooltip for a lab RadialChart (pie, donut, spider). ui-common's copy of Astryx lab's RadialTooltip: the floating card is the dark ChartTooltipSurface, not lab's light popover card. render's output goes inside it; a ChartTooltipSurface returned from render paints no box inside the card, so it is still one balloon, and a card whose content renders nothing is hidden. Import RadialTooltip from @lablup/ui-common/lab.",
  props: [
    {
      name: "render",
      type: "(datum: { label: string; value: number; percentage?: number; index: number }) => ReactNode",
      description:
        "Content for the hovered slice or axis, drawn on the dark surface. Return a ChartTooltipSurface with title and items, or plain content.",
      default:
        "a ChartTooltipSurface: the label as the title, then Value and, for a pie or donut, Share",
    },
    {
      name: "highlight",
      type: "boolean",
      description: "Push the hovered slice outward.",
      default: "true",
    },
    {
      name: "highlightOffset",
      type: "number",
      description: "How far the hovered slice moves, in pixels.",
      default: "6",
    },
    {
      name: "valueLabel",
      type: "string",
      description: "Name of the value row in the default content (no render).",
      default: 'the catalog\'s uic.RadialTooltip.value ("Value")',
    },
    {
      name: "shareLabel",
      type: "string",
      description:
        "Name of a pie or donut's share row in the default content (no render).",
      default: 'the catalog\'s uic.RadialTooltip.share ("Share")',
    },
  ],
  usage: {
    description:
      "Put it inside a RadialChart. For a custom tooltip return a ChartTooltipSurface from render; the card already is the dark surface, so do not paint a background of your own.",
  },
  examples: [
    {
      label: "Session share on the dark surface",
      code: 'import { RadialChart, RadialSlice, RadialTooltip } from "@lablup/ui-common/lab";\nimport { ChartTooltipSurface } from "@lablup/ui-common";\n\n<RadialChart data={data} valueKey="count" labelKey="status" innerRadius={0.6}>\n  <RadialSlice colors={colors} />\n  <RadialTooltip\n    render={(d) => (\n      <ChartTooltipSurface\n        title={d.label}\n        items={[{ name: "Sessions", value: d.value.toLocaleString() }]}\n      />\n    )}\n  />\n</RadialChart>',
    },
  ],
};
