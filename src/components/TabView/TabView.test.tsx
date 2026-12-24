import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { TabView, type TabViewProps } from "./TabView";

const items = [
  { value: "a", label: "Alpha", content: <p>alpha body</p> },
  { value: "b", label: "Beta", content: <p>beta body</p> },
  { value: "c", label: "Gamma", content: <p>gamma body</p> },
];

const setup = (props: Partial<TabViewProps> = {}) =>
  render(<TabView aria-label="Letters" items={items} {...props} />);

const tab = (name: string) => screen.getByRole("tab", { name });

describe("TabView", () => {
  it("names the strip and ties every tab to a panel that exists", () => {
    const { container } = setup();
    expect(screen.getByRole("tablist", { name: "Letters" })).toBeInTheDocument();
    for (const el of screen.getAllByRole("tab")) {
      const panel = container.querySelector(
        `[id="${el.getAttribute("aria-controls") ?? ""}"]`,
      );
      expect(panel).toHaveAttribute("role", "tabpanel");
      expect(panel).toHaveAttribute("aria-labelledby", el.id);
    }
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    expect(screen.getByRole("tabpanel", { name: "Alpha" })).toHaveTextContent(
      "alpha body",
    );
  });

  it("switches on its own while value is not set, mounting only the selected content", () => {
    const onChange = vi.fn();
    setup({ defaultValue: "b", onChange });
    expect(screen.getByText("beta body")).toBeVisible();
    fireEvent.click(tab("Gamma"));
    expect(onChange).toHaveBeenCalledExactlyOnceWith("c");
    expect(screen.getByText("gamma body")).toBeVisible();
    expect(screen.queryByText("beta body")).not.toBeInTheDocument();
  });

  it("follows value when it is controlled", () => {
    const onChange = vi.fn();
    const { rerender } = setup({ value: "a", onChange });
    fireEvent.click(tab("Beta"));
    expect(onChange).toHaveBeenCalledWith("b");
    expect(tab("Alpha")).toHaveAttribute("aria-selected", "true");
    rerender(<TabView aria-label="Letters" items={items} value="b" />);
    expect(tab("Beta")).toHaveAttribute("aria-selected", "true");
  });

  it("does not report a click on the selected tab", () => {
    const onChange = vi.fn();
    setup({ onChange });
    fireEvent.click(tab("Alpha"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("moves with the arrow, Home and End keys", () => {
    setup();
    tab("Alpha").focus();
    fireEvent.keyDown(tab("Alpha"), { key: "ArrowRight" });
    expect(tab("Beta")).toHaveFocus();
    fireEvent.keyDown(tab("Beta"), { key: "End" });
    expect(tab("Gamma")).toHaveFocus();
    fireEvent.keyDown(tab("Gamma"), { key: "Home" });
    expect(tab("Alpha")).toHaveFocus();
  });

  it("falls back to the first tab when the selected item leaves", () => {
    const { rerender } = setup({ defaultValue: "c" });
    rerender(<TabView aria-label="Letters" items={items.slice(0, 2)} />);
    expect(tab("Alpha")).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("alpha body")).toBeVisible();
  });

  it("selects nothing for a controlled value no item has, and renders nothing without items", () => {
    const { container, rerender } = setup({ value: "gone" });
    expect(screen.queryByRole("tab", { selected: true })).toBeNull();
    expect(screen.queryByRole("tabpanel")).toBeNull();
    rerender(<TabView aria-label="Letters" items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("keeps two views with the same values apart, without an Astryx warning", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <>
        <TabView aria-label="One" items={items} />
        <TabView aria-label="Two" items={items} />
      </>,
    );
    const ids = screen.getAllByRole("tab").map((el) => el.id);
    expect(new Set(ids).size).toBe(6);
    expect(warn).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    warn.mockRestore();
    error.mockRestore();
  });

  it("renders the strip alone and points at the caller's panels", () => {
    setup({
      hasPanel: false,
      items: items.map((item) => ({ ...item, panelId: "mine" })),
    });
    expect(screen.queryByRole("tabpanel")).not.toBeInTheDocument();
    expect(tab("Beta")).toHaveAttribute("aria-controls", "mine");
  });

  it("puts the end content beside the strip, outside the tablist", () => {
    setup({ stripEndContent: <button type="button">All tabs</button> });
    const strip = screen.getByRole("tablist");
    const end = screen.getByRole("button", { name: "All tabs" });
    expect(strip).not.toContainElement(end);
    expect(end.parentElement).toContainElement(strip);
  });

  it("marks the look and passes attributes to the root", () => {
    const { container } = setup({
      variant: "segmented",
      isFullHeight: true,
      className: "extra",
      stripClassName: "strip",
      panelClassName: "panel",
    });
    expect(container.firstElementChild).toHaveClass(
      "uic-tab-view--full-height",
      "extra",
    );
    expect(container.querySelector(".strip")).toHaveClass(
      "uic-tab-view__strip--segmented",
    );
    expect(screen.getByRole("tabpanel")).toHaveClass("panel");
  });

  // The segmented look hides the underline by its place in Astryx's tab.
  it("finds the underline as the last child of Astryx's tab", () => {
    setup();
    expect(tab("Alpha").lastElementChild).toHaveClass("astryx-tab-indicator");
  });
});
