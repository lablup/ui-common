/**
 * `showSelectedOptionsTooltip`: the selected labels in a tooltip on the trigger, held shut
 * while the listbox is open, and absent when it has nothing to say.
 */
import { createRef, useState } from "react";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InputGroup } from "@astryxdesign/core/InputGroup";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { MultiSelector, type MultiSelectorOptionType } from "./MultiSelector";

const originalMatches = HTMLElement.prototype.matches;

beforeEach(() => {
  // jsdom has no Popover API: Astryx's own mock, which marks an open popover.
  HTMLElement.prototype.showPopover = vi.fn(function (this: HTMLElement) {
    this.setAttribute("popover-open", "");
    const event = new Event("toggle");
    Object.defineProperty(event, "newState", { value: "open" });
    this.dispatchEvent(event);
  });
  HTMLElement.prototype.hidePopover = vi.fn(function (this: HTMLElement) {
    this.removeAttribute("popover-open");
    const event = new Event("toggle");
    Object.defineProperty(event, "newState", { value: "closed" });
    this.dispatchEvent(event);
  });
  vi.spyOn(HTMLElement.prototype, "matches").mockImplementation(function (
    this: HTMLElement,
    selector: string,
  ) {
    if (selector === ":popover-open") return this.hasAttribute("popover-open");
    return originalMatches.call(this, selector);
  });
  Element.prototype.scrollIntoView = vi.fn();
});

const OPTIONS: MultiSelectorOptionType[] = [
  "plain",
  { value: "north", label: "North" },
  { value: "bare" },
  {
    type: "section",
    title: "Far",
    options: [{ value: "south", label: "South" }],
  },
];

const trigger = () => screen.getByRole("combobox", { name: "Regions" });
/**
 * The tooltip once it has shown, or before then its hidden description: Astryx
 * mounts the bubble on the first show and describes the trigger with a hidden
 * copy of the text until then.
 */
const tooltip = () =>
  screen.queryByRole("tooltip", { hidden: true }) ??
  document.querySelector<HTMLElement>("[data-astryx-tooltip-description]");

