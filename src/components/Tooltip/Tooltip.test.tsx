/**
 * Tooltip: Astryx's, with the bubble content in a media context.
 *
 * jsdom resolves no `var()` and paints nothing, so `mode="auto"` cannot
 * measure the bubble here and takes the fallback side, "dark" on a light
 * page. The tests read the media attribute, where it sits, and whether the
 * measurement runs; the side `auto` picks on a painted bubble is Astryx's
 * measurement, covered by its own tests.
 */
import { act, render, screen } from "@testing-library/react";
import { Tooltip as AstryxTooltip } from "@astryxdesign/core/Tooltip";
import { afterEach, describe, expect, it, vi } from "vitest";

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

describe("the measurement", () => {
  afterEach(() => vi.restoreAllMocks());

  /** Calls of getComputedStyle on the element MediaTheme measures. */
  function spyOnMeasurement() {
    const spy = vi.spyOn(window, "getComputedStyle");
    return () =>
      spy.mock.calls.filter(
        ([element]) =>
          element instanceof HTMLElement &&
          element.classList.contains("uic-tooltip__content"),
      ).length;
  }

  function Hover({ label }: { label: string }) {
    return (
      <Tooltip content={<code>{label}</code>} delay={0}>
        <button type="button">{label} trigger</button>
      </Tooltip>
    );
  }

  it("does not run for a closed tooltip, however often it renders", () => {
    const measured = spyOnMeasurement();
    const { rerender } = render(<Hover label="a" />);
    rerender(<Hover label="b" />);
    rerender(<Hover label="c" />);
    expect(measured()).toBe(0);
    // A closed bubble keeps a fixed side: the page's opposite before it opens.
    expect(mediaContextOf(screen.getByText("c"))).toHaveAttribute(MEDIA, "dark");
  });

  it("runs while the tooltip is open, and stops when it closes", () => {
    const measured = spyOnMeasurement();
    const { rerender } = render(
      <Tooltip isOpen content={<code>open</code>}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    expect(measured()).toBeGreaterThan(0);

    rerender(
      <Tooltip isOpen={false} content={<code>open</code>}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    const afterClose = measured();
    rerender(
      <Tooltip isOpen={false} content={<code>closed</code>}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    expect(measured()).toBe(afterClose);
    // It keeps the side it showed on.
    expect(mediaContextOf(screen.getByText("closed"))).toHaveAttribute(MEDIA, "dark");
  });

  it("runs once an uncontrolled tooltip opens on focus", async () => {
    const measured = spyOnMeasurement();
    render(<Hover label="focus" />);
    expect(measured()).toBe(0);
    await act(async () => {
      screen.getByRole("button", { name: "focus trigger" }).focus();
    });
    expect(measured()).toBeGreaterThan(0);
  });
});
