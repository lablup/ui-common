/**
 * ChartTooltipSurface as the `render` of lab's ChartTooltip / RadialTooltip.
 *
 * ChartTooltip.css hides lab's card by redefining the tokens it paints with on
 * the surface's parent. jsdom evaluates neither `@layer` nor `:has()`, so this
 * holds lab to the DOM the rule relies on; the story checks the paint.
 */
import type { ReactNode } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  Chart,
  ChartTooltip,
  RadialChart,
  RadialSlice,
  RadialTooltip,
} from "../../astryx/lab";
import { ChartTooltipSurface } from "./ChartTooltipSurface";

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

function measure(width: number) {
  act(() => {
    resizeCallback?.(
      [{ contentRect: { width } } as unknown as ResizeObserverEntry],
      {} as ResizeObserver,
    );
  });
}

/** Renders a line chart and hovers its first point (jsdom maps it to 0, 0). */
function hoverChart(tooltip: ReactNode) {
  const { container } = render(
    <Chart
      data={[
        { month: "Jan", revenue: 10 },
        { month: "Feb", revenue: 20 },
      ]}
      xKey="month"
      yKeys={["revenue"]}
    >
      {tooltip}
    </Chart>,
  );
  measure(464);
  Object.defineProperty(container.querySelector("svg")!, "createSVGPoint", {
    value: () => ({ x: 0, y: 0, matrixTransform: () => ({ x: 0, y: 0 }) }),
  });
  fireEvent.pointerMove(container.querySelector('svg > g rect[fill="transparent"]')!, {
    pointerType: "mouse",
  });
}

/** Renders a pie and hovers its first slice. */
function hoverPie(tooltip: ReactNode) {
  const { container } = render(
    <RadialChart
      data={[
        { region: "NA", revenue: 500 },
        { region: "EU", revenue: 300 },
      ]}
      valueKey="revenue"
      labelKey="region"
    >
      <RadialSlice colors={["#111111", "#222222"]} />
      {tooltip}
    </RadialChart>,
  );
  measure(600);
  Object.defineProperties(container.querySelector("svg")!, {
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
}

/** The lab card around the surface: its parent, painted with the three tokens. */
function expectCardAround(title: string) {
  const surface = screen.getByText(title).closest(".uic-chart-tooltip-surface");
  expect(surface).not.toBeNull();
  const card = surface!.parentElement!;
  expect(card.style.background).toBe("var(--color-background-popover)");
  expect(card.style.border).toContain("var(--color-border)");
  expect(card.style.boxShadow).toBe("var(--shadow-med)");
}

describe("ChartTooltipSurface in a lab tooltip", () => {
  it("is a direct child of lab ChartTooltip's card", () => {
    hoverChart(
      <ChartTooltip
        render={(d) => (
          <ChartTooltipSurface
            title={`Month ${String(d.month)}`}
            items={[{ name: "Revenue", value: String(d.revenue) }]}
          />
        )}
      />,
    );
    expectCardAround("Month Jan");
  });

  it("is a direct child of lab RadialTooltip's card", () => {
    hoverPie(
      <RadialTooltip
        render={(slice) => <ChartTooltipSurface title={`Region ${slice.label}`} />}
      />,
    );
    expectCardAround("Region NA");
  });

  it("clears those three tokens on the surface's parent and restores them inside", () => {
    const css = readFileSync(join(__dirname, "ChartTooltip.css"), "utf8");
    const card = /:where\(:has\(> \.uic-chart-tooltip-surface\)\) \{([^}]*)\}/.exec(
      css,
    );
    expect(card?.[1]).toContain("--color-background-popover: transparent;");
    expect(card?.[1]).toContain("--color-border: transparent;");
    expect(card?.[1]).toContain("--shadow-med: none;");
    const content = /\.uic-chart-tooltip-content \{([^}]*)\}/.exec(css);
    expect(content?.[1]).toContain(
      "--color-background-popover: var(--chart-tooltip-page-popover);",
    );
    expect(content?.[1]).toContain("--color-border: var(--chart-tooltip-page-border);");
    expect(content?.[1]).toContain("--shadow-med: var(--chart-tooltip-page-shadow);");
  });
});
