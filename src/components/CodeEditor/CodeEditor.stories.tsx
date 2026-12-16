import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { CodeEditor } from "./CodeEditor";
import { useArgState, withMaxWidth } from "../../stories/helpers";

const config = `[server]
host = "0.0.0.0"
port = 8080

[storage]
# Mounted read-only into every session.
paths = ["/data/shared", "/data/models"]
`;

/**
 * Astryx lab's CodeEditor, served from `@lablup/ui-common/lab`, with its own
 * undo history (Cmd/Ctrl+Z after Tab, Enter or an auto-closed bracket), a
 * reachable empty line after a final newline, Enter that keeps the line's
 * indentation, typing over a closing bracket, and a first Escape that stays
 * in the editor. TOML, GraphQL, Dockerfile and Astryx's other language values
 * highlight by name. The API is lab's, plus `isWrapped`.
 */
const meta = {
  title: "Components/CodeEditor",
  component: CodeEditor,
  args: {
    label: "Server configuration",
    value: config,
    onChange: fn(),
    language: "toml",
    hasLineNumbers: true,
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
  decorators: [withMaxWidth(560)],
  render: function Render(args) {
    const [value, setValue] = useArgState(args.value);
    return (
      <CodeEditor
        {...args}
        value={value}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
      />
    );
  },
} satisfies Meta<typeof CodeEditor>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Long lines wrap instead of scrolling; the line numbers go, since a wrapped line takes several rows. */
export const Wrapped: Story = {
  args: {
    label: "Notes",
    language: "markdown",
    value:
      "A wrapped editor breaks a line at the edge of the box, so a long sentence like this one stays readable without scrolling sideways.\n",
    isWrapped: true,
  },
};

/** Given a height, the editor keeps it and the text box fills it: a click below the last line still lands in the text. */
export const FixedHeight: Story = {
  args: {
    label: "Query",
    language: "graphql",
    value: "query Sessions {\n  sessions {\n    id\n    status\n  }\n}",
    style: { height: 240 },
  },
};

export const ReadOnly: Story = {
  args: { isReadOnly: true },
};
