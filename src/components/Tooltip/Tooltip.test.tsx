/**
 * Tooltip: Astryx's, with a dark bubble whose content renders in
 * `MediaTheme mode="dark"`.
 *
 * jsdom drops `@layer` and `@scope` blocks and resolves no `var()`, so these
 * tests read the media attribute, where it sits, the CSS a theme generates
 * for it, and the stylesheet that keeps the bubble dark; the painted result
 * is in the visual baselines of the stories.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { render, screen } from "@testing-library/react";
import { Tooltip as AstryxTooltip } from "@astryxdesign/core/Tooltip";
import { defineTheme, Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { afterEach, describe, expect, it, vi } from "vitest";

import { IconWithTooltip } from "../IconWithTooltip";
import { Tooltip, useTooltip } from "./Tooltip";

const MEDIA = "data-astryx-media";

function mediaContextOf(element: HTMLElement) {
  return element.closest(`[${MEDIA}]`);
}

function HookTooltip({ content, isOpen }: { content: string; isOpen?: boolean }) {
  const tooltip = useTooltip({ isOpen });
  return (
    <>
      <button type="button" ref={tooltip.ref} aria-describedby={tooltip.describedBy}>
        Trigger
      </button>
      {tooltip.renderTooltip(<code>{content}</code>)}
    </>
  );
}

describe.each(["light", "dark"] as const)("on a %s page", (mode) => {
  it.each([
    ["open", true],
    ["closed", undefined],
  ])("renders a %s Tooltip's content in the dark media context", (_, isOpen) => {
    render(
      <Theme theme={neutralTheme} mode={mode}>
        <Tooltip isOpen={isOpen} content={<code>pnpm install</code>}>
          <button type="button">Trigger</button>
        </Tooltip>
      </Theme>,
    );
    const bubble = screen.getByRole("tooltip", { hidden: true });
    const context = mediaContextOf(screen.getByText("pnpm install"));
    expect(context).toHaveAttribute(MEDIA, "dark");
    expect(bubble).toContainElement(context as HTMLElement);
    // The bubble itself paints the surface and stays outside the context.
    expect(bubble).not.toHaveAttribute(MEDIA);
  });

  it.each([
    ["open", true],
    ["closed", undefined],
  ])("renders %s useTooltip content in the dark media context", (_, isOpen) => {
    render(
      <Theme theme={neutralTheme} mode={mode}>
        <HookTooltip content="--flag" isOpen={isOpen} />
      </Theme>,
    );
    const bubble = screen.getByRole("tooltip", { hidden: true });
    const context = mediaContextOf(screen.getByText("--flag"));
    expect(context).toHaveAttribute(MEDIA, "dark");
    expect(bubble).toContainElement(context as HTMLElement);
  });
});

describe("Tooltip", () => {
  afterEach(() => vi.restoreAllMocks());

  it("keeps the trigger described by the bubble", () => {
    render(
      <Tooltip isOpen content="Copies the command">
        <button type="button">Copy</button>
      </Tooltip>,
    );
    const bubble = screen.getByRole("tooltip", { hidden: true });
    expect(screen.getByRole("button", { name: "Copy" })).toHaveAttribute(
      "aria-describedby",
      bubble.id,
    );
  });

  it("measures nothing: the side is fixed, open or closed", () => {
    const spy = vi.spyOn(window, "getComputedStyle");
    const { rerender } = render(
      <Tooltip content={<code>a</code>}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    rerender(
      <Tooltip isOpen content={<code>b</code>}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    rerender(
      <Tooltip isOpen content={<code>c</code>}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    // MediaTheme's `auto` reads the computed style of the element around it.
    const host = mediaContextOf(screen.getByText("c"))?.parentElement;
    expect(host).toHaveClass("uic-tooltip__content");
    expect(spy.mock.calls.some(([element]) => element === host)).toBe(false);
  });

  it("lets a theme's onDark tokens reach the content", () => {
    const theme = defineTheme({
      name: "tooltip-on-dark-test",
      extends: neutralTheme,
      onDark: { tokens: { "--color-background-muted": "#123456" } },
    });
    render(
      <Theme theme={theme} mode="light">
        <Tooltip isOpen content={<code>pnpm install</code>}>
          <button type="button">Trigger</button>
        </Tooltip>
      </Theme>,
    );
    const css = [...document.querySelectorAll("style")]
      .map((style) => style.textContent ?? "")
      .join("\n");
    // The theme writes its onDark tokens for the dark media context, scoped
    // to its own subtree; the content sits in both.
    expect(css).toMatch(
      /\[data-astryx-media="dark"\][^{]*\{[^}]*--color-background-muted:\s*#123456/,
    );
    const code = screen.getByText("pnpm install");
    expect(code.closest('[data-astryx-theme="tooltip-on-dark-test"]')).not.toBeNull();
    expect(mediaContextOf(code)).toHaveAttribute(MEDIA, "dark");
  });

  it("keeps the bubble dark through color-scheme only, so a theme's background wins", () => {
    const css = readFileSync(join(__dirname, "Tooltip.css"), "utf8").replace(
      /\/\*[\s\S]*?\*\//g,
      "",
    );
    const bubbleRule =
      /\[role="tooltip"\]:has\(> \* > \.uic-tooltip__content\)\s*\{([^}]*)\}/.exec(css);
    expect(bubbleRule?.[1]?.trim()).toBe("color-scheme: light;");
  });

  it("is what Astryx's Tooltip is not: Astryx's leaves the content on the page side", () => {
    render(
      <AstryxTooltip isOpen content={<code>pnpm install</code>}>
        <button type="button">Trigger</button>
      </AstryxTooltip>,
    );
    expect(mediaContextOf(screen.getByText("pnpm install"))).toBeNull();
  });
});

describe("components built on Tooltip", () => {
  it("IconWithTooltip's bubble content is in the dark media context", () => {
    render(<IconWithTooltip icon={<svg />} content={<code>quota</code>} isOpen />);
    expect(mediaContextOf(screen.getByText("quota"))).toHaveAttribute(MEDIA, "dark");
  });
});
