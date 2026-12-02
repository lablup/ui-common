/**
 * Tooltip: Astryx's, with the bubble content in a media context.
 *
 * jsdom resolves no `var()` and paints nothing, so `mode="auto"` cannot
 * measure the bubble here and takes MediaTheme's fallback side, "dark". The
 * tests read the media attribute and where it sits; the side `auto` picks on
 * a painted bubble is Astryx's measurement, covered by its own tests.
 */
import { render, screen } from "@testing-library/react";
import { Tooltip as AstryxTooltip } from "@astryxdesign/core/Tooltip";
import { describe, expect, it } from "vitest";

import { IconWithTooltip } from "../IconWithTooltip";
import { Tooltip, useTooltip } from "./Tooltip";

const MEDIA = "data-astryx-media";

function mediaContextOf(element: HTMLElement) {
  return element.closest(`[${MEDIA}]`);
}

function HookTooltip({ content }: { content: string }) {
  const tooltip = useTooltip({ isOpen: true });
  return (
    <>
      <button type="button" ref={tooltip.ref} aria-describedby={tooltip.describedBy}>
        Trigger
      </button>
      {tooltip.renderTooltip(<code>{content}</code>)}
    </>
  );
}

describe("Tooltip", () => {
  it("renders its content inside a media context within the bubble", () => {
    render(
      <Tooltip isOpen content={<code>pnpm install</code>}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    const bubble = screen.getByRole("tooltip", { hidden: true });
    const code = screen.getByText("pnpm install");
    const context = mediaContextOf(code);
    expect(context).not.toBeNull();
    expect(context).toHaveAttribute(MEDIA, "dark");
    expect(bubble).toContainElement(context as HTMLElement);
    // The bubble itself paints the surface and stays outside the context.
    expect(bubble).not.toHaveAttribute(MEDIA);
  });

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

  it("is what Astryx's Tooltip is not: Astryx's leaves the content on the page side", () => {
    render(
      <AstryxTooltip isOpen content={<code>pnpm install</code>}>
        <button type="button">Trigger</button>
      </AstryxTooltip>,
    );
    expect(mediaContextOf(screen.getByText("pnpm install"))).toBeNull();
  });
});

describe("useTooltip", () => {
  it("renders renderTooltip's children inside a media context", () => {
    render(<HookTooltip content="--flag" />);
    const bubble = screen.getByRole("tooltip", { hidden: true });
    const context = mediaContextOf(screen.getByText("--flag"));
    expect(context).toHaveAttribute(MEDIA, "dark");
    expect(bubble).toContainElement(context as HTMLElement);
  });
});

describe("components built on Tooltip", () => {
  it("IconWithTooltip's bubble content is in the media context", () => {
    render(<IconWithTooltip icon={<svg />} content={<code>quota</code>} isOpen />);
    expect(mediaContextOf(screen.getByText("quota"))).toHaveAttribute(MEDIA, "dark");
  });
});
