/**
 * `astryx component ChartTooltipContent` (and `ui-common component ChartTooltipContent`).
 *
 * @type {import('@astryxdesign/cli/authoring').ComponentDoc}
 */
export default {
  type: "component",
  name: "ChartTooltipContent",
  displayName: "ChartTooltipContent",
  import: "@lablup/ui-common",
  category: "Data Visualization",
  keywords: [
    "recharts",
    "chart tooltip",
    "tooltip content",
    "formatter",
    "chart balloon",
  ],
  description:
    "A recharts Tooltip content element drawn on ChartTooltipSurface. Pass it as a Tooltip's content and recharts fills `active`, `payload` and `label`; the label becomes the title and each payload entry a row with its colour. It takes no recharts types or dependency, so it also renders outside recharts, where `active` is left out.",
  props: [
    {
      name: "active",
      type: "boolean",
      description:
        "recharts: whether the tooltip is shown. `false` renders nothing; left out, the content always renders.",
    },
    {
      name: "payload",
      type: "ReadonlyArray<ChartTooltipPayloadItem>",
      description:
        "recharts: one entry per series at the hovered point (`name`, `value`, `unit`, `color` / `fill` / `stroke`, `dataKey`).",
    },
    {
      name: "label",
      type: "ReactNode",
      description: "recharts: the hovered point's axis label, the default title.",
    },
    {
      name: "title",
      type: "ReactNode",
      description: "Title line, replacing the derived one.",
    },
    {
      name: "items",
      type: "ReadonlyArray<ChartTooltipItem>",
      description: "Series rows, replacing the ones derived from `payload`.",
    },
    {
      name: "formatLabel",
      type: "(label: ReactNode) => ReactNode",
      description: "Formats the title. Defaults to the label as it is.",
    },
    {
      name: "formatValue",
      type: "(value, item) => ReactNode",
      description: "Formats a value. Defaults to the value with its `unit` appended.",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "Arbitrary content, replacing the default layout.",
    },
  ],
  usage: {
    description:
      "The usual tooltip for a recharts chart: point a Tooltip at it and add formatValue when the numbers need units or grouping.",
  },
  examples: [
    {
      label: "On a recharts Tooltip",
      code: "<Tooltip\n  content={\n    <ChartTooltipContent formatValue={(v) => `${Number(v).toLocaleString()} GiB`} />\n  }\n/>",
    },
  ],
};
