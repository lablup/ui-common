/**
 * Tooltip: Astryx's, with a dark bubble whose content renders in
 * `MediaTheme mode="dark"`.
 *
 * jsdom resolves no `var()`, so these tests read the media attribute and
 * where it sits; the painted bubble is checked in the browser by the stories
 * (their play functions and visual baselines).
 */
import { render, screen } from "@testing-library/react";
import { Tooltip as AstryxTooltip } from "@astryxdesign/core/Tooltip";
import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { describe, expect, it } from "vitest";

import { IconWithTooltip } from "../IconWithTooltip";
import { Tooltip, useTooltip } from "./Tooltip";

const MEDIA = "data-astryx-media";

function mediaContextOf(element: HTMLElement) {
  return element.closest(`[${MEDIA}]`);
}

/**
 * The element a trigger's `aria-describedby` names. Since Astryx 0.7.26 that
 * is the bubble's content once the tooltip has shown, and before then a hidden
 * copy of the content beside the trigger (the bubble mounts on the first show).
 */
function describingElement(trigger: HTMLElement): HTMLElement {
  const id = trigger.getAttribute("aria-describedby");
  const element = id ? document.getElementById(id) : null;
  expect(element).not.toBeNull();
  return element as HTMLElement;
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
    const context = mediaContextOf(screen.getByText("pnpm install"));
    expect(context).toHaveAttribute(MEDIA, "dark");
    const bubble = describingElement(screen.getByRole("button", { name: "Trigger" }));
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
    const context = mediaContextOf(screen.getByText("--flag"));
    expect(context).toHaveAttribute(MEDIA, "dark");
    const bubble = describingElement(screen.getByRole("button", { name: "Trigger" }));
    expect(bubble).toContainElement(context as HTMLElement);
  });
});

describe("Tooltip", () => {
  it("keeps the trigger described by the bubble", () => {
    render(
      <Tooltip isOpen content="Copies the command">
        <button type="button">Copy</button>
      </Tooltip>,
    );
    const bubble = screen.getByRole("tooltip", { hidden: true });
    const description = describingElement(screen.getByRole("button", { name: "Copy" }));
    expect(bubble).toContainElement(description);
    expect(description).toHaveTextContent("Copies the command");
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