describe("MultiSelector showSelectedOptionsTooltip", () => {
  it("lists the selected labels, resolved from options and sections", async () => {
    const user = userEvent.setup();
    render(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        defaultValue={["south", "plain", "bare", "gone"]}
        aria-describedby="hint"
        showSelectedOptionsTooltip
      />,
    );
    expect(tooltip()).toHaveTextContent("South, plain, bare, gone");
    // The tooltip's id joins the trigger's own description, it does not replace it.
    expect(trigger().getAttribute("aria-describedby")?.split(" ")).toEqual(
      expect.arrayContaining(["hint", tooltip()!.id]),
    );

    await user.hover(trigger());
    await waitFor(() => expect(tooltip()).toHaveAttribute("popover-open"));
  });

  it("follows a controlled value, down to none", () => {
    function Controlled() {
      const [value, setValue] = useState<string[] | undefined>(["north"]);
      return (
        <>
          <MultiSelector
            aria-label="Regions"
            options={OPTIONS}
            value={value}
            showSelectedOptionsTooltip
          />
          <button onClick={() => setValue(["north", "south"])}>Two</button>
          <button onClick={() => setValue(undefined)}>Clear</button>
        </>
      );
    }
    render(<Controlled />);
    expect(tooltip()).toHaveTextContent("North");
    act(() => screen.getByRole("button", { name: "Two" }).click());
    expect(tooltip()).toHaveTextContent("North, South");
    act(() => screen.getByRole("button", { name: "Clear" }).click());
    expect(tooltip()).toBeNull();
  });

  it("is held shut while the listbox is open, and still reports onOpenChange", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        defaultValue={["north"]}
        onOpenChange={onOpenChange}
        showSelectedOptionsTooltip
      />,
    );
    await user.hover(trigger());
    await waitFor(() => expect(tooltip()).toHaveAttribute("popover-open"));

    await user.click(trigger());
    await waitFor(() => expect(onOpenChange).toHaveBeenLastCalledWith(true));
    await waitFor(() => expect(tooltip()).not.toHaveAttribute("popover-open"));

    // Hovering the trigger again while the listbox is open does not reopen it.
    await user.unhover(trigger());
    await user.hover(trigger());
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(tooltip()).not.toHaveAttribute("popover-open");

    await user.keyboard("{Escape}");
    await waitFor(() => expect(onOpenChange).toHaveBeenLastCalledWith(false));
    await user.unhover(trigger());
    await user.hover(trigger());
    await waitFor(() => expect(tooltip()).toHaveAttribute("popover-open"));
  });

  it("resolves an option whose disabled carries a reason", () => {
    render(
      <MultiSelector
        aria-label="Regions"
        options={[{ value: "east", label: "East", disabled: { reason: "Busy" } }]}
        defaultValue={["east"]}
        showSelectedOptionsTooltip
      />,
    );
    const id = trigger().getAttribute("aria-describedby");
    expect(document.getElementById(id ?? "")).toHaveTextContent("East");
  });

  it("merges the caller's ref with its anchor", () => {
    const ref = createRef<HTMLElement>();
    render(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        defaultValue={["north"]}
        ref={ref}
        showSelectedOptionsTooltip
      />,
    );
    expect(ref.current).toBe(trigger());
    expect(tooltip()).toHaveTextContent("North");
  });

  it("renders no tooltip with nothing selected, when disabled, or when off", () => {
    const { rerender } = render(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        showSelectedOptionsTooltip
      />,
    );
    expect(tooltip()).toBeNull();

    rerender(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        defaultValue={["north"]}
        disabled
        showSelectedOptionsTooltip
      />,
    );
    expect(tooltip()).toBeNull();

    rerender(
      <MultiSelector aria-label="Regions" options={OPTIONS} defaultValue={["north"]} />,
    );
    expect(tooltip()).toBeNull();
    expect(trigger()).not.toHaveAttribute("aria-describedby");
  });

  it("keeps the disabled message's description on a disabled trigger", () => {
    render(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        defaultValue={["north"]}
        disabled
        disabledMessage="Pick a zone first"
        showSelectedOptionsTooltip
      />,
    );
    const describedBy = trigger().getAttribute("aria-describedby") ?? "";
    expect(describedBy).not.toBe("");
    const described = describedBy
      .split(" ")
      .map((id) => document.getElementById(id)?.textContent)
      .join(" ");
    expect(described).toContain("Pick a zone first");
    expect(described).not.toContain("North");
  });

  it("keeps the trigger's own description as it changes, and after the tooltip goes", () => {
    const { rerender } = render(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        value={["north"]}
        showSelectedOptionsTooltip
      />,
    );
    const ids = () => trigger().getAttribute("aria-describedby")?.split(" ") ?? [];
    const tooltipId = tooltip()!.id;
    expect(ids()).toContain(tooltipId);

    rerender(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        value={["north"]}
        aria-describedby="err"
        showSelectedOptionsTooltip
      />,
    );
    expect(ids()).toEqual(expect.arrayContaining(["err", tooltipId]));

    rerender(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        value={[]}
        aria-describedby="err"
        showSelectedOptionsTooltip
      />,
    );
    expect(tooltip()).toBeNull();
    expect(ids()).toEqual(["err"]);
  });

  it("does not re-attach the caller's callback ref on re-render", () => {
    const ref = vi.fn();
    const { rerender } = render(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        value={["north"]}
        ref={ref}
        showSelectedOptionsTooltip
      />,
    );
    rerender(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        value={["north", "south"]}
        ref={ref}
        showSelectedOptionsTooltip
      />,
    );
    expect(ref).toHaveBeenCalledTimes(1);
    expect(ref).toHaveBeenCalledWith(trigger());
  });

  it("renders no tooltip inside a disabled InputGroup, from the first commit", () => {
    // Records every node and describedby written, even ones removed a render later.
    const observer = new MutationObserver(() => {});
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributeFilter: ["aria-describedby"],
    });
    render(
      <InputGroup label="Area" isDisabled>
        <MultiSelector
          aria-label="Regions"
          options={OPTIONS}
          defaultValue={["north"]}
          showSelectedOptionsTooltip
        />
      </InputGroup>,
    );
    const records = observer.takeRecords();
    observer.disconnect();
    // In a group, the group's label names the trigger.
    const combobox = screen.getByRole("combobox");
    expect(combobox).toHaveAttribute("aria-disabled", "true");
    expect(tooltip()).toBeNull();
    expect(combobox).not.toHaveAttribute("aria-describedby");
    const addedTooltip = records.some((record) =>
      [...record.addedNodes].some(
        (node) =>
          node instanceof Element &&
          (node.matches('[role="tooltip"]') ||
            !!node.querySelector('[role="tooltip"]')),
      ),
    );
    expect(addedTooltip).toBe(false);
    expect(
      records.some(
        (record) => record.target === combobox && record.type === "attributes",
      ),
    ).toBe(false);
  });

  it("stays shut when showSelectedOptionsTooltip is turned on while the listbox is open", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <MultiSelector aria-label="Regions" options={OPTIONS} defaultValue={["north"]} />,
    );
    await user.click(trigger());
    await waitFor(() => expect(trigger()).toHaveAttribute("aria-expanded", "true"));

    rerender(
      <MultiSelector
        aria-label="Regions"
        options={OPTIONS}
        defaultValue={["north"]}
        showSelectedOptionsTooltip
      />,
    );
    await user.unhover(trigger());
    await user.hover(trigger());
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(tooltip()).not.toHaveAttribute("popover-open");
  });

  it("follows a replaced trigger element's aria-disabled", async () => {
    const props = {
      "aria-label": "Regions",
      options: OPTIONS,
      defaultValue: ["north"],
      showSelectedOptionsTooltip: true,
    };
    const { rerender } = render(
      <InputGroup label="Area" isDisabled>
        <MultiSelector {...props} renderTrigger={(p) => <button {...p}>Pick</button>} />
      </InputGroup>,
    );
    expect(tooltip()).toBeNull();

    // Dropping renderTrigger puts Astryx's own (disabled) trigger in its place.
    rerender(
      <InputGroup label="Area" isDisabled>
        <MultiSelector {...props} />
      </InputGroup>,
    );
    const combobox = screen.getByRole("combobox");
    expect(combobox).toHaveAttribute("aria-disabled", "true");
    expect(tooltip()).toBeNull();
    expect(combobox).not.toHaveAttribute("aria-describedby");

    rerender(
      <InputGroup label="Area">
        <MultiSelector {...props} />
      </InputGroup>,
    );
    // A later change of the same element arrives through the MutationObserver.
    await waitFor(() => expect(tooltip()).toHaveTextContent("North"));
  });
});

