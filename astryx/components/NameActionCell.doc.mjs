/**
 * `astryx component NameActionCell` (and `ui-common component NameActionCell`).
 *
 * @type {import('@astryxdesign/cli/authoring').ComponentDoc}
 */
export default {
  type: "component",
  name: "NameActionCell",
  displayName: "NameActionCell",
  import: "@lablup/ui-common",
  category: "Table & List",
  keywords: ["row actions", "table cell", "name", "overflow", "more menu", "hover"],
  description:
    "A table row's name with the row's actions beside it: icon buttons with tooltips, folding into a \"more\" menu as the cell narrows. An action can ask first, for something that can be undone.",
  props: [
    {
      name: "children",
      type: "ReactNode",
      description:
        "The row's name. It brings its own link, truncation and copy button: `Text maxLines={1}` for a long one.",
    },
    { name: "icon", type: "ReactNode", description: "Icon before the name." },
    {
      name: "actions",
      type: "ReadonlyArray<NameAction | false | null | undefined>",
      description:
        "The row's actions, in order; falsy entries are skipped. Each has `key`, `label`, `icon` (without one the button shows its label), `onClick` (runs at once), `clickAction` (runs in a transition; a promise keeps the button pending), `tone` ('default' | 'info' | 'danger'), `isDisabled` with `disabledMessage`, `isLoading`, `isMenuOnly`, `confirm` and `data-testid`. A press on an action does not reach the row's own handlers.",
    },
    {
      name: "actions[].confirm",
      type: "NameActionConfirm",
      description:
        "Asks before the handlers run, for an action that can be undone only: `title`, `description`, `actionLabel`, `actionVariant`, `isActionDisabled`, `cancelLabel`, `onCancel`. A ConfirmPopover on the button, an AlertModal from the menu. It stays open and pending until `clickAction` settles.",
    },
    {
      name: "actionsVisibility",
      type: "'always' | 'hover'",
      description:
        "`hover` shows the actions while the pointer or keyboard focus is in the cell. Their width is reserved either way, so the column does not move. A touch screen, which cannot hover, always shows them.",
      default: "'always'",
    },
    {
      name: "minNameWidth",
      type: "number",
      description:
        "Width in px the name keeps before an action folds into the menu. Raise it for long names in a narrow column.",
      default: "40",
    },
    {
      name: "minVisibleActions",
      type: "number",
      description: "Buttons kept however narrow the cell gets.",
      default: "0",
    },
    {
      name: "moreLabel",
      type: "string",
      description: 'Accessible name and tooltip of the "more" button.',
      default: 'the catalog\'s uic.NameActionCell.more ("More actions")',
    },
    {
      name: "actionsClassName",
      type: "string",
      description:
        "Class of the group the actions sit in; `className` goes on the cell.",
    },
  ],
  usage: {
    description:
      "The first column of a table or a list row: what identifies the row, and what can be done to it.",
    bestPractices: [
      {
        guidance: true,
        description:
          "Give a disabled action a `disabledMessage`, so the row says why it is unavailable.",
      },
      {
        guidance: false,
        description:
          "Guard an action that cannot be undone with `confirm`; open a DeleteConfirmModal, which asks for the name to be typed, from `onClick`.",
      },
    ],
  },
  examples: [
    {
      label: "A linked name with an edit and a reversible action",
      code: '<NameActionCell\n  actions={[\n    { key: "edit", label: "Edit", icon: <Pencil size="1em" />, onClick: () => setEditing(row) },\n    {\n      key: "deactivate",\n      label: "Deactivate",\n      icon: <Ban size="1em" />,\n      tone: "danger",\n      confirm: { title: "Deactivate this key?", actionLabel: "Deactivate" },\n      clickAction: () => deactivate(row.id),\n    },\n  ]}\n>\n  <Link href={`/keys/${row.id}`}>{row.name}</Link>\n</NameActionCell>',
    },
  ],
};
