import { useEffect, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, spyOn, userEvent, waitFor, within } from "storybook/test";
import { Check, Copy, Terminal, Trash2 } from "lucide-react";

import { Button } from "../../astryx/Button";
import { Code } from "../../astryx/Code";
import { HStack } from "../../astryx/HStack";
import { Icon } from "../../astryx/Icon";
import { Stack } from "../../astryx/Stack";
import { Text } from "../../astryx/Text";
import { ToggleButton } from "../../astryx/ToggleButton";
import { defineTheme, Theme, type DefinedTheme } from "../../astryx/theme";
import { neutralTheme } from "../../astryx/theme/neutral/built";
import { lablupTheme } from "../../theme/lablup/built/lablup";
import { useOpenState } from "../../stories/helpers";
import { Tooltip, useTooltip } from "./Tooltip";

/**
 * Astryx's Tooltip with one difference: the bubble is a dark surface on every
 * page, and its content renders in `MediaTheme mode="dark"`. A code box, an
 * icon and a ghost button read their own tokens, so on Astryx's Tooltip they
 * took the page's side and came out dark on the dark bubble of a light page.
 * A theme styles tooltip content through `onDark`.
 *
 * It opens on hover (after `delay`) and on keyboard focus of the trigger, and
 * stays open while the pointer is over the bubble.
 */
const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  args: {
    content: "Copies the command to the clipboard.",
    onOpenChange: fn(),
    children: <Button label="Copy command" />,
  },
  argTypes: {
    content: { control: false },
    children: { control: false },
    placement: { control: "select", options: ["above", "below", "start", "end"] },
    alignment: { control: "inline-radio", options: ["start", "center", "end"] },
  },
  decorators: [
    (Story) => (
      <div style={{ paddingBlock: 120, paddingInline: 160 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The open bubble. It renders outside the story's canvas, in the top layer. */
function findTooltip(name: string | RegExp) {
  return within(document.body).findByRole("tooltip", { name });
}

/** A closed tooltip keeps its empty surface in the DOM, hidden. */
function expectNoTooltip() {
  return waitFor(() => {
    const shown = [...document.querySelectorAll('[role="tooltip"]')].filter((el) =>
      el.checkVisibility(),
    );
    expect(shown).toHaveLength(0);
  });
}

/** Hover the trigger, or focus it with the keyboard, to open the tooltip. */
export const Default: Story = {
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Copy command" });

    await userEvent.hover(trigger);
    await findTooltip("Copies the command to the clipboard.");
    await userEvent.unhover(trigger);
    await expectNoTooltip();

    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await findTooltip("Copies the command to the clipboard.");
  },
};

const placements = ["above", "below", "start", "end"] as const;

/** Each side of the trigger the bubble can open on. Hover a button. */
export const Placements: Story = {
  render: (args) => (
    <HStack gap={4}>
      {placements.map((placement) => (
        <Tooltip
          key={placement}
          {...args}
          placement={placement}
          content={`Opens ${placement} the trigger.`}
        >
          <Button label={placement} />
        </Tooltip>
      ))}
    </HStack>
  ),
  play: async ({ canvas }) => {
    for (const placement of placements) {
      const trigger = canvas.getByRole("button", { name: placement });
      await userEvent.hover(trigger);
      const bubble = await findTooltip(`Opens ${placement} the trigger.`);
      await waitFor(() => {
        const t = trigger.getBoundingClientRect();
        const b = bubble.getBoundingClientRect();
        const onSide = {
          above: b.bottom <= t.top,
          below: b.top >= t.bottom,
          start: b.right <= t.left,
          end: b.left >= t.right,
        };
        expect(onSide[placement]).toBe(true);
      });
      if (placement !== "end") {
        await userEvent.unhover(trigger);
        await expectNoTooltip();
      }
    }
  },
};

/**
 * `isOpen` decides, and `onOpenChange` reports what hover, focus and Escape
 * ask for. Here a toggle holds the state, and the tooltip's own requests
 * update it too.
 */
export const Controlled: Story = {
  args: { isOpen: true },
  render: function Render(args) {
    const [isOpen, setOpen] = useOpenState(args.isOpen, args.onOpenChange!);
    return (
      <HStack gap={4} align="center">
        <ToggleButton
          label={isOpen ? "Hide tooltip" : "Show tooltip"}
          isPressed={isOpen}
          onPressedChange={setOpen}
        />
        <Tooltip {...args} isOpen={isOpen} onOpenChange={setOpen}>
          <Button label="Copy command" />
        </Tooltip>
      </HStack>
    );
  },
  play: async ({ canvas }) => {
    await findTooltip("Copies the command to the clipboard.");
    await userEvent.click(canvas.getByRole("button", { name: "Hide tooltip" }));
    await expectNoTooltip();
    await userEvent.click(canvas.getByRole("button", { name: "Show tooltip" }));
    await findTooltip("Copies the command to the clipboard.");
  },
};

const command = "pnpm install --frozen-lockfile";

/**
 * Writes `text` to the clipboard and says "Copied" for a moment. Where the
 * clipboard API is missing or refused, it selects the code instead, for the
 * user to copy by hand.
 */
function CopyButton({ text, codeId }: { text: string; codeId: string }) {
  const [result, setResult] = useState<"copied" | "selected" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setResult("copied");
    } catch {
      const code = document.getElementById(codeId);
      if (code) window.getSelection()?.selectAllChildren(code);
      setResult("selected");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setResult(null), 2000);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      icon={result === "copied" ? <Check size="1em" /> : <Copy size="1em" />}
      label={
        result === "copied" ? "Copied" : result === "selected" ? "Selected" : "Copy"
      }
      onClick={copy}
    />
  );
}

function CommandHelp({ codeId }: { codeId: string }) {
  return (
    <Stack gap={1}>
      <HStack gap={1} align="center">
        <Icon icon={Terminal} color="secondary" size="sm" />
        <Text>Run it in the session terminal:</Text>
      </HStack>
      <Code id={codeId}>{command}</Code>
      <HStack gap={1} align="center">
        <CopyButton text={command} codeId={codeId} />
      </HStack>
    </Stack>
  );
}

/**
 * A code box, an icon and a ghost button inside the bubble. The bubble stays
 * open while the pointer moves onto it, so Copy can be clicked, and Copy
 * writes the command to the clipboard. Only a pointer gets there: Tab from
 * the trigger leaves the bubble, which closes, so whatever the bubble offers
 * must also be reachable elsewhere. Astryx points interactive content to
 * HoverCard or Popover.
 */
export const RichContent: Story = {
  args: {
    content: <CommandHelp codeId="tooltip-rich-command" />,
    children: <Button label="Install" />,
  },
  play: async ({ canvas }) => {
    const writeText = spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    await userEvent.hover(canvas.getByRole("button", { name: "Install" }));
    const bubble = await findTooltip(/Run it in the session terminal/);

    await userEvent.click(within(bubble).getByRole("button", { name: "Copy" }));
    expect(writeText).toHaveBeenCalledWith(command);
    await within(bubble).findByRole("button", { name: "Copied" });
    await waitFor(() => expect(bubble).toBeVisible());
  },
};

/** Text past the bubble's maximum width wraps onto more lines. */
export const LongText: Story = {
  args: {
    content:
      "Copies the install command to the clipboard. Paste it into the session terminal and run it before starting the notebook server, or the kernel cannot import the project's packages.",
  },
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Copy command" }));
    const bubble = await findTooltip(/Copies the install command/);
    const lineHeight = parseFloat(getComputedStyle(bubble).lineHeight);
    expect(bubble.getBoundingClientRect().height).toBeGreaterThan(2 * lineHeight);
  },
};

