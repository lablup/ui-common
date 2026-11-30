import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode, useEffect, type ComponentProps } from "react";

import { BoardItemTitle } from "../BoardItemTitle";
import {
  Board,
  columnsForWidth,
  DEFAULT_BOARD_COLUMN_BREAKPOINTS,
  type BoardItemsChangeDetail,
} from "./Board";
import { useIsInBoardItem } from "./BoardItemContext";
import type { BoardItem } from "./layout";

/** jsdom has no layout: report the width a test chose, as soon as observed. */
let containerWidth = 1000;
class FakeResizeObserver {
  constructor(private readonly callback: ResizeObserverCallback) {}
  observe(target: Element) {
    this.callback(
      [{ target, contentRect: { width: containerWidth } } as ResizeObserverEntry],
      this as unknown as ResizeObserver,
    );
  }
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  containerWidth = 1000;
  vi.stubGlobal("ResizeObserver", FakeResizeObserver);
});
afterEach(() => vi.unstubAllGlobals());

type Data = null;

const THREE: BoardItem<Data>[] = [
  { id: "a", rowSpan: 2, columnSpan: 2, title: "Alpha", data: null },
  { id: "b", rowSpan: 2, columnSpan: 2, title: "Beta", data: null },
  { id: "c", rowSpan: 2, columnSpan: 4, title: "Gamma", data: null },
];

function renderBoard(props: Partial<ComponentProps<typeof Board<Data>>> = {}) {
  const onItemsChange = vi.fn<(detail: BoardItemsChangeDetail<Data>) => void>();
  const view = render(
    <Board<Data> items={THREE} onItemsChange={onItemsChange} {...props} />,
  );
  return { ...view, onItemsChange };
}

const shell = (title: string) =>
  screen
    .getByRole("heading", { name: title })
    .closest(".uic-board-item") as HTMLElement;

const placement = (title: string) => {
  const el = shell(title);
  return `${el.style.gridColumn} | ${el.style.gridRow}`;
};

const liveText = () =>
  [...document.querySelectorAll("[aria-live]")].map((r) => r.textContent).join("");

