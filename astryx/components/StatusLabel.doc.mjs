/**
 * `astryx component StatusLabel` (and `ui-common component StatusLabel`).
 *
 * @type {import('@astryxdesign/cli/authoring').ComponentDoc}
 */
export default {
  type: "component",
  name: "StatusLabel",
  displayName: "StatusLabel",
  import: "@lablup/ui-common",
  category: "Feedback & Status",
  keywords: ["status", "state", "running", "dot", "pill"],
  description:
    "A status in words: Astryx's Badge with a StatusDot in its icon slot. Read once by assistive technology.",
  props: [
    {
      name: "variant",
      type: "'success' | 'warning' | 'error' | 'accent' | 'neutral'",
      description: "Colour of the badge and the dot.",
      required: true,
    },
    {
      name: "label",
      type: "string",
      description: "The status, in words.",
      required: true,
    },
    {
      name: "isPulsing",
      type: "boolean",
      description: "Pulses the dot, for a status that is about to change.",
      default: "false",
    },
    {
      name: "hasDot",
      type: "boolean",
      description: "Whether the dot shows.",
      default: "true",
    },
  ],
  usage: {
    description: "In lists, tables and headers that show what something is doing.",
    bestPractices: [
      {
        guidance: true,
        description: "Use StatusDot alone when the text is already beside it.",
      },
    ],
  },
  examples: [
    {
      label: "A running session",
      code: '<StatusLabel variant="success" label="Running" />',
    },
  ],
};