/**
 * A disabled Button stays hoverable and focusable (`aria-disabled`), so its
 * tooltip can say why it is disabled.
 */
export const DisabledTrigger: Story = {
  args: {
    content: "Only the folder's owner can delete it.",
    children: <Button label="Delete" icon={<Trash2 size="1em" />} isDisabled />,
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Delete" });
    expect(trigger).toHaveAttribute("aria-disabled", "true");
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await findTooltip("Only the folder's owner can delete it.");
  },
};

function HookTrigger() {
  const tooltip = useTooltip({ placement: "above" });
  return (
    <>
      <Button ref={tooltip.ref} aria-describedby={tooltip.describedBy} label="Save" />
      {tooltip.renderTooltip("Saves the draft without publishing it.")}
    </>
  );
}

/** `useTooltip` puts the triggers on your own element, with no wrapper. */
export const UseTooltip: Story = {
  render: () => <HookTrigger />,
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Save" }));
    await findTooltip("Saves the draft without publishing it.");
  },
};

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
            <Tooltip
              {...args}
              content={<CommandHelp codeId={`tooltip-command-${mode}`} />}
              placement="above"
            >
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
 * dark page side by side, held open to compare them. The bubble is dark on
 * both (a step above the page body on the dark one), and each part keeps its
 * contrast against it.
 */
export const RichContentLightAndDark: Story = {
  args: { isOpen: true },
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
  args: { isOpen: true },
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
