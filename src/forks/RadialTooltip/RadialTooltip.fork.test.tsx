/**
 * ui-common's tests for its RadialTooltip fork: the floating card is the dark
 * ChartTooltipSurface, whatever `render` returns, and there is only one.
 * Lab's own tooltip still paints its light card around `render`'s output.
 */
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import {
  RadialChart,
  RadialSlice,
  RadialTooltip as UpstreamRadialTooltip,
} from "@astryxdesign/lab";

import { ChartTooltipSurface } from "../../components/ChartTooltip";
import { RadialTooltip } from "./RadialTooltip";

const pieData = [
  { region: "NA", revenue: 500 },
  { region: "EU", revenue: 300 },
];

let resizeCallback: ResizeObserverCallback | undefined;

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(cb: ResizeObserverCallback) {
        resizeCallback = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

/** Renders `tooltip` in a measured pie and hovers its first slice. */
function hover(tooltip: ReactNode) {
  const { container } = render(
    <RadialChart data={pieData} valueKey="revenue" labelKey="region">
      <RadialSlice colors={["#111111", "#222222"]} />
      {tooltip}
    </RadialChart>,
  );
  act(() => {
    resizeCallback?.(
      [{ contentRect: { width: 600 } } as unknown as ResizeObserverEntry],
      {} as ResizeObserver,
    );
  });
  const svg = container.querySelector("svg")!;
  // jsdom has no SVG coordinate transforms; screen coordinates stand in for
  // SVG units, as in upstream's test.
  Object.defineProperties(svg, {
    createSVGPoint: {
      value: () => ({
        x: 0,
        y: 0,
        matrixTransform() {
          return { x: this.x, y: this.y };
        },
      }),
    },
    getScreenCTM: { value: () => ({ inverse: () => ({}) }) },
  });
  fireEvent.pointerMove(container.querySelector('circle[fill="transparent"]')!, {
    clientX: 400,
    clientY: 200,
    pointerType: "mouse",
  });
  return container;
}

const surfaces = () => document.querySelectorAll(".uic-chart-tooltip-surface");

describe("RadialTooltip fork", () => {
  it("draws the default content on one dark surface", () => {
    hover(<RadialTooltip />);
    expect(surfaces()).toHaveLength(1);
    const surface = surfaces()[0]!;
    expect(surface).toHaveClass("astryx-tooltip");
    expect(surface.querySelector(".uic-chart-tooltip-title")).toHaveTextContent("NA");
    const rows = [...surface.querySelectorAll(".uic-chart-tooltip-item")];
    expect(rows.map((row) => row.textContent)).toEqual(["Value500", "Share63%"]);
  });

  it("puts plain render output inside one dark surface, in the dark media context", () => {
    hover(<RadialTooltip render={(d) => <span>Plain {d.label}</span>} />);
    expect(surfaces()).toHaveLength(1);
    const content = screen.getByText("Plain NA");
    expect(content.closest(".uic-chart-tooltip-surface")).toBe(surfaces()[0]);
    expect(content.closest("[data-astryx-media]")).not.toBeNull();
  });

  it("draws a ChartTooltipSurface returned from render as one balloon", () => {
    hover(
      <RadialTooltip
        render={(d) => (
          <ChartTooltipSurface
            title={d.label}
            items={[{ name: "Sessions", value: String(d.value) }]}
          />
        )}
      />,
    );
    expect(surfaces()).toHaveLength(1);
    expect(screen.getByText("Sessions")).toBeInTheDocument();
  });

  it("is still needed: lab's tooltip paints a light card around render's output", () => {
    hover(<UpstreamRadialTooltip render={() => <span>Upstream</span>} />);
    const card = screen.getByText("Upstream").parentElement!;
    expect(card.style.background).toBe("var(--color-background-popover)");
  });
});
