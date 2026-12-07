/**
 * ChartTooltipSurface / ChartTooltipContent: the Tooltip balloon as a plain
 * box, and the recharts adapter over it.
 *
 * jsdom resolves no `var()` and computes no layout, so these tests read the
 * structure (the theme's tooltip class, the media context, which parts are
 * rendered) and leave the painted pair and the spacing to the stories.
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ChartTooltipSurface } from "./ChartTooltipSurface";
import { ChartTooltipContent } from "./ChartTooltipContent";

const MEDIA = "data-astryx-media";

function surfaceOf(element: HTMLElement) {
  return element.closest(".uic-chart-tooltip-surface");
}

describe("ChartTooltipSurface", () => {
  it("carries the theme's astryx-tooltip class", () => {
    render(<ChartTooltipSurface title="09:00" />);
    expect(surfaceOf(screen.getByText("09:00"))).toHaveClass(
      "astryx-tooltip",
      "uic-chart-tooltip-surface",
    );
  });

  it("keeps the caller's class after its own", () => {
    render(<ChartTooltipSurface className="series-a" title="09:00" />);
    expect(surfaceOf(screen.getByText("09:00"))).toHaveClass("series-a");
    expect(surfaceOf(screen.getByText("09:00"))?.className.split(" ").at(-1)).toBe(
      "series-a",
    );
  });

  it("renders the default layout inside the dark media context", () => {
    render(
      <ChartTooltipSurface
        title="09:00"
        items={[
          { name: "Running", value: "1,284", color: "#FF7A00" },
          { name: "Pending", value: "37" },
        ]}
      />,
    );
    const title = screen.getByText("09:00");
    expect(title.closest(`[${MEDIA}]`)).toHaveAttribute(MEDIA, "dark");
    expect(surfaceOf(title)).not.toHaveAttribute(MEDIA);
    expect(screen.getByText("Running")).toBeInTheDocument();
    expect(screen.getByText("1,284")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("draws a swatch only for an item that has a colour", () => {
    const { container } = render(
      <ChartTooltipSurface
        items={[
          { name: "Running", value: "1", color: "#FF7A00" },
          { name: "Pending", value: "2" },
        ]}
      />,
    );
    const swatches = container.querySelectorAll(".uic-chart-tooltip-swatch");
    expect(swatches).toHaveLength(1);
    expect(swatches[0]).toHaveStyle({ backgroundColor: "#FF7A00" });
  });

  it("renders children instead of the default layout", () => {
    render(
      <ChartTooltipSurface title="ignored">
        <p>Maintenance window</p>
      </ChartTooltipSurface>,
    );
    expect(screen.getByText("Maintenance window")).toBeInTheDocument();
    expect(screen.queryByText("ignored")).toBeNull();
  });
});

describe("ChartTooltipContent", () => {
  it("renders nothing when recharts says inactive", () => {
    const { container } = render(
      <ChartTooltipContent active={false} label="09:00" payload={[]} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("renders without recharts when active is left out", () => {
    render(<ChartTooltipContent label="09:00" />);
    expect(screen.getByText("09:00")).toBeInTheDocument();
  });

  it("turns label into the title and payload into rows with colours", () => {
    render(
      <ChartTooltipContent
        active
        label="09:00"
        payload={[
          { dataKey: "running", name: "Running", value: 1284, color: "#FF7A00" },
          { dataKey: "pending", value: 37, fill: "#6d9cfe" },
        ]}
      />,
    );
    expect(screen.getByText("09:00")).toBeInTheDocument();
    expect(screen.getByText("Running")).toBeInTheDocument();
    // No name: the data key names the row.
    expect(screen.getByText("pending")).toBeInTheDocument();
    expect(screen.getByText("1284")).toBeInTheDocument();
    const swatches = document.querySelectorAll(".uic-chart-tooltip-swatch");
    expect(swatches).toHaveLength(2);
  });

  it("appends unit and lets formatValue and formatLabel replace the text", () => {
    render(
      <ChartTooltipContent
        active
        label="today"
        formatLabel={(label) => `At ${label}`}
        payload={[
          { name: "Quota", value: 62.5, unit: "%" },
          { name: "Storage", value: 42.25 },
        ]}
        formatValue={(value, item) =>
          item.name === "Storage"
            ? `${Number(value).toFixed(1)} GiB`
            : `${value}${item.unit ?? ""}`
        }
      />,
    );
    expect(screen.getByText("At today")).toBeInTheDocument();
    expect(screen.getByText("62.5%")).toBeInTheDocument();
    expect(screen.getByText("42.3 GiB")).toBeInTheDocument();
  });

  it("lets title and items replace the derived ones", () => {
    render(
      <ChartTooltipContent
        active
        label="09:00"
        title="Custom"
        items={[{ name: "Only", value: "1" }]}
        payload={[{ name: "Ignored", value: 2 }]}
      />,
    );
    expect(screen.getByText("Custom")).toBeInTheDocument();
    expect(screen.getByText("Only")).toBeInTheDocument();
    expect(screen.queryByText("Ignored")).toBeNull();
  });

  it("renders nothing for an active tooltip with nothing in it", () => {
    const { container } = render(<ChartTooltipContent active payload={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("falls back to the default layout when a conditional child is false", () => {
    render(
      <ChartTooltipSurface title="09:00" items={[{ name: "Running", value: "1" }]}>
        {false}
      </ChartTooltipSurface>,
    );
    expect(screen.getByText("09:00")).toBeInTheDocument();
    expect(screen.getByText("Running")).toBeInTheDocument();
  });

  it("wraps the content in the host that restores the page's tokens", () => {
    const { container } = render(<ChartTooltipSurface title="09:00" />);
    const content = container.querySelector(".uic-chart-tooltip-content");
    expect(content).not.toBeNull();
    expect(content?.closest("[data-astryx-media]")).toHaveAttribute(
      "data-astryx-media",
      "dark",
    );
  });

  it("passes children through to the surface", () => {
    render(
      <ChartTooltipContent active label="09:00">
        <p>Nothing at this point</p>
      </ChartTooltipContent>,
    );
    expect(screen.getByText("Nothing at this point")).toBeInTheDocument();
    expect(screen.queryByText("09:00")).toBeNull();
  });

  it("renders a non-string unit as a node, not as text", () => {
    const { container } = render(
      <ChartTooltipContent
        active
        payload={[{ name: "Quota", value: 62.5, unit: <span>%</span> }]}
      />,
    );
    expect(container.textContent).toContain("62.5%");
    expect(container.textContent).not.toContain("[object Object]");
    expect(container.querySelector(".uic-chart-tooltip-value span")).not.toBeNull();
  });

  it("leaves the title out when title is null", () => {
    render(
      <ChartTooltipContent
        active
        label="09:00"
        title={null}
        payload={[{ name: "Running", value: 1 }]}
      />,
    );
    expect(screen.queryByText("09:00")).toBeNull();
    expect(screen.getByText("Running")).toBeInTheDocument();
  });
});
