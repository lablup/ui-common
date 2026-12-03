/**
 * The trigger of a lazy DataGrid dialog shows its loading state while a click
 * waits for the dialog's module, unless the module arrives within
 * `LOADING_GRACE_MS` (lazyModal.tsx). Each test imports DataGrid afresh
 * (`vi.resetModules`), so it starts with neither dialog loaded, and the
 * settings dialog's load waits for `release()`.
 */
import { act, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import type { DataGridProps } from "./DataGrid";
import { LOADING_GRACE_MS } from "./lazyModal";

const control = {
  loads: 0,
  gate: undefined as Promise<void> | undefined,
  failures: 0,
};

// `vi.resetModules` keeps a mocked module cached, so each test registers the
// mock again with `vi.doMock`, and its first load runs the factory.
function mockSettingsModal() {
  vi.doMock("./DataGridSettingsModal", async (importOriginal) => {
    control.loads++;
    if (control.gate) await control.gate;
    if (control.failures > 0) {
      control.failures--;
      throw new Error("Failed to fetch dynamically imported module");
    }
    return importOriginal();
  });
}

interface Row {
  id: string;
  name: string;
}

let DataGrid: ComponentType<DataGridProps<Row>>;
let release: () => void;

const grid = (key?: string) => (
  <DataGrid
    key={key}
    idKey="id"
    columns={[{ key: "name", header: "Name", renderCell: (row) => row.name }]}
    data={[{ id: "1", name: "row-1" }]}
    columnSettings={{}}
  />
);

/** Records whether the button was ever busy, across every render. */
function watchBusy(button: HTMLElement) {
  const seen = { busy: button.getAttribute("aria-busy") === "true" };
  const observer = new MutationObserver(() => {
    if (button.getAttribute("aria-busy") === "true") seen.busy = true;
  });
  observer.observe(button, { attributes: true, attributeFilter: ["aria-busy"] });
  return seen;
}

const isBusy = (button: HTMLElement) => button.getAttribute("aria-busy") === "true";
const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const settle = () =>
  act(async () => {
    for (let i = 0; i < 10; i++) await Promise.resolve();
  });

beforeAll(async () => {
  // Compile the real dialog once, so a load in a test is only the gate.
  await vi.importActual("./DataGridSettingsModal");
});

beforeEach(async () => {
  vi.resetModules();
  mockSettingsModal();
  control.loads = 0;
  control.failures = 0;
  control.gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  ({ DataGrid } = (await import("./DataGrid")) as unknown as {
    DataGrid: ComponentType<DataGridProps<Row>>;
  });
  vi.useFakeTimers();
});

afterEach(() => {
  vi.doUnmock("./DataGridSettingsModal");
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const trigger = () => screen.getByRole("button", { name: "Table Settings" });

describe("DataGrid trigger loading state", () => {
  it("shows loading after the grace period of a slow load, then opens", async () => {
    render(grid());
    fireEvent.click(trigger());

    await advance(LOADING_GRACE_MS - 1);
    expect(isBusy(trigger())).toBe(false);
    await advance(1);
    expect(isBusy(trigger())).toBe(true);
    expect(trigger()).toHaveAccessibleName("Table Settings");

    release();
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(isBusy(trigger())).toBe(false);
  });

  it("never shows loading when the dialog is already loaded", async () => {
    control.gate = undefined;
    render(grid());
    fireEvent.pointerEnter(trigger());
    await vi.waitFor(() => expect(control.loads).toBe(1));
    await settle();

    const seen = watchBusy(trigger());
    fireEvent.click(trigger());
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    await advance(LOADING_GRACE_MS * 4);
    expect(seen.busy).toBe(false);
  });

  it("never shows loading when the load lands inside the grace period", async () => {
    render(grid());
    const seen = watchBusy(trigger());
    fireEvent.click(trigger());

    await advance(LOADING_GRACE_MS / 2);
    release();
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    await advance(LOADING_GRACE_MS * 4);
    expect(seen.busy).toBe(false);
  });

  it("does not show loading for a hover prefetch alone", async () => {
    render(grid());
    const seen = watchBusy(trigger());
    fireEvent.pointerEnter(trigger());
    await advance(LOADING_GRACE_MS * 4);
    expect(seen.busy).toBe(false);
    expect(control.loads).toBe(1);
  });

  it("opens one dialog for repeated clicks while loading", async () => {
    render(grid());
    fireEvent.click(trigger());
    fireEvent.click(trigger());
    await advance(LOADING_GRACE_MS);
    expect(isBusy(trigger())).toBe(true);
    fireEvent.click(trigger());
    fireEvent.click(trigger());

    release();
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
    expect(control.loads).toBe(1);
  });

  it("clears loading on a failed load and opens on the next click", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.failures = 1;
    render(grid());
    fireEvent.click(trigger());
    await advance(LOADING_GRACE_MS);
    expect(isBusy(trigger())).toBe(true);

    release();
    await vi.waitFor(() => expect(isBusy(trigger())).toBe(false));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(trigger());
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(control.loads).toBe(2);
    expect(isBusy(trigger())).toBe(false);
  });

  it("shows loading only on the grid that was clicked", async () => {
    render(
      <>
        {grid("a")}
        {grid("b")}
      </>,
    );
    const [first, second] = screen.getAllByRole("button", { name: "Table Settings" });
    fireEvent.click(first!);
    await advance(LOADING_GRACE_MS);
    expect(isBusy(first!)).toBe(true);
    expect(isBusy(second!)).toBe(false);

    release();
    await vi.waitFor(() => expect(isBusy(first!)).toBe(false));
    expect(control.loads).toBe(1);
  });

  it("updates nothing after the grid unmounts while loading", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const { unmount } = render(grid());
    fireEvent.click(trigger());
    await advance(LOADING_GRACE_MS / 2);
    unmount();

    await advance(LOADING_GRACE_MS * 4);
    release();
    await settle();
    expect(consoleError).not.toHaveBeenCalled();
  });
});
