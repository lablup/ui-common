import type { Meta, StoryObj } from "@storybook/react-vite";
import { oneDarkPro } from "@astryxdesign/core/theme/syntax";
import { fn, userEvent, within } from "storybook/test";

import { overlayDocs } from "../../stories/helpers";
import { CodeBlock } from "./CodeBlock";

const meta = {
  title: "Components/CodeBlock",
  component: CodeBlock,
  args: {
    code: "pnpm add @lablup/ui-common",
    language: "bash",
    title: "Install",
    onCopy: fn(),
    onCopyError: fn(),
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
    endContent: { control: false },
    syntaxTheme: { control: false },
  },
} satisfies Meta<typeof CodeBlock>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The page as a browser serves it over http: no Clipboard API. */
function withoutClipboardApi() {
  Object.defineProperty(navigator, "clipboard", {
    value: undefined,
    configurable: true,
  });
  return () => {
    Reflect.deleteProperty(navigator, "clipboard");
  };
}

export const Default: Story = {};

export const OverHttp: Story = {
  beforeEach: withoutClipboardApi,
  parameters: overlayDocs("260px"),
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      <CodeBlock {...args} />
      <CodeBlock {...args} title="A syntax theme of its own" syntaxTheme={oneDarkPro} />
    </div>
  ),
};

const COPIED_LABEL_TAGS = ["no-vrt"]; // The label goes back after two seconds.

export const OverHttpCopied: Story = {
  tags: COPIED_LABEL_TAGS,
  beforeEach: withoutClipboardApi,
  parameters: overlayDocs("140px"),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
  },
};

export const OverHttpRefused: Story = {
  tags: COPIED_LABEL_TAGS,
  beforeEach: () => {
    const restore = withoutClipboardApi();
    document.execCommand = () => false;
    return () => {
      Reflect.deleteProperty(document, "execCommand");
      restore();
    };
  },
  parameters: overlayDocs("140px"),
  play: OverHttpCopied.play,
};