describe("Board", () => {
  it("maps the container width to Cloudscape's column counts", () => {
    const bps = [
      { minWidth: 0, columns: 1 },
      { minWidth: 688, columns: 2 },
      { minWidth: 912, columns: 4 },
      { minWidth: 2100, columns: 6 },
    ];
    expect(columnsForWidth(600, bps)).toBe(1);
    expect(columnsForWidth(688, bps)).toBe(2);
    expect(columnsForWidth(911, bps)).toBe(2);
    expect(columnsForWidth(912, bps)).toBe(4);
    expect(columnsForWidth(2100, bps)).toBe(6);
    expect(columnsForWidth(100, [{ minWidth: 300, columns: 2 }])).toBe(0);
  });

  it("keeps adding columns past 6 on wider boards by default", () => {
    const at = (width: number) =>
      columnsForWidth(width, DEFAULT_BOARD_COLUMN_BREAKPOINTS);
    expect(at(687)).toBe(1);
    expect(at(911)).toBe(2);
    expect(at(2099)).toBe(4);
    expect(at(2399)).toBe(6);
    expect(at(2400)).toBe(8);
    expect(at(2999)).toBe(8);
    expect(at(3000)).toBe(10);
    expect(at(3599)).toBe(10);
    expect(at(3600)).toBe(12);
    expect(at(10000)).toBe(12);
  });

  it("puts eight one-column items on one row of a wide board", () => {
    containerWidth = 2600;
    // Offsets stored for 6 and 4 columns only, as a layout persisted before
    // the wider breakpoints: at 8 columns the items are packed in order.
    const items: BoardItem<Data>[] = Array.from({ length: 8 }, (_, i) => ({
      id: `i${i}`,
      columnSpan: 1,
      columnOffset: { 6: i % 6, 4: i % 4 },
      title: `Item ${i}`,
      data: null,
    }));
    const { container } = renderBoard({ items });
    const grid = container.querySelector(".uic-board__grid") as HTMLElement;
    expect(grid.style.gridTemplateColumns).toBe("repeat(8, minmax(0, 1fr))");
    expect(items.map((_, i) => placement(`Item ${i}`))).toEqual(
      items.map((_, i) => `${i + 1} / span 1 | 1 / span 2`),
    );
  });

  it("lays the items out on the grid for the measured width", () => {
    const { container } = renderBoard();
    const grid = container.querySelector(".uic-board__grid") as HTMLElement;
    expect(grid.style.gridTemplateColumns).toBe("repeat(4, minmax(0, 1fr))");
    expect(placement("Alpha")).toBe("1 / span 2 | 1 / span 2");
    expect(placement("Beta")).toBe("3 / span 2 | 1 / span 2");
    expect(placement("Gamma")).toBe("1 / span 4 | 3 / span 2");
    // Reading order in the DOM, as in the layout.
    expect(screen.getAllByRole("heading").map((h) => h.textContent)).toEqual([
      "Alpha",
      "Beta",
      "Gamma",
    ]);
  });

  it("renders a persisted layout from its column offsets", () => {
    renderBoard({
      items: [
        {
          id: "a",
          rowSpan: 3,
          columnSpan: 1,
          columnOffset: { 4: 0 },
          title: "Alpha",
          data: null,
        },
        {
          id: "b",
          rowSpan: 3,
          columnSpan: 1,
          columnOffset: { 4: 1 },
          title: "Beta",
          data: null,
        },
        {
          id: "c",
          rowSpan: 3,
          columnSpan: 1,
          columnOffset: { 4: 3 },
          title: "Gamma",
          data: null,
        },
        {
          id: "d",
          rowSpan: 2,
          columnSpan: 2,
          columnOffset: { 4: 1 },
          title: "Delta",
          data: null,
        },
      ],
    });
    expect(placement("Alpha")).toBe("1 / span 1 | 1 / span 3");
    expect(placement("Beta")).toBe("2 / span 1 | 1 / span 3");
    expect(placement("Gamma")).toBe("4 / span 1 | 1 / span 3");
    expect(placement("Delta")).toBe("2 / span 2 | 4 / span 2");
  });

  it("places an item with definition.startsRow on a new row, the rest beside it", () => {
    renderBoard({
      items: [
        { id: "a", rowSpan: 2, columnSpan: 2, title: "Alpha", data: null },
        { id: "b", rowSpan: 2, columnSpan: 2, title: "Beta", data: null },
        {
          id: "c",
          rowSpan: 2,
          columnSpan: 2,
          definition: { startsRow: true },
          title: "Gamma",
          data: null,
        },
        { id: "d", rowSpan: 2, columnSpan: 2, title: "Delta", data: null },
      ],
    });
    expect(placement("Alpha")).toBe("1 / span 2 | 1 / span 2");
    expect(placement("Beta")).toBe("3 / span 2 | 1 / span 2");
    expect(placement("Gamma")).toBe("1 / span 2 | 3 / span 2");
    expect(placement("Delta")).toBe("3 / span 2 | 3 / span 2");
  });

  it("stacks everything on one column when narrow", () => {
    containerWidth = 500;
    const { container } = renderBoard();
    const grid = container.querySelector(".uic-board__grid") as HTMLElement;
    expect(grid.style.gridTemplateColumns).toBe("repeat(1, minmax(0, 1fr))");
    expect(placement("Alpha")).toBe("1 / span 1 | 1 / span 2");
    expect(placement("Beta")).toBe("1 / span 1 | 3 / span 2");
    expect(placement("Gamma")).toBe("1 / span 1 | 5 / span 2");
  });

  it("renders no grid until the width is known", () => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    const { container } = renderBoard();
    expect(container.querySelector(".uic-board")).toBeInTheDocument();
    expect(container.querySelector(".uic-board__grid")).not.toBeInTheDocument();
  });

  it("renders emptyContent in place of the grid when there are no items", () => {
    const { container } = renderBoard({ items: [], emptyContent: <p>Nothing here</p> });
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
    expect(container.querySelector(".uic-board__grid")).not.toBeInTheDocument();
  });

  it("renders handles only when movable or resizable", () => {
    const { rerender } = renderBoard();
    expect(
      screen.queryByRole("button", { name: "Drag handle" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Resize handle" }),
    ).not.toBeInTheDocument();

    rerender(<Board<Data> items={THREE} isMovable onItemsChange={() => {}} />);
    expect(screen.getAllByRole("button", { name: "Drag handle" })).toHaveLength(3);
    expect(
      screen.queryByRole("button", { name: "Resize handle" }),
    ).not.toBeInTheDocument();

    rerender(
      <Board<Data>
        items={THREE}
        isResizable
        dragHandleLabel="Move"
        resizeHandleLabel="Grow"
        onItemsChange={() => {}}
      />,
    );
    expect(screen.queryByRole("button", { name: "Move" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Grow" })).toHaveLength(3);
  });

  it("draws the border variant and the item class on each surface", () => {
    renderBoard({
      variant: "bordered",
      itemClassName: (item) => (item.id === "a" ? "first" : undefined),
    });
    expect(shell("Alpha")).toHaveClass("uic-board-item--bordered", "first");
    expect(shell("Beta")).toHaveClass("uic-board-item--bordered");
    expect(shell("Beta")).not.toHaveClass("first");
  });

  it("passes other div attributes to the root", () => {
    const { container } = render(
      <Board
        items={[]}
        onItemsChange={() => {}}
        className="extra"
        data-testid="board"
      />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("uic-board", "extra");
    expect(root).toHaveAttribute("data-testid", "board");
  });

  const dragHandleOf = (title: string) =>
    within(shell(title)).getByRole("button", { name: "Drag handle" });
  const resizeHandleOf = (title: string) =>
    within(shell(title)).getByRole("button", { name: "Resize handle" });
  const directionButtons = (title: string) =>
    [...shell(title).querySelectorAll(".uic-board__direction")].map((el) =>
      el.getAttribute("data-direction"),
    );
  /** The tinted placeholder cells, as "column,row" from 1. */
  const hoveredCells = () =>
    [...document.querySelectorAll<HTMLElement>(".uic-board__placeholder--hover")].map(
      (el) => `${el.style.gridColumn.split(" ")[0]},${el.style.gridRow.split(" ")[0]}`,
    );

  describe("keyboard move", () => {
    it("activates on Enter: direction buttons appear and arrows step one cell", async () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      dragHandleOf("Beta").focus();
      // Arrows do nothing until the handle is activated.
      await userEvent.keyboard("{ArrowLeft}");
      expect(liveText()).toBe("");
      expect(directionButtons("Beta")).toEqual([]);

      await userEvent.keyboard("{Enter}");
      expect(liveText()).toBe("Dragging.");
      expect(shell("Beta")).toHaveClass("uic-board-item--active");
      expect(directionButtons("Beta")).toEqual(["up", "down", "left", "right"]);

      // Half over Alpha, against the direction of the move: a conflict, so
      // Alpha stays put and the step cannot commit yet.
      await userEvent.keyboard("{ArrowLeft}");
      expect(liveText()).toBe("Item moved to column 2, row 1.");
      expect(document.querySelectorAll(".uic-board__placeholder--hover")).toHaveLength(
        4,
      );
      expect(shell("Alpha").style.transform).toBe("");

      // Fully over Alpha: the two swap.
      await userEvent.keyboard("{ArrowLeft}");
      expect(liveText()).toBe("Item moved to column 1, row 1.");
      expect(shell("Alpha").style.transform).not.toBe("");

      await userEvent.keyboard("{Enter}");
      expect(liveText()).toBe("Move committed.");
      expect(onItemsChange).toHaveBeenCalledTimes(1);
      const detail = onItemsChange.mock.calls[0]?.[0] as BoardItemsChangeDetail<Data>;
      expect(detail.items.map((it) => it.id)).toEqual(["b", "a", "c"]);
      expect(detail.items.map((it) => it.columnOffset)).toEqual([
        { 4: 0 },
        { 4: 2 },
        { 4: 0 },
      ]);
      expect(detail.movedItem?.id).toBe("b");
      expect(detail.resizedItem).toBeUndefined();
      expect(detail.items[0]?.id).toBe("b");
      expect(shell("Beta")).not.toHaveClass("uic-board-item--active");
      expect(directionButtons("Beta")).toEqual([]);
    });

    it("slides items only while an operation is on, and keeps the handle focused after a commit", async () => {
      renderBoard({ isMovable: true });
      const handle = dragHandleOf("Beta");
      handle.focus();
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--sliding");
      await userEvent.keyboard("{Enter}");
      expect(shell("Alpha")).toHaveClass("uic-board-item--sliding");
      expect(shell("Beta")).toHaveClass("uic-board-item--sliding");
      await userEvent.keyboard("{ArrowLeft}{ArrowLeft}{Enter}");
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--sliding");
      expect(shell("Beta")).not.toHaveClass("uic-board-item--sliding");
      expect(dragHandleOf("Beta")).toHaveFocus();
    });

    it("steps from the direction buttons without taking focus", async () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      const handle = dragHandleOf("Beta");
      handle.focus();
      await userEvent.keyboard(" ");
      const left = shell("Beta").querySelector(
        '.uic-board__direction[data-direction="left"]',
      ) as HTMLElement;
      await userEvent.click(left);
      await userEvent.click(left);
      expect(liveText()).toBe("Item moved to column 1, row 1.");
      expect(handle).toHaveFocus();
      await userEvent.keyboard("{Enter}");
      expect(onItemsChange.mock.calls[0]?.[0]?.movedItem?.id).toBe("b");
    });

    it("refuses a step off the grid, and reports no move that ends where it started", async () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      dragHandleOf("Beta").focus();
      await userEvent.keyboard("{Enter}");
      // Beta already sits against the right edge.
      await userEvent.keyboard("{ArrowRight}");
      expect(liveText()).toBe("Dragging.");
      await userEvent.keyboard("{ArrowLeft}{ArrowRight}");
      await userEvent.keyboard(" ");
      expect(liveText()).toBe("Move committed.");
      expect(onItemsChange).not.toHaveBeenCalled();
    });

    it("does not commit a conflict", async () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      dragHandleOf("Beta").focus();
      await userEvent.keyboard("{Enter}{ArrowLeft}{Enter}");
      expect(liveText()).toBe("Move discarded.");
      expect(onItemsChange).not.toHaveBeenCalled();
    });

    it("discards on Escape", async () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      dragHandleOf("Beta").focus();
      await userEvent.keyboard("{Enter}{ArrowLeft}{ArrowLeft}");
      expect(
        document.querySelectorAll(".uic-board__placeholder").length,
      ).toBeGreaterThan(0);
      await userEvent.keyboard("{Escape}");
      expect(liveText()).toBe("Move discarded.");
      expect(onItemsChange).not.toHaveBeenCalled();
      expect(shell("Beta")).not.toHaveClass("uic-board-item--active");
      expect(document.querySelectorAll(".uic-board__placeholder")).toHaveLength(0);
    });

    it("commits when the handle loses focus", async () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      dragHandleOf("Beta").focus();
      await userEvent.keyboard("{Enter}{ArrowLeft}{ArrowLeft}");
      await userEvent.tab();
      expect(liveText()).toBe("Move committed.");
      expect(onItemsChange.mock.calls[0]?.[0]?.movedItem?.id).toBe("b");
    });

    it("uses the consumer's announcement builders", async () => {
      renderBoard({
        isMovable: true,
        liveAnnouncementDndStarted: (op) => `start ${op}`,
        liveAnnouncementDndItemMoved: ({ item, placement }) =>
          `${item.id} at ${placement.x},${placement.y}`,
        liveAnnouncementDndCommitted: (op) => `done ${op}`,
      });
      dragHandleOf("Beta").focus();
      await userEvent.keyboard(" ");
      expect(liveText()).toBe("start move");
      await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
      expect(liveText()).toBe("b at 0,0");
      await userEvent.keyboard("{Enter}");
      expect(liveText()).toBe("done move");
    });
  });

  describe("pointer", () => {
    // jsdom has no layout: the grid is 800px wide (four 200px columns, no
    // gap), a 2x2 item measures 400x200 (100px rows), and the grid's top is
    // whatever the test says it is.
    let gridTop = 300;
    let restore: () => void;
    beforeEach(() => {
      const original = Element.prototype.getBoundingClientRect;
      Element.prototype.getBoundingClientRect = function (this: Element) {
        if (this.classList.contains("uic-board__grid")) {
          return {
            left: 0,
            top: gridTop,
            right: 800,
            bottom: gridTop + 400,
            width: 800,
            height: 400,
          } as DOMRect;
        }
        if (this.classList.contains("uic-board-item")) {
          return {
            left: 0,
            top: gridTop,
            right: 400,
            bottom: gridTop + 200,
            width: 400,
            height: 200,
          } as DOMRect;
        }
        return original.call(this);
      };
      restore = () => {
        Element.prototype.getBoundingClientRect = original;
      };
    });
    afterEach(() => restore());

    const press = (handle: HTMLElement, pointerId: number, x: number, y: number) =>
      fireEvent.pointerDown(handle, { pointerId, button: 0, clientX: x, clientY: y });

    it("a click activates the handle like Enter does", () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      const handle = dragHandleOf("Alpha");
      press(handle, 1, 50, 350);
      expect(liveText()).toBe("");
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 52, clientY: 351 });
      fireEvent.pointerUp(handle, { pointerId: 1 });
      expect(liveText()).toBe("Dragging.");
      expect(directionButtons("Alpha")).toEqual(["up", "down", "left", "right"]);
      // The click focuses the handle, so the keys that end the activation work
      // where a browser does not focus a clicked button.
      expect(handle).toHaveFocus();
      expect(
        within(shell("Alpha")).getByRole("button", { name: "Left" }),
      ).toHaveAttribute("tabindex", "-1");
      fireEvent.keyDown(handle, { key: "Escape" });
      expect(liveText()).toBe("Move discarded.");
      expect(directionButtons("Alpha")).toEqual([]);
      press(handle, 3, 50, 350);
      fireEvent.pointerUp(handle, { pointerId: 3 });
      expect(liveText()).toBe("Dragging.");
      // A second click commits.
      press(handle, 2, 50, 350);
      fireEvent.pointerUp(handle, { pointerId: 2 });
      expect(liveText()).toBe("Move committed.");
      expect(onItemsChange).not.toHaveBeenCalled();
      expect(directionButtons("Alpha")).toEqual([]);
    });

    it("a press outside the activated handle commits the activation", () => {
      const { onItemsChange } = renderBoard({
        isMovable: true,
        isResizable: true,
        items: THREE.map((it) =>
          it.id === "c"
            ? { ...it, description: <button type="button">Refresh Gamma</button> }
            : it,
        ),
      });
      const handle = resizeHandleOf("Alpha");
      press(handle, 1, 50, 350);
      fireEvent.pointerUp(handle, { pointerId: 1 });
      expect(shell("Alpha")).toHaveClass("uic-board-item--active");
      fireEvent.keyDown(handle, { key: "ArrowDown" });
      // A press on the handle's own direction buttons keeps it on.
      const down = within(shell("Alpha")).getByRole("button", { name: "Down" });
      fireEvent.pointerDown(down, { pointerId: 2, button: 0 });
      expect(shell("Alpha")).toHaveClass("uic-board-item--active");

      // A press on another item's content, inside the board, ends it. jsdom
      // moves no focus on a press: the button takes it as a browser would.
      const other = screen.getByRole("button", { name: "Refresh Gamma" });
      other.addEventListener("pointerdown", () => other.focus());
      fireEvent.pointerDown(other, { pointerId: 3, button: 0 });
      expect(liveText()).toBe("Resize committed.");
      expect(onItemsChange.mock.calls[0]?.[0]?.resizedItem?.id).toBe("a");
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--active");
      expect(directionButtons("Alpha")).toEqual([]);
      // Focus stays where the press put it, not back on the handle.
      expect(other).toHaveFocus();
      fireEvent.keyDown(handle, { key: "ArrowDown" });
      expect(onItemsChange).toHaveBeenCalledTimes(1);
    });

    it("a press that leaves focus on the handle still commits the activation", () => {
      const { onItemsChange } = renderBoard({ isResizable: true });
      const handle = resizeHandleOf("Alpha");
      press(handle, 1, 50, 350);
      fireEvent.pointerUp(handle, { pointerId: 1 });
      fireEvent.keyDown(handle, { key: "ArrowDown" });
      expect(handle).toHaveFocus();

      // A press on plain content: no blur, so only the press ends it.
      fireEvent.pointerDown(screen.getByRole("heading", { name: "Gamma" }), {
        pointerId: 2,
        button: 0,
      });
      expect(liveText()).toBe("Resize committed.");
      expect(onItemsChange.mock.calls[0]?.[0]?.resizedItem?.id).toBe("a");
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--active");
      expect(directionButtons("Alpha")).toEqual([]);
      fireEvent.keyDown(handle, { key: "ArrowDown" });
      expect(onItemsChange).toHaveBeenCalledTimes(1);
    });

    it("a press on another handle ends the activation and activates that one", () => {
      renderBoard({ isMovable: true });
      press(dragHandleOf("Alpha"), 1, 50, 350);
      fireEvent.pointerUp(dragHandleOf("Alpha"), { pointerId: 1 });
      const beta = dragHandleOf("Beta");
      press(beta, 2, 50, 350);
      expect(liveText()).toBe("Move committed.");
      fireEvent.pointerUp(beta, { pointerId: 2 });
      expect(liveText()).toBe("Dragging.");
      expect(directionButtons("Alpha")).toEqual([]);
      expect(directionButtons("Beta")).toEqual(["up", "down", "left", "right"]);
      expect(beta).toHaveFocus();
    });

    it("drags past the click threshold, snaps to whole cells and commits on release", () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      const handle = dragHandleOf("Alpha");
      press(handle, 1, 50, 350);
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--dragging");

      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 140, clientY: 350 });
      // Pointer steps are not announced; the cells under the item are tinted.
      expect(liveText()).toBe("Dragging.");
      expect(shell("Alpha")).toHaveClass("uic-board-item--dragging");
      expect(shell("Alpha").style.transform).toBe("translate(90px, 0px)");
      expect(hoveredCells()).toEqual(["1,1", "2,1", "1,2", "2,2"]);
      expect(directionButtons("Alpha")).toEqual([]);

      // Half over Beta: a conflict, nothing else moves.
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 260, clientY: 350 });
      expect(liveText()).toBe("Dragging.");
      expect(shell("Alpha").style.transform).toBe("translate(210px, 0px)");
      expect(hoveredCells()).toEqual(["2,1", "3,1", "2,2", "3,2"]);
      expect(shell("Beta").style.transform).toBe("");

      // Over Beta: Beta slides into Alpha's place.
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 450, clientY: 350 });
      expect(hoveredCells()).toEqual(["3,1", "4,1", "3,2", "4,2"]);
      expect(shell("Beta").style.transform).toBe("translate(-400px, 0px)");

      fireEvent.pointerUp(handle, { pointerId: 1 });
      expect(liveText()).toBe("Move committed.");
      const detail = onItemsChange.mock.calls[0]?.[0] as BoardItemsChangeDetail<Data>;
      expect(detail.movedItem?.id).toBe("a");
      expect(detail.items.map((it) => `${it.id}:${it.columnOffset?.[4]}`)).toEqual([
        "b:0",
        "a:2",
        "c:0",
      ]);
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--dragging");
    });

    it("compensates for an ancestor scrolling under a still pointer", () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      const handle = dragHandleOf("Alpha");
      press(handle, 1, 50, 350);
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 50, clientY: 355 });
      expect(shell("Alpha").style.transform).toBe("translate(0px, 5px)");

      // The container scrolls 120px: the grid rises, the pointer stays put.
      gridTop = 180;
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 50, clientY: 355 });
      expect(hoveredCells()).toEqual(["1,2", "2,2", "1,3", "2,3"]);
      // The item stays under the pointer: it moves with the scroll.
      expect(shell("Alpha").style.transform).toBe("translate(0px, 125px)");

      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 250, clientY: 355 });
      expect(hoveredCells()).toEqual(["2,2", "3,2", "2,3", "3,3"]);

      // A scroll with no pointer event re-applies the last pointer position.
      gridTop = 80;
      fireEvent.scroll(document.body);
      expect(hoveredCells()).toEqual(["2,3", "3,3", "2,4", "3,4"]);
      expect(shell("Alpha").style.transform).toBe("translate(200px, 225px)");

      fireEvent.pointerUp(handle, { pointerId: 1 });
      const detail = onItemsChange.mock.calls[0]?.[0] as BoardItemsChangeDetail<Data>;
      expect(detail.items.map((it) => `${it.id}:${it.columnOffset?.[4]}`)).toEqual([
        "b:2",
        "a:1",
        "c:0",
      ]);
    });

    it("announces a release off the grid as discarded", () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      const handle = dragHandleOf("Alpha");
      press(handle, 1, 50, 350);
      // Far below the lattice: no cell under the item.
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 50, clientY: 5000 });
      fireEvent.pointerUp(handle, { pointerId: 1 });
      expect(liveText()).toBe("Move discarded.");
      expect(onItemsChange).not.toHaveBeenCalled();
    });

    it("discards on pointer cancel and on Escape", () => {
      const { onItemsChange } = renderBoard({ isMovable: true });
      const handle = dragHandleOf("Alpha");
      press(handle, 1, 50, 350);
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 260, clientY: 350 });
      fireEvent.pointerCancel(handle, { pointerId: 1 });
      expect(liveText()).toBe("Move discarded.");

      press(handle, 2, 50, 350);
      fireEvent.pointerMove(handle, { pointerId: 2, clientX: 260, clientY: 350 });
      fireEvent.keyDown(document.body, { key: "Escape" });
      expect(liveText()).toBe("Move discarded.");
      expect(shell("Alpha").style.transform).toBe("");
      expect(onItemsChange).not.toHaveBeenCalled();
    });

    it("resizes to the pointer's size while held and snaps to cells on release", () => {
      const { onItemsChange } = renderBoard({ isResizable: true });
      const handle = resizeHandleOf("Alpha");
      press(handle, 1, 395, 495);

      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 455, clientY: 525 });
      expect(liveText()).toBe("Resizing.");
      expect(shell("Alpha")).toHaveClass("uic-board-item--resizing");
      // The box follows the pointer, not the grid...
      expect(shell("Alpha").style.width).toBe("460px");
      expect(shell("Alpha").style.height).toBe("230px");
      // ...and still spans its original cells.
      expect(placement("Alpha")).toBe("1 / span 2 | 1 / span 2");

      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 545, clientY: 595 });
      expect(shell("Alpha").style.width).toBe("550px");
      expect(shell("Alpha").style.height).toBe("300px");
      expect(hoveredCells()).toHaveLength(9);
      expect(hoveredCells()[8]).toBe("3,3");

      // Never under the minimum spans.
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 100, clientY: 100 });
      expect(shell("Alpha").style.width).toBe("200px");
      expect(shell("Alpha").style.height).toBe("200px");

      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 545, clientY: 595 });
      fireEvent.pointerUp(handle, { pointerId: 1 });
      expect(liveText()).toBe("Resize committed.");
      expect(shell("Alpha").style.width).toBe("");
      const detail = onItemsChange.mock.calls[0]?.[0] as BoardItemsChangeDetail<Data>;
      expect(detail.resizedItem).toMatchObject({ id: "a", columnSpan: 3, rowSpan: 3 });
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--resizing");
    });

    const placeholderCount = () =>
      document.querySelectorAll(".uic-board__placeholder").length;

    it("commits a drag whose handle loses its capture without a pointerup", () => {
      const { onItemsChange } = renderBoard({ isResizable: true });
      const handle = resizeHandleOf("Alpha");
      press(handle, 1, 395, 495);
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 545, clientY: 595 });
      expect(placeholderCount()).toBeGreaterThan(0);

      fireEvent.lostPointerCapture(handle, { pointerId: 1 });
      expect(liveText()).toBe("Resize committed.");
      expect(onItemsChange).toHaveBeenCalledTimes(1);
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--active");
      expect(placeholderCount()).toBe(0);
      expect(shell("Beta").style.transform).toBe("");

      // The capture also goes after a normal release: nothing ends twice.
      press(handle, 2, 395, 495);
      fireEvent.pointerMove(handle, { pointerId: 2, clientX: 545, clientY: 595 });
      fireEvent.pointerUp(handle, { pointerId: 2 });
      fireEvent.lostPointerCapture(handle, { pointerId: 2 });
      expect(onItemsChange).toHaveBeenCalledTimes(2);
    });

    it("drops a press whose pointerup was missed, so a later hover does not drag", () => {
      renderBoard({ isResizable: true });
      const handle = resizeHandleOf("Alpha");
      press(handle, 1, 395, 495);
      fireEvent.lostPointerCapture(handle, { pointerId: 1 });
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 545, clientY: 595 });
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--active");
      expect(placeholderCount()).toBe(0);
    });

    it("ends a drag on a pointerup or pointercancel only the window receives", () => {
      const { onItemsChange } = renderBoard({ isResizable: true });
      const handle = resizeHandleOf("Alpha");
      press(handle, 1, 395, 495);
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 545, clientY: 595 });
      // Another pointer's release changes nothing.
      fireEvent.pointerUp(window, { pointerId: 7 });
      expect(shell("Alpha")).toHaveClass("uic-board-item--resizing");

      fireEvent.pointerUp(window, { pointerId: 1 });
      expect(liveText()).toBe("Resize committed.");
      expect(onItemsChange).toHaveBeenCalledTimes(1);
      expect(placeholderCount()).toBe(0);

      press(handle, 2, 395, 495);
      fireEvent.pointerMove(handle, { pointerId: 2, clientX: 545, clientY: 595 });
      fireEvent.pointerCancel(window, { pointerId: 2 });
      expect(liveText()).toBe("Resize discarded.");
      expect(onItemsChange).toHaveBeenCalledTimes(1);
      expect(placeholderCount()).toBe(0);
    });

    it("discards an operation whose handle is turned off", () => {
      const onItemsChange = vi.fn();
      const view = render(
        <Board<Data>
          items={THREE}
          onItemsChange={onItemsChange}
          isMovable
          isResizable
        />,
      );
      const handle = resizeHandleOf("Alpha");
      press(handle, 1, 395, 495);
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 545, clientY: 595 });

      // Turning moving off leaves a resize on.
      view.rerender(
        <Board<Data> items={THREE} onItemsChange={onItemsChange} isResizable />,
      );
      expect(shell("Alpha")).toHaveClass("uic-board-item--resizing");

      view.rerender(<Board<Data> items={THREE} onItemsChange={onItemsChange} />);
      expect(liveText()).toBe("Resize discarded.");
      expect(onItemsChange).not.toHaveBeenCalled();
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--active");
      expect(shell("Alpha").style.width).toBe("");
      expect(placeholderCount()).toBe(0);

      // A keyboard activation goes the same way.
      view.rerender(
        <Board<Data> items={THREE} onItemsChange={onItemsChange} isMovable />,
      );
      fireEvent.keyDown(dragHandleOf("Alpha"), { key: "Enter" });
      expect(shell("Alpha")).toHaveClass("uic-board-item--active");
      view.rerender(<Board<Data> items={THREE} onItemsChange={onItemsChange} />);
      expect(liveText()).toBe("Move discarded.");
      expect(shell("Alpha")).not.toHaveClass("uic-board-item--active");
    });
  });

  describe("keyboard resize", () => {
    it("grows one cell per arrow once activated and reports the new spans", async () => {
      const { onItemsChange } = renderBoard({ isResizable: true });
      resizeHandleOf("Alpha").focus();
      await userEvent.keyboard("{ArrowRight}");
      expect(liveText()).toBe("");
      await userEvent.keyboard("{Enter}");
      expect(liveText()).toBe("Resizing.");
      expect(directionButtons("Alpha")).toEqual(["up", "down", "left", "right"]);

      await userEvent.keyboard("{ArrowRight}");
      expect(liveText()).toBe("Item resized to 3 columns by 2 rows.");
      expect(placement("Alpha")).toBe("1 / span 3 | 1 / span 2");
      await userEvent.keyboard("{ArrowRight}{ArrowRight}{ArrowDown}");
      // A step past the board's edge is refused.
      expect(liveText()).toBe("Item resized to 4 columns by 3 rows.");

      await userEvent.keyboard("{Enter}");
      expect(liveText()).toBe("Resize committed.");
      const detail = onItemsChange.mock.calls[0]?.[0] as BoardItemsChangeDetail<Data>;
      expect(detail.resizedItem).toMatchObject({ id: "a", columnSpan: 4, rowSpan: 3 });
      expect(detail.movedItem).toBeUndefined();
      expect(detail.items.map((it) => it.id)).toEqual(["a", "b", "c"]);
      expect(detail.items[1]).toMatchObject({ columnSpan: 2, rowSpan: 2 });
    });

    it("does not shrink under the minimum spans", async () => {
      const { onItemsChange } = renderBoard({
        isResizable: true,
        items: [
          {
            id: "a",
            rowSpan: 3,
            columnSpan: 2,
            definition: { minColumnSpan: 2 },
            title: "Alpha",
            data: null,
          },
        ],
      });
      resizeHandleOf("Alpha").focus();
      await userEvent.keyboard("{Enter}{ArrowLeft}{ArrowUp}");
      expect(liveText()).toBe("Item resized to 2 columns by 2 rows.");
      await userEvent.keyboard("{ArrowUp}{Enter}");
      expect(onItemsChange.mock.calls[0]?.[0]?.resizedItem).toMatchObject({
        columnSpan: 2,
        rowSpan: 2,
      });
    });
  });

  it("is controlled: renders what the parent passes after a change", async () => {
    const { onItemsChange, rerender } = renderBoard({ isMovable: true });
    dragHandleOf("Beta").focus();
    await userEvent.keyboard("{Enter}{ArrowLeft}{ArrowLeft}{Enter}");
    const detail = onItemsChange.mock.calls[0]?.[0] as BoardItemsChangeDetail<Data>;
    rerender(
      <Board<Data> items={detail.items} isMovable onItemsChange={onItemsChange} />,
    );
    expect(placement("Beta")).toBe("1 / span 2 | 1 / span 2");
    expect(placement("Alpha")).toBe("3 / span 2 | 1 / span 2");
    expect(screen.getAllByRole("heading").map((h) => h.textContent)).toEqual([
      "Beta",
      "Alpha",
      "Gamma",
    ]);
  });
});

