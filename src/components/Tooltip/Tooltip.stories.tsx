import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor } from "storybook/test";
import { Copy, Terminal } from "lucide-react";

import { Button } from "../../astryx/Button";
import { Code } from "../../astryx/Code";
import { HStack } from "../../astryx/HStack";
import { Icon } from "../../astryx/Icon";
import { Stack } from "../../astryx/Stack";
import { Text } from "../../astryx/Text";
import { defineTheme, Theme, type DefinedTheme } from "../../astryx/theme";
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

function BothPages({ args, theme }: { args: Story["args"]; theme: DefinedTheme }) {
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
}

/** The two bubbles' painted backgrounds: the light page's, then the dark page's. */
async function bubbleBackgrounds(canvasElement: HTMLElement) {
  return waitFor(() => {
    const bubbles = [
      ...canvasElement.querySelectorAll<HTMLElement>('[role="tooltip"]'),
    ];
    expect(bubbles).toHaveLength(2);
    return bubbles.map((bubble) => getComputedStyle(bubble).backgroundColor);
  });
}

/** WCAG relative luminance of an `rgb()` / `rgba()` colour, alpha ignored. */
function luminance(color: string) {
  const [r = 0, g = 0, b = 0] = (color.match(/[\d.]+/g) ?? []).map(Number);
  const channel = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/**
 * A code box, an icon and a ghost button inside the bubble, on a light and a
 * dark page side by side. The bubble is dark on both (a step above the page
 * body on the dark one), and each part keeps its contrast against it.
 */
export const RichContentLightAndDark: Story = {
  render: function Render(args, { globals }) {
    return (
      <BothPages
        args={args}
        theme={globals.themeStyle === "neutral" ? neutralTheme : lablupTheme}
      />
    );
  },
  play: async ({ canvasElement }) => {
    for (const background of await bubbleBackgrounds(canvasElement)) {
      // Opaque: an invalid background (a value the consumer cannot resolve)
      // paints transparent, and transparent is "dark" by luminance alone.
      expect(background).toMatch(/^rgb\(/);
      expect(luminance(background)).toBeLessThan(0.05);
    }
  },
};

const pageBubbleTheme = defineTheme({
  name: "tooltip-page-bubble",
  extends: lablupTheme,
  components: {
    tooltip: { base: { backgroundColor: "light-dark(rgba(0, 0, 0, 0.85), #424242)" } },
  },
});

/**
 * A theme's `components.tooltip` background wins over ui-common's default, and
 * its `light-dark()` follows the page: here a step lighter on the dark page.
 */
export const ThemedBubble: Story = {
  render: function Render(args) {
    return <BothPages args={args} theme={pageBubbleTheme} />;
  },
  play: async ({ canvasElement }) => {
    expect(await bubbleBackgrounds(canvasElement)).toEqual([
      "rgba(0, 0, 0, 0.85)",
      "rgb(66, 66, 66)",
    ]);
  },
};
