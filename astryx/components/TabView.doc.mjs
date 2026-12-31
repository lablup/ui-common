/**
 * `astryx component TabView` (and `ui-common component TabView`).
 *
 * @type {import('@astryxdesign/cli/authoring').ComponentDoc}
 */
export default {
  type: "component",
  name: "TabView",
  displayName: "TabView",
  import: "@lablup/ui-common",
  category: "Navigation",
  keywords: ["tabs", "tab panel", "tabpanel", "segmented", "switch view"],
  description:
    "A tab strip together with the panels it switches, built on Astryx's TabList.",
  props: [
    {
      name: "aria-label",
      type: "string",
      description: "Accessible name of the tab strip.",
    },
    {
      name: "items",
      type: "ReadonlyArray<TabViewItem>",
      description:
        "The tabs: value, label, icon, endContent, content and, with hasPanel={false}, panelId.",
      required: true,
    },
    {
      name: "value",
      type: "string",
      description: "The selected tab. Leave it out to let the view keep its own.",
    },
    {
      name: "defaultValue",
      type: "string",
      description: "The tab selected first while value is not set.",
      default: "the first item",
    },
    {
      name: "onChange",
      type: "(value: string) => void",
      description: "Called with the newly selected tab.",
    },
    {
      name: "variant",
      type: "'underlined' | 'segmented'",
      description: "Look of the strip.",
      default: "'underlined'",
    },
    { name: "size", type: "'sm' | 'md' | 'lg'", description: "Size of the tabs." },
    {
      name: "layout",
      type: "'hug' | 'fill'",
      description: "fill shares the strip's width among the tabs.",
      default: "'hug'",
    },
    {
      name: "isFullHeight",
      type: "boolean",
      description: "Stretches the view and its panel over the container's height.",
      default: "false",
    },
    {
      name: "hasPanel",
      type: "boolean",
      description: "false renders the strip alone; the caller renders the panels.",
      default: "true",
    },
    {
      name: "stripEndContent",
      type: "ReactNode",
      description: "After the strip, on its line: a MoreMenu of every tab, an action.",
    },
    { name: "stripClassName", type: "string", description: "Class of the strip." },
    {
      name: "panelClassName",
      type: "string",
      description: "Class of the selected panel.",
    },
  ],
  usage: {
    description: "For views that swap a panel in place.",
    bestPractices: [
      {
        guidance: true,
        description:
          "Use SegmentedControl for a choice that has no panel, and TabList for navigation between pages.",
      },
    ],
  },
  examples: [
    {
      label: "Two panels",
      code: '<TabView aria-label="Model" items={[{ value: "files", label: "Files", content: <Files /> }, { value: "card", label: "Card", content: <Card /> }]} />',
    },
  ],
};