describe("Board item title and description", () => {
  const item = (overrides: Partial<BoardItem<Data>>): BoardItem<Data> => ({
    id: "a",
    rowSpan: 2,
    columnSpan: 2,
    data: null,
    ...overrides,
  });
  const header = () => document.querySelector(".uic-board-item__header");
  const dragHandle = () => screen.getByRole("button", { name: "Drag handle" });

  it("renders a string title as a heading in a header row and the description as the body", () => {
    render(
      <Board<Data>
        items={[item({ title: "Alpha", description: "The first one." })]}
        isMovable
        onItemsChange={vi.fn()}
      />,
    );
    const heading = within(header() as HTMLElement).getByRole("heading", {
      name: "Alpha",
    });
    expect(heading.classList.contains("uic-board-item__heading")).toBe(true);
    expect(
      within(
        document.querySelector(".uic-board-item__content") as HTMLElement,
      ).getByText("The first one."),
    ).toBeTruthy();
    expect(
      document.querySelector(".uic-board-item__header + .uic-board-item__content"),
    ).not.toBeNull();
  });

  it("keeps the drag handle on the item itself, outside the header row", () => {
    render(
      <Board<Data>
        items={[item({ title: "Alpha", description: "The first one." })]}
        isMovable
        onItemsChange={vi.fn()}
      />,
    );
    expect(dragHandle().closest(".uic-board-item__header")).toBeNull();
    expect(dragHandle().closest(".uic-board-item__handle--drag")?.parentElement).toBe(
      document.querySelector(".uic-board-item"),
    );
  });

  it("renders a node title as is", () => {
    render(
      <Board<Data>
        items={[
          item({
            title: (
              <span>
                Alpha <button type="button">Refresh</button>
              </span>
            ),
            description: <em>The first one.</em>,
          }),
        ]}
        onItemsChange={vi.fn()}
      />,
    );
    expect(
      within(header() as HTMLElement).getByRole("button", { name: "Refresh" }),
    ).toBeTruthy();
    expect(screen.queryByRole("heading")).toBeNull();
  });

  it("draws no header row without a title: the description takes the item", () => {
    render(
      <Board<Data>
        items={[item({ description: "Body only." })]}
        isMovable
        onItemsChange={vi.fn()}
      />,
    );
    expect(header()).toBeNull();
    expect(screen.queryByRole("heading")).toBeNull();
    expect(dragHandle().closest(".uic-board-item__handle--drag")?.parentElement).toBe(
      document.querySelector(".uic-board-item"),
    );
    expect(screen.getByText("Body only.")).toBeTruthy();
  });

  it("sets the padding custom properties from itemPadding", () => {
    const titled = [item({ title: "Alpha", description: "The first one." })];
    const { rerender } = render(
      <Board<Data>
        items={titled}
        itemPadding={{ top: 4, left: "1rem" }}
        onItemsChange={vi.fn()}
      />,
    );
    const prop = (name: string) =>
      (document.querySelector(".uic-board-item") as HTMLElement).style.getPropertyValue(
        `--board-item-padding-${name}`,
      );
    expect([prop("top"), prop("right"), prop("bottom"), prop("left")]).toEqual([
      "4px",
      "",
      "",
      "1rem",
    ]);
    rerender(<Board<Data> items={titled} itemPadding={13} onItemsChange={vi.fn()} />);
    expect([prop("top"), prop("right"), prop("bottom"), prop("left")]).toEqual([
      "13px",
      "13px",
      "13px",
      "13px",
    ]);
    rerender(
      <Board<Data>
        items={titled}
        itemPadding="var(--spacing-3)"
        onItemsChange={vi.fn()}
      />,
    );
    expect(prop("left")).toBe("var(--spacing-3)");
    rerender(<Board<Data> items={titled} onItemsChange={vi.fn()} />);
    expect([prop("top"), prop("right"), prop("bottom"), prop("left")]).toEqual([
      "",
      "",
      "",
      "",
    ]);
  });
});

