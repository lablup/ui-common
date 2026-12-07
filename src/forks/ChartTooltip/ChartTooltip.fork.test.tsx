/**
 * ui-common's tests for its ChartTooltip fork: the floating card is the dark
 * ChartTooltipSurface, whatever `render` returns, and there is only one.
 * Lab's own tooltip still paints its light card around `render`'s output.
 */
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { Chart, ChartTooltip as UpstreamChartTooltip } from "@astryxdesign/lab";

import { ChartTooltipSurface } from "../../components/ChartTooltip";
import { ChartTooltip } from "./ChartTooltip";

const data = [
  { month: "Jan", revenue: 10 },
  { month: "Feb", revenue: 20 },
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

/** Renders `tooltip` in a measured chart and hovers its first point. */
function hover(tooltip: ReactNode) {
  const { container } = render(
    <Chart data={data} xKey="month" yKeys={["revenue"]}>
      {tooltip}
    </Chart>,
  );
  act(() => {
    resizeCallback?.(
      [{ contentRect: { width: 464 } } as unknown as ResizeObserverEntry],
      {} as ResizeObserver,
    );
  });
  const svg = container.querySelector("svg")!;
  // jsdom has no SVG coordinate transforms: the pointer maps to (0, 0), the
  // first point.
  Object.defineProperty(svg, "createSVGPoint", {
    value: () => ({ x: 0, y: 0, matrixTransform: () => ({ x: 0, y: 0 }) }),
  });
  fireEvent.pointerMove(container.querySelector('svg > g rect[fill="transparent"]')!, {
    pointerType: "mouse",
  });
  return container;
}

const surfaces = () => document.querySelectorAll(".uic-chart-tooltip-surface");

describe("ChartTooltip fork", () => {
  it("draws the default content on one dark surface", () => {
    hover(<ChartTooltip />);
    expect(surfaces()).toHaveLength(1);
    const surface = surfaces()[0]!;
    expect(surface).toHaveClass("astryx-tooltip");
    expect(surface.querySelector(".uic-chart-tooltip-title")).toHaveTextContent("Jan");
    expect(surface.querySelector(".uic-chart-tooltip-name")).toHaveTextContent(
      "revenue",
    );
    expect(surface.querySelector(".uic-chart-tooltip-value")).toHaveTextContent("10");
  });

  it("puts plain render output inside one dark surface, in the dark media context", () => {
    hover(<ChartTooltip render={(d) => <span>Plain {String(d.month)}</span>} />);
    expect(surfaces()).toHaveLength(1);
    const content = screen.getByText("Plain Jan");
    expect(content.closest(".uic-chart-tooltip-surface")).toBe(surfaces()[0]);
    expect(content.closest("[data-astryx-media]")).not.toBeNull();
  });

  it("draws a ChartTooltipSurface returned from render as one balloon", () => {
    hover(
      <ChartTooltip
        render={(d) => (
          <ChartTooltipSurface
            title={String(d.month)}
            items={[{ name: "Revenue", value: String(d.revenue) }]}
          />
        )}
      />,
    );
    expect(surfaces()).toHaveLength(1);
    expect(surfaces()[0]!.querySelector(".uic-chart-tooltip-title")).toHaveTextContent(
      "Jan",
    );
    expect(screen.getByText("Revenue")).toBeInTheDocument();
  });

  it("shows no card when render returns null", () => {
    hover(<ChartTooltip render={() => null} />);
    expect(surfaces()).toHaveLength(0);
  });

  it("is still needed: lab's tooltip paints a light card around render's output", () => {
    hover(<UpstreamChartTooltip render={() => <span>Upstream</span>} />);
    const card = screen.getByText("Upstream").parentElement!;
    expect(card.style.background).toBe("var(--color-background-popover)");
  });
});