describe("MultiSelector showSelectedOptionsTooltip content", () => {
  const TIERS: MultiSelectorOptionType[] = [
    { value: "user:sessions", label: "Sessions" },
    { value: "admin:sessions", label: "Sessions" },
  ];

  it("renders content(items) with the selection as formatValue receives it", async () => {
    const user = userEvent.setup();
    const content = vi.fn((items: { value: string; label: string }[]) => (
      <strong>
        {items
          .map((item) =>
            item.value.startsWith("admin:") ? `${item.label} (Admin)` : item.label,
          )
          .join(" / ")}
      </strong>
    ));
    render(
      <MultiSelector
        aria-label="Regions"
        options={[...TIERS, ...OPTIONS]}
        defaultValue={["admin:sessions", "user:sessions", "gone"]}
        aria-describedby="hint"
        showSelectedOptionsTooltip={{ content }}
      />,
    );
    expect(content).toHaveBeenLastCalledWith([
      { value: "admin:sessions", label: "Sessions" },
      { value: "user:sessions", label: "Sessions" },
      { value: "gone", label: "gone" },
    ]);
    expect(tooltip()).toHaveTextContent("Sessions (Admin) / Sessions / gone");
    expect(tooltip()!.querySelector("strong")).not.toBeNull();
    expect(trigger().getAttribute("aria-describedby")?.split(" ")).toEqual(
      expect.arrayContaining(["hint", tooltip()!.id]),
    );

    await user.hover(trigger());
    await waitFor(() => expect(tooltip()).toHaveAttribute("popover-open"));
  });

  it("keeps the joined labels with true, and renders none with false", () => {
    const props = {
      "aria-label": "Regions",
      options: TIERS,
      defaultValue: ["user:sessions", "admin:sessions"],
    };
    const { rerender } = render(
      <MultiSelector {...props} showSelectedOptionsTooltip />,
    );
    expect(tooltip()).toHaveTextContent("Sessions, Sessions");

    rerender(<MultiSelector {...props} showSelectedOptionsTooltip={false} />);
    expect(tooltip()).toBeNull();
    expect(trigger()).not.toHaveAttribute("aria-describedby");
  });

  it("is not called with nothing selected or when disabled", () => {
    const content = vi.fn(() => "never");
    const { unmount } = render(
      <MultiSelector
        aria-label="Regions"
        options={TIERS}
        showSelectedOptionsTooltip={{ content }}
      />,
    );
    expect(tooltip()).toBeNull();
    unmount();

    render(
      <MultiSelector
        aria-label="Regions"
        options={TIERS}
        defaultValue={["user:sessions"]}
        disabled
        showSelectedOptionsTooltip={{ content }}
      />,
    );
    expect(tooltip()).toBeNull();
    expect(content).not.toHaveBeenCalled();
  });

  it("is not called under a disabled InputGroup", () => {
    const content = vi.fn(() => "never");
    render(
      <InputGroup label="Area" isDisabled>
        <MultiSelector
          aria-label="Regions"
          options={TIERS}
          defaultValue={["user:sessions"]}
          showSelectedOptionsTooltip={{ content }}
        />
      </InputGroup>,
    );
    expect(tooltip()).toBeNull();
    expect(content).not.toHaveBeenCalled();
  });
});
