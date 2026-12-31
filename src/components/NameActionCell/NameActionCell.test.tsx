import { useState, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";

import { uiCommonMessages } from "../../i18n/messages";
import { captureUnhandledRejections } from "../../test/captureUnhandledRejections";
import { NameActionCell, type NameAction } from "./NameActionCell";

// jsdom lays nothing out: the cell's width is set here, and a resize is
// reported by calling the observers.
let cellWidth = 800;
const observers = new Set<() => void>();

beforeEach(() => {
  cellWidth = 800;
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(function (
    this: HTMLElement,
  ) {
    return this.classList.contains("uic-name-action-cell") ? cellWidth : 0;
  });
  vi.stubGlobal(
    "ResizeObserver",
    class {
      private notify: () => void;
      private target: Element | null = null;
      constructor(callback: ResizeObserverCallback) {
        this.notify = () => {
          if (!this.target?.classList.contains("uic-name-action-cell")) return;
          callback(
            [{ contentRect: { width: cellWidth } } as ResizeObserverEntry],
            this as unknown as ResizeObserver,
          );
        };
      }
      observe(target: Element) {
        this.target = target;
        observers.add(this.notify);
      }
      unobserve() {}
      disconnect() {
        observers.delete(this.notify);
      }
    },
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  observers.clear();
});

const resizeTo = async (width: number) => {
  cellWidth = width;
  await act(async () => {
    observers.forEach((notify) => notify());
    await new Promise((resolve) => requestAnimationFrame(resolve));
  });
};

const icon = <svg aria-hidden />;
const edit: NameAction = { key: "edit", label: "Edit", icon };
const share: NameAction = { key: "share", label: "Share", icon };
const remove: NameAction = { key: "remove", label: "Remove", icon, tone: "danger" };

const button = (name: string) => screen.getByRole("button", { name });
const openMenu = async () => {
  await userEvent.click(button("More actions"));
  return screen.findByRole("menu");
};
const menuItem = (name: string) => screen.getByRole("menuitem", { name });

const deferred = () => {
  let resolve!: () => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<void>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

describe("NameActionCell", () => {
  it("shows the name with its actions as named buttons, skipping falsy entries", async () => {
    const onClick = vi.fn();
    render(
      <NameActionCell actions={[{ ...edit, onClick }, false, null, undefined]}>
        report
      </NameActionCell>,
    );
    expect(screen.getByText("report")).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toEqual([button("Edit")]);
    await userEvent.click(button("Edit"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("draws no action group without actions", () => {
    const { container } = render(<NameActionCell>report</NameActionCell>);
    expect(container.querySelector(".uic-name-action-cell__actions")).toBeNull();
  });

  it("passes DOM props and its class to the cell", () => {
    render(
      <NameActionCell
        data-testid="cell"
        className="mine"
        actionsClassName="mine-too"
        actionsVisibility="hover"
        actions={[edit]}
      >
        report
      </NameActionCell>,
    );
    expect(screen.getByTestId("cell")).toHaveClass(
      "uic-name-action-cell",
      "uic-name-action-cell--reveal",
      "mine",
    );
    expect(button("Edit").closest(".uic-name-action-cell__actions")).toHaveClass(
      "mine-too",
    );
  });

  it("shows the label on an action without an icon", () => {
    render(
      <NameActionCell actions={[{ key: "edit", label: "Edit" }]}>r</NameActionCell>,
    );
    expect(button("Edit")).toHaveTextContent("Edit");
  });

  it("keeps the button pending until clickAction settles", async () => {
    const work = deferred();
    render(
      <NameActionCell actions={[{ ...edit, clickAction: () => work.promise }]}>
        report
      </NameActionCell>,
    );
    await userEvent.click(button("Edit"));
    expect(button("Edit")).toHaveAttribute("aria-busy", "true");
    await act(async () => work.resolve());
    await waitFor(() =>
      expect(button("Edit")).not.toHaveAttribute("aria-busy", "true"),
    );
  });

  it("shows progress it does not own with isLoading", () => {
    render(<NameActionCell actions={[{ ...edit, isLoading: true }]}>r</NameActionCell>);
    expect(button("Edit")).toHaveAttribute("aria-busy", "true");
  });

  it("keeps a disabled action focusable, with its reason, and does not run or ask", async () => {
    const onClick = vi.fn();
    render(
      <NameActionCell
        actions={[
          {
            ...edit,
            onClick,
            isDisabled: true,
            disabledMessage: "Only the owner can edit",
            confirm: { title: "Edit?" },
          },
        ]}
      >
        report
      </NameActionCell>,
    );
    expect(button("Edit")).toHaveAttribute("aria-disabled", "true");
    await userEvent.tab();
    expect(button("Edit")).toHaveFocus();
    expect(await screen.findByText("Only the owner can edit")).toBeInTheDocument();
    await userEvent.keyboard("{Enter}");
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.queryByText("Edit?")).not.toBeInTheDocument();
  });

  it("translates the more button, and takes moreLabel over it", () => {
    const actions = [{ ...edit, isMenuOnly: true }];
    const { rerender } = render(
      <InternationalizationProvider locale="ko-KR" messages={uiCommonMessages}>
        <NameActionCell actions={actions}>report</NameActionCell>
      </InternationalizationProvider>,
    );
    expect(button("추가 작업")).toBeInTheDocument();
    rerender(
      <NameActionCell actions={actions} moreLabel="Row menu">
        report
      </NameActionCell>,
    );
    expect(button("Row menu")).toBeInTheDocument();
  });
});

describe("NameActionCell folding", () => {
  it("folds what no longer fits as the cell narrows, and brings it back", async () => {
    render(<NameActionCell actions={[edit, share, remove]}>report</NameActionCell>);
    expect(screen.getAllByRole("button")).toHaveLength(3);

    // 40 for the name leaves 60: one 28 px button beside the more button.
    await resizeTo(100);
    expect(button("Edit")).toBeInTheDocument();
    await openMenu();
    expect(screen.getAllByRole("menuitem").map((item) => item.textContent)).toEqual([
      "Share",
      "Remove",
    ]);
    expect(menuItem("Remove")).toHaveAttribute("data-variant", "destructive");

    await resizeTo(800);
    expect(screen.queryByRole("button", { name: "More actions" })).toBeNull();
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });

  it("counts the gap between the name and the actions", async () => {
    render(
      <NameActionCell actions={[edit, share, remove]} style={{ columnGap: 8 }}>
        report
      </NameActionCell>,
    );
    // 40 for the name, 8 for the gap, three buttons of 28.
    await resizeTo(132);
    expect(screen.queryByRole("button", { name: "More actions" })).toBeNull();
    await resizeTo(131);
    expect(button("More actions")).toBeInTheDocument();
  });

  it("settles when the cell's rounded and real widths disagree about what fits", async () => {
    render(<NameActionCell actions={[edit, share, remove]}>report</NameActionCell>);
    // Three buttons of 28 beside a name of 40 need 124.
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(124);
    await resizeTo(123.6);
    expect(button("More actions")).toBeInTheDocument();
  });

  it("keeps minNameWidth for the name and minVisibleActions as buttons", () => {
    cellWidth = 200;
    const { rerender } = render(
      <NameActionCell actions={[edit, share]} minNameWidth={200}>
        report
      </NameActionCell>,
    );
    expect(screen.getAllByRole("button")).toEqual([button("More actions")]);
    rerender(
      <NameActionCell
        actions={[edit, share, remove]}
        minNameWidth={200}
        minVisibleActions={1}
      >
        report
      </NameActionCell>,
    );
    expect(screen.getAllByRole("button")).toEqual([
      button("Edit"),
      button("More actions"),
    ]);
  });

  it("keeps menu-only actions in the menu, after a divider", async () => {
    cellWidth = 100;
    render(
      <NameActionCell actions={[{ ...remove, isMenuOnly: true }, edit, share]}>
        report
      </NameActionCell>,
    );
    const menu = await openMenu();
    expect(within(menu).getAllByRole("menuitem").at(-1)).toHaveTextContent("Remove");
    expect(within(menu).getByRole("separator")).toBeInTheDocument();
  });

  it("measures again when the menu-only action that took room goes away", () => {
    cellWidth = 40;
    const { rerender } = render(
      <NameActionCell actions={[edit, { ...remove, isMenuOnly: true }]}>
        r
      </NameActionCell>,
    );
    expect(screen.queryByRole("button", { name: "Edit" })).toBeNull();
    rerender(<NameActionCell actions={[edit]}>r</NameActionCell>);
    expect(screen.getAllByRole("button")).toEqual([button("Edit")]);
  });

  it("runs a menu action, with the more button pending meanwhile", async () => {
    const work = deferred();
    const onClick = vi.fn();
    render(
      <NameActionCell
        actions={[
          { ...edit, isMenuOnly: true, onClick, clickAction: () => work.promise },
        ]}
      >
        report
      </NameActionCell>,
    );
    await openMenu();
    await userEvent.click(menuItem("Edit"));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(button("More actions")).toHaveAttribute("aria-busy", "true");
    await act(async () => work.resolve());
    await waitFor(() =>
      expect(button("More actions")).not.toHaveAttribute("aria-busy", "true"),
    );
  });

  it("opens the menu and runs an action from the keyboard", async () => {
    const onClick = vi.fn();
    render(
      <NameActionCell
        actions={[
          { ...edit, isMenuOnly: true },
          { ...share, isMenuOnly: true, onClick },
        ]}
      >
        report
      </NameActionCell>,
    );
    await userEvent.tab();
    expect(button("More actions")).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(menuItem("Edit")).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("says in the menu why an action is disabled", async () => {
    render(
      <NameActionCell
        actions={[
          {
            ...edit,
            isMenuOnly: true,
            isDisabled: true,
            disabledMessage: "Not allowed",
          },
        ]}
      >
        report
      </NameActionCell>,
    );
    await openMenu();
    const label = screen.getByText("Edit");
    expect(label.closest('[aria-disabled="true"]')).not.toBeNull();
    await userEvent.hover(label, { pointerEventsCheck: 0 });
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Not allowed");
  });

  it("says it to the keyboard too, on the row that takes the focus", async () => {
    render(
      <NameActionCell
        actions={[
          { ...share, isMenuOnly: true },
          {
            ...edit,
            isMenuOnly: true,
            isDisabled: true,
            disabledMessage: "Not allowed",
          },
        ]}
      >
        report
      </NameActionCell>,
    );
    button("More actions").focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(menuItem("Share")).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}");
    const row = screen.getByRole("menuitem", { name: /^Edit/ });
    expect(row).toHaveFocus();
    expect(row).toHaveAccessibleDescription("Not allowed");
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });
});

describe("NameActionCell confirm", () => {
  const asking = (over: Partial<NameAction> = {}): NameAction => ({
    ...remove,
    confirm: { title: "Remove the member?", actionLabel: "Yes, remove" },
    ...over,
  });

  it("asks on the button, stays open while the action runs, then closes", async () => {
    const work = deferred();
    const clickAction = vi.fn(() => work.promise);
    render(<NameActionCell actions={[asking({ clickAction })]}>report</NameActionCell>);
    await userEvent.click(button("Remove"));
    expect(clickAction).not.toHaveBeenCalled();
    await userEvent.click(button("Yes, remove"));
    expect(clickAction).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await act(async () => work.resolve());
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("names the popover by its question", async () => {
    render(<NameActionCell actions={[asking()]}>report</NameActionCell>);
    await userEvent.click(button("Remove"));
    expect(
      screen.getByRole("dialog", { name: "Remove the member?" }),
    ).toBeInTheDocument();
  });

  it("asks from the menu in an alert dialog, with the catalog's labels", async () => {
    const onClick = vi.fn();
    const onCancel = vi.fn();
    render(
      <NameActionCell
        actions={[
          asking({
            isMenuOnly: true,
            onClick,
            confirm: { title: "Remove the member?", onCancel },
          }),
        ]}
      >
        report
      </NameActionCell>,
    );
    await openMenu();
    await userEvent.click(menuItem("Remove"));
    const dialog = await screen.findByRole("alertdialog", {
      name: "Remove the member?",
    });
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.queryByRole("alertdialog")).toBeNull();

    await openMenu();
    await userEvent.click(menuItem("Remove"));
    await userEvent.click(await screen.findByRole("button", { name: "Confirm" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });

  it("keeps the dialog open when the action fails", async () => {
    const reasons = captureUnhandledRejections();
    const failure = new Error("refused");
    render(
      <NameActionCell
        actions={[
          asking({ isMenuOnly: true, clickAction: () => Promise.reject(failure) }),
        ]}
      >
        report
      </NameActionCell>,
    );
    await openMenu();
    await userEvent.click(menuItem("Remove"));
    await userEvent.click(await screen.findByRole("button", { name: "Yes, remove" }));
    await waitFor(() => expect(reasons).toEqual([failure]));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(button("Yes, remove")).not.toHaveAttribute("aria-busy", "true");
  });

  it.each(["button", "menu"])(
    "keeps the question asked from the %s through a refresh of the row",
    async (from) => {
      const stale = vi.fn();
      const fresh = vi.fn();
      const row = (onClick: () => void) => (
        <NameActionCell
          actions={[edit, asking({ isMenuOnly: from === "menu", onClick })]}
        >
          report
        </NameActionCell>
      );
      const { rerender } = render(row(stale));
      if (from === "menu") {
        await openMenu();
        await userEvent.click(menuItem("Remove"));
      } else {
        await userEvent.click(button("Remove"));
      }
      rerender(row(fresh));
      await userEvent.click(await screen.findByRole("button", { name: "Yes, remove" }));
      expect(stale).not.toHaveBeenCalled();
      expect(fresh).toHaveBeenCalledTimes(1);
    },
  );

  it("keeps a question from the menu open when the action becomes a button", async () => {
    cellWidth = 100;
    render(<NameActionCell actions={[edit, share, asking()]}>report</NameActionCell>);
    await openMenu();
    await userEvent.click(menuItem("Remove"));
    await screen.findByRole("alertdialog");
    await resizeTo(800);
    expect(screen.queryByRole("button", { name: "More actions" })).toBeNull();
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it("moves an open, running question into a dialog when its button folds away", async () => {
    const work = deferred();
    const clickAction = vi.fn(() => work.promise);
    render(
      <NameActionCell actions={[edit, share, asking({ clickAction })]}>
        report
      </NameActionCell>,
    );
    await userEvent.click(button("Remove"));
    await userEvent.click(button("Yes, remove"));
    await resizeTo(100);
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(button("Yes, remove")).toHaveAttribute("aria-busy", "true");
    await act(async () => work.resolve());
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    expect(clickAction).toHaveBeenCalledTimes(1);
  });

  it.each(["button", "menu"])(
    "lets the action finish when the row goes away (asked from the %s)",
    async (from) => {
      const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
      const reasons = captureUnhandledRejections();
      const work = deferred();
      const done = vi.fn();
      const clickAction = () => work.promise.then(done);
      const { unmount } = render(
        <NameActionCell
          actions={[asking({ isMenuOnly: from === "menu", clickAction })]}
        >
          report
        </NameActionCell>,
      );
      if (from === "menu") {
        await openMenu();
        await userEvent.click(menuItem("Remove"));
      } else {
        await userEvent.click(button("Remove"));
      }
      await userEvent.click(await screen.findByRole("button", { name: "Yes, remove" }));
      unmount();
      await act(async () => {
        work.resolve();
        await new Promise((resolve) => setTimeout(resolve, 0));
      });
      expect(done).toHaveBeenCalledTimes(1);
      expect(consoleError).not.toHaveBeenCalled();
      expect(reasons).toEqual([]);
    },
  );

  it("drops the question with its action, and does not ask again when it returns", async () => {
    const actions = [asking({ isMenuOnly: true })];
    const { rerender } = render(<NameActionCell actions={actions}>r</NameActionCell>);
    await openMenu();
    await userEvent.click(menuItem("Remove"));
    await screen.findByRole("alertdialog");
    rerender(<NameActionCell actions={[]}>r</NameActionCell>);
    expect(screen.queryByRole("alertdialog")).toBeNull();
    rerender(<NameActionCell actions={actions}>r</NameActionCell>);
    expect(screen.queryByRole("alertdialog")).toBeNull();
  });

  it("keeps an open question, but not its confirm button, when a refresh disables the action", async () => {
    const onClick = vi.fn();
    const row = (isDisabled: boolean) => (
      <NameActionCell actions={[asking({ onClick, isDisabled })]}>
        report
      </NameActionCell>
    );
    const { rerender } = render(row(false));
    await userEvent.click(button("Remove"));
    rerender(row(true));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.click(button("Yes, remove"), { pointerEventsCheck: 0 });
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("NameActionCell in a row", () => {
  const events = ["onClick", "onDoubleClick", "onPointerDown", "onMouseDown"] as const;
  const renderRow = (actions: NameAction[]) => {
    const handlers = Object.fromEntries(events.map((name) => [name, vi.fn()]));
    const onKeyDown = vi.fn((event: React.KeyboardEvent) => event.key);
    render(
      <div {...handlers} onKeyDown={onKeyDown}>
        <NameActionCell actions={actions}>report</NameActionCell>
      </div>,
    );
    return { handlers, onKeyDown };
  };

  it("keeps a press on an action out of the row", async () => {
    const onClick = vi.fn();
    const { handlers, onKeyDown } = renderRow([{ ...edit, onClick }]);

    await userEvent.dblClick(button("Edit"));
    button("Edit").focus();
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(3);
    for (const name of events) expect(handlers[name]).not.toHaveBeenCalled();
    expect(onKeyDown).not.toHaveBeenCalled();

    await userEvent.click(screen.getByText("report"));
    expect(handlers.onClick).toHaveBeenCalledTimes(1);
  });

  it("keeps the dialog's keys out of the row, and Escape still closes it", async () => {
    const { handlers, onKeyDown } = renderRow([
      { ...edit, isMenuOnly: true, confirm: { title: "Sure?" } },
    ]);
    const ask = async () => {
      await openMenu();
      await userEvent.click(menuItem("Edit"));
      return screen.findByRole("alertdialog");
    };

    await ask();
    onKeyDown.mockClear();
    await waitFor(() => expect(button("Cancel")).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    expect(onKeyDown).not.toHaveBeenCalled();

    await ask();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    expect(handlers.onPointerDown).not.toHaveBeenCalled();
  });
});

describe("NameActionCell in progress", () => {
  it("does not start a running action again after it folds into the menu", async () => {
    const work = deferred();
    const clickAction = vi.fn(() => work.promise);
    render(
      <NameActionCell actions={[{ ...edit, clickAction }, share, remove]}>
        report
      </NameActionCell>,
    );
    await userEvent.click(button("Edit"));
    await waitFor(() => expect(clickAction).toHaveBeenCalledTimes(1));

    await resizeTo(60);
    expect(button("More actions")).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button("More actions"), { pointerEventsCheck: 0 });
    expect(screen.queryByRole("menuitem", { name: "Edit" })).toBeNull();

    await act(async () => work.resolve());
    await waitFor(() =>
      expect(button("More actions")).not.toHaveAttribute("aria-busy"),
    );
    expect(clickAction).toHaveBeenCalledTimes(1);
  });

  it("does not offer it again in a menu that is already open", async () => {
    const work = deferred();
    const clickAction = vi.fn(() => work.promise);
    render(
      <NameActionCell
        actions={[
          { ...edit, clickAction },
          { ...share, isMenuOnly: true },
        ]}
      >
        report
      </NameActionCell>,
    );
    await userEvent.click(button("Edit"));
    await openMenu();
    await resizeTo(60);
    expect(menuItem("Edit")).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(menuItem("Edit"), { pointerEventsCheck: 0 });
    await act(async () => work.resolve());
    expect(clickAction).toHaveBeenCalledTimes(1);
  });

  it("does not run a loading action from the menu", async () => {
    const onClick = vi.fn();
    render(
      <NameActionCell
        actions={[{ ...edit, isMenuOnly: true, isLoading: true, onClick }]}
      >
        report
      </NameActionCell>,
    );
    await openMenu();
    expect(menuItem("Edit")).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(menuItem("Edit"), { pointerEventsCheck: 0 });
    expect(onClick).not.toHaveBeenCalled();
  });

  it("shows what a confirmed onClick changes while clickAction still runs", async () => {
    const work = deferred();
    function Row() {
      const [isBusy, setIsBusy] = useState(false);
      return (
        <NameActionCell
          actions={[
            {
              ...edit,
              confirm: { title: "Sure?" },
              onClick: () => setIsBusy(true),
              clickAction: () => work.promise,
            },
          ]}
        >
          {isBusy ? "busy" : "idle"}
        </NameActionCell>
      );
    }
    render(<Row />);
    await userEvent.click(button("Edit"));
    await userEvent.click(button("Confirm"));
    expect(await screen.findByText("busy")).toBeInTheDocument();
    await act(async () => work.resolve());
  });

  it("can be answered again after a handler throws at once", async () => {
    const rejections = captureUnhandledRejections();
    render(
      <NameActionCell
        actions={[
          {
            ...edit,
            isMenuOnly: true,
            confirm: { title: "Sure?" },
            onClick: () => {
              throw new Error("no");
            },
          },
        ]}
      >
        report
      </NameActionCell>,
    );
    await openMenu();
    await userEvent.click(menuItem("Edit"));
    await screen.findByRole("alertdialog");
    await userEvent.click(button("Confirm"));
    await waitFor(() => expect(rejections).toHaveLength(1));
    await userEvent.click(button("Cancel"));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });
});

it("folds text buttons by their own width", () => {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
    this: HTMLElement,
  ) {
    return { width: this.matches("[data-width-key]") ? 85 : 0 } as DOMRect;
  });
  cellWidth = 200;
  render(
    <NameActionCell
      actions={[
        { key: "deactivate", label: "Deactivate" },
        { key: "duplicate", label: "Duplicate" },
      ]}
    >
      report
    </NameActionCell>,
  );
  expect(button("Deactivate")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Duplicate" })).toBeNull();
});

it("fits again when a label or the cell's icon changes, with no resize", () => {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
    this: HTMLElement,
  ) {
    const width = this.matches("[data-width-key]") ? this.textContent.length * 10 : 0;
    return { width } as DOMRect;
  });
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(function (
    this: HTMLElement,
  ) {
    return this.matches(".uic-name-action-cell__icon") ? 20 : 150;
  });
  const cell = (label: string, icon?: ReactNode) => (
    <NameActionCell
      icon={icon}
      actions={[
        { key: "state", label },
        { key: "copy", label: "Copy" },
      ]}
    >
      report
    </NameActionCell>
  );
  const folds = () => screen.queryByRole("button", { name: "More actions" }) !== null;
  // 40 for the name leaves 110 for the buttons.
  const { rerender } = render(cell("Stop"));
  expect(folds()).toBe(false);
  rerender(cell("Deactivate"));
  expect(folds()).toBe(true);
  rerender(cell("Stop"));
  expect(folds()).toBe(false);
  rerender(cell("Resume"));
  expect(folds()).toBe(false);
  rerender(cell("Resume", <i />));
  expect(folds()).toBe(true);
});
