import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Copy, Terminal } from "lucide-react";

import { Button } from "../../astryx/Button";
import { Code } from "../../astryx/Code";
import { HStack } from "../../astryx/HStack";
import { Icon } from "../../astryx/Icon";
import { Stack } from "../../astryx/Stack";
import { Text } from "../../astryx/Text";
import { Theme } from "../../astryx/theme";
import { neutralTheme } from "../../astryx/theme/neutral/built";
import { lablupTheme } from "../../theme/lablup/built/lablup";
import { Tooltip } from "./Tooltip";

/**
 * Astryx's Tooltip with one difference: the bubble is a dark surface on every
 * page, and its content renders in `MediaTheme mode="dark"`. A code box, an
 * icon and a ghost button read their own tokens, so on Astryx's Tooltip they
 * took the page's side and came out dark on the dark bubble of a light page.
 * A theme styles tooltip content through `onDark`.
 */
const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  args: {
    content: "Copies the command to the clipboard.",
    isOpen: true,
    onOpenChange: fn(),
    children: <Button label="Copy" />,
  },
  argTypes: {
    content: { control: false },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ paddingBlock: 64, paddingInline: 16 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const richContent = (
  <Stack gap={1}>
    <HStack gap={1} align="center">
      <Icon icon={Terminal} color="secondary" size="sm" />
      <Text>Run it in the session terminal:</Text>
    </HStack>
    <Code>pnpm install --frozen-lockfile</Code>
    <HStack gap={1} align="center">
      <Button variant="ghost" size="sm" icon={<Copy size="1em" />} label="Copy" />
    </HStack>
  </Stack>
);

/**
 * A code box, an icon and a ghost button inside the bubble, on a light and a
 * dark page side by side. The bubble is dark on both, and each part keeps its
 * contrast against it.
 */
export const RichContentLightAndDark: Story = {
  render: function Render(args, { globals }) {
    const theme = globals.themeStyle === "neutral" ? neutralTheme : lablupTheme;
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 360px)" }}>
        {(["light", "dark"] as const).map((mode) => (
          <Theme key={mode} theme={theme} mode={mode}>
            <div
              style={{
                background: "var(--color-background-body)",
                display: "flex",
                justifyContent: "center",
                paddingBlockStart: 140,
                paddingBlockEnd: 24,
              }}
            >
              <Tooltip {...args} content={richContent} placement="above">
                <Button label={`${mode} page`} />
              </Tooltip>
            </div>
          </Theme>
        ))}
      </div>
    );
  },
};