describe("Board item context", () => {
  const item = (overrides: Partial<BoardItem<Data>>): BoardItem<Data> => ({
    id: "a",
    rowSpan: 2,
    columnSpan: 2,
    data: null,
    ...overrides,
  });
  const headers = () => [...document.querySelectorAll(".uic-board-item__header")];
  const content = () =>
    document.querySelector(".uic-board-item__content") as HTMLElement;

  function InItem() {
    return <span>{useIsInBoardItem() ? "in an item" : "outside"}</span>;
  }

  it("tells the description it is in an item, and nothing else", () => {
    render(
      <>
        <InItem />
        <Board<Data>
          items={[item({ title: <InItem />, description: <InItem /> })]}
          onItemsChange={vi.fn()}
        />
      </>,
    );
    expect(within(content()).getByText("in an item")).toBeTruthy();
    expect(within(headers()[0] as HTMLElement).getByText("outside")).toBeTruthy();
    expect(screen.getAllByText("outside")).toHaveLength(2);
  });

  it("renders a body BoardItemTitle in the header row of an untitled item", () => {
    render(
      <Board<Data>
        items={[
          item({
            description: (
              <>
                <BoardItemTitle
                  title="Alpha"
                  endContent={<button type="button">Refresh</button>}
                />
                <p>The first one.</p>
              </>
            ),
          }),
        ]}
        isMovable
        onItemsChange={vi.fn()}
      />,
    );
    expect(headers()).toHaveLength(1);
    const slot = headers()[0]!.querySelector(".uic-board-item__title") as HTMLElement;
    const row = slot.firstElementChild as HTMLElement;
    expect(row).toHaveClass("uic-board-item-title");
    expect(within(row).getByRole("heading", { level: 5, name: "Alpha" })).toBeTruthy();
    expect(within(row).getByRole("button", { name: "Refresh" })).toBeTruthy();
    expect(content().querySelector(".uic-board-item-title")).toBeNull();
    expect(within(content()).getByText("The first one.")).toBeTruthy();
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });

  it("keeps a body BoardItemTitle in the body when the item has a title or it is inline", () => {
    const { rerender } = render(
      <Board<Data>
        items={[
          item({ title: "Alpha", description: <BoardItemTitle title="Section" /> }),
        ]}
        onItemsChange={vi.fn()}
      />,
    );
    expect(headers()).toHaveLength(1);
    expect(within(content()).getByRole("heading", { name: "Section" })).toBeTruthy();
    rerender(
      <Board<Data>
        items={[item({ description: <BoardItemTitle title="Section" inline /> })]}
        onItemsChange={vi.fn()}
      />,
    );
    expect(headers()).toHaveLength(0);
    expect(within(content()).getByRole("heading", { name: "Section" })).toBeTruthy();
  });

  it("moves only the first body BoardItemTitle; the next one takes over when it leaves", () => {
    const board = (first: boolean) => (
      <Board<Data>
        items={[
          item({
            description: (
              <>
                {first ? <BoardItemTitle title="First" /> : null}
                <BoardItemTitle title="Second" />
              </>
            ),
          }),
        ]}
        onItemsChange={vi.fn()}
      />
    );
    const { rerender } = render(board(true));
    expect(
      within(headers()[0] as HTMLElement).getByRole("heading", { name: "First" }),
    ).toBeTruthy();
    expect(within(content()).getByRole("heading", { name: "Second" })).toBeTruthy();
    rerender(board(false));
    expect(
      within(headers()[0] as HTMLElement).getByRole("heading", { name: "Second" }),
    ).toBeTruthy();
    expect(content().querySelector(".uic-board-item-title")).toBeNull();
  });

  it("drops the header row when the body title goes, and works under StrictMode", () => {
    const board = (withTitle: boolean) => (
      <StrictMode>
        <Board<Data>
          items={[
            item({
              description: withTitle ? <BoardItemTitle title="Alpha" /> : "Body only.",
            }),
          ]}
          onItemsChange={vi.fn()}
        />
      </StrictMode>
    );
    const { rerender } = render(board(true));
    expect(headers()).toHaveLength(1);
    expect(screen.getAllByRole("heading", { name: "Alpha" })).toHaveLength(1);
    rerender(board(false));
    expect(headers()).toHaveLength(0);
    expect(screen.queryByRole("heading")).toBeNull();
  });

  it("keeps a nested board's item title in its own item", () => {
    render(
      <Board<Data>
        items={[
          item({
            id: "outer",
            description: (
              <Board<Data>
                items={[item({ id: "inner", title: <BoardItemTitle title="Inner" /> })]}
                onItemsChange={vi.fn()}
              />
            ),
          }),
        ]}
        onItemsChange={vi.fn()}
      />,
    );
    const inner = document.querySelector('[data-board-item-id="inner"]') as HTMLElement;
    expect(headers()).toHaveLength(1);
    expect(inner.contains(headers()[0]!)).toBe(true);
    expect(
      within(headers()[0] as HTMLElement).getByRole("heading", { name: "Inner" }),
    ).toBeTruthy();
  });

  it("keeps one title row, mounted once, when the items move", () => {
    let mounts = 0;
    function Counted() {
      useEffect(() => {
        mounts += 1;
      }, []);
      return <button type="button">Refresh</button>;
    }
    const alpha = item({
      id: "a",
      description: <BoardItemTitle title="Alpha" endContent={<Counted />} />,
    });
    const beta = item({ id: "b", title: "Beta" });
    const { rerender } = render(
      <Board<Data> items={[alpha, beta]} onItemsChange={vi.fn()} />,
    );
    const row = screen.getByRole("heading", { name: "Alpha" });
    rerender(
      <Board<Data>
        items={[
          { ...beta, columnOffset: { 4: 0 } },
          { ...alpha, columnOffset: { 4: 2 } },
        ]}
        onItemsChange={vi.fn()}
      />,
    );
    expect(screen.getAllByRole("heading", { name: "Alpha" })).toEqual([row]);
    expect(row.closest(".uic-board-item__header")).not.toBeNull();
    expect(mounts).toBe(1);
  });
});
