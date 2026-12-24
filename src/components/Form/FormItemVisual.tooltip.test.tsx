/**
 * `Form.Item tooltip` renders behind a hover/focus target after the label,
 * never inline in the label row. Asserted is the contract, not the popup: the
 * help text is not in the label's own text, and a trigger reveals it.
 */
import FormItemVisual from "./FormItemVisual";
import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("FormItemVisual — tooltip", () => {
  it("puts the tooltip text in an overlay layer, not in the label flow", async () => {
    render(
      <FormItemVisual label="Memory" tooltip="Computer memory is temporary.">
        <input aria-label="memory" />
      </FormItemVisual>,
    );
    // Before the first show Astryx keeps only a `hidden` copy of the text,
    // which the trigger's aria-describedby names; nothing of it is in the flow.
    // Before the fix the help text was a bare `<span>` in the label.
    expect(
      screen.getByText("Computer memory is temporary.").closest("[hidden]"),
    ).not.toBeNull();

    // Focus mounts the layer. jsdom implements neither the Popover API nor CSS
    // anchor positioning, so what makes it a TOOLTIP rather than inline prose
    // is the pair of attributes the browser acts on: `role="tooltip"` and
    // `popover`, which keeps it out of the flow until hover/focus opens it.
    const trigger = document.querySelector<HTMLElement>(".uic-form-item__tooltip");
    act(() => trigger?.focus());
    const layer = await screen.findByRole("tooltip", { hidden: true });
    expect(layer).toHaveTextContent("Computer memory is temporary.");
    expect(layer.hasAttribute("popover")).toBe(true);
  });

  it("renders a focusable trigger after the label", () => {
    render(
      <FormItemVisual label="Memory" tooltip="Computer memory is temporary.">
        <input aria-label="memory" />
      </FormItemVisual>,
    );
    const trigger = document.querySelector(".uic-form-item__tooltip");
    expect(trigger).not.toBeNull();
    expect(trigger?.getAttribute("tabindex")).toBe("0");
    // The glyph, not the prose.
    expect(trigger?.textContent).toBe("");
    expect(trigger?.querySelector("svg")).not.toBeNull();
  });

  it("renders no trigger when there is no tooltip", () => {
    render(
      <FormItemVisual label="Memory">
        <input aria-label="memory" />
      </FormItemVisual>,
    );
    expect(document.querySelector(".uic-form-item__tooltip")).toBeNull();
  });

  it("uses antd’s `tooltip.icon` as the trigger glyph when given", () => {
    render(
      <FormItemVisual
        label="Memory"
        tooltip="Computer memory is temporary."
        tooltipIcon={<span data-testid="custom-glyph">i</span>}
      >
        <input aria-label="memory" />
      </FormItemVisual>,
    );
    expect(screen.getByTestId("custom-glyph")).toBeInTheDocument();
  });
});
