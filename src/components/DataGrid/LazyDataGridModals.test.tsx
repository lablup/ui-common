/**
 * The public lazy dialogs (LazyDataGridModals.tsx), opened from a trigger
 * outside DataGrid. Each test imports the module afresh (`vi.resetModules`),
 * so it starts with neither dialog loaded, and the settings dialog's load
 * waits for `release()`.
 */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { Button } from "@astryxdesign/core/Button";
import {
  Component,
  createElement,
  Suspense,
  useEffect,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import type { DataGridProps } from "./DataGrid";
import type * as SettingsModule from "./DataGridSettingsModal";
import type { DataGridSettingsModalProps } from "./DataGridSettingsModal";
import { LOADING_GRACE_MS } from "./lazyModal";
import type * as LazyModule from "./LazyDataGridModals";

const control = {
  loads: 0,
  mounts: 0,
  gate: undefined as Promise<void> | undefined,
  failures: 0,
  throwOnRender: false,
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
    const actual = await importOriginal<typeof SettingsModule>();
    function CountingSettingsModal(props: DataGridSettingsModalProps) {
      useEffect(() => {
        control.mounts++;
      }, []);
      if (control.throwOnRender) throw new Error("render failed");
      return createElement(actual.DataGridSettingsModal, props);
    }
    return { ...actual, DataGridSettingsModal: CountingSettingsModal };
  });
}

let lazy: typeof LazyModule;
let DataGrid: ComponentType<DataGridProps<{ id: string; name: string }>>;
let release: () => void;

const COLUMNS = [
  { key: "name", label: "Name", isAlwaysVisible: true },
  { key: "size", label: "Size" },
];

/** A page with its own trigger, as a consumer writes it with the hook. */
function Page({ onOpenChange }: { onOpenChange?: (isOpen: boolean) => void }) {
  const settings = lazy.useDataGridSettingsModal();
  return (
    <>
      <Button label="Columns" {...settings.triggerProps} />
      <lazy.LazyDataGridSettingsModal
        {...settings.modalProps}
        onOpenChange={(isOpen) => {
          onOpenChange?.(isOpen);
          settings.modalProps.onOpenChange(isOpen);
        }}
        columns={COLUMNS}
        visibleColumnKeys={["name", "size"]}
        onApply={settings.close}
      />
    </>
  );
}

const isBusy = (button: HTMLElement) => button.getAttribute("aria-busy") === "true";
const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const settle = () =>
  act(async () => {
    for (let i = 0; i < 10; i++) await Promise.resolve();
  });
const trigger = () => screen.getByRole("button", { name: "Columns" });

/** Records whether the button was ever busy, across every render. */
function watchBusy(button: HTMLElement) {
  const seen = { busy: isBusy(button) };
  const observer = new MutationObserver(() => {
    if (isBusy(button)) seen.busy = true;
  });
  observer.observe(button, { attributes: true, attributeFilter: ["aria-busy"] });
  return seen;
}

beforeAll(async () => {
  // Compile the real dialog once, so a load in a test is only the gate.
  await vi.importActual("./DataGridSettingsModal");
});

beforeEach(async () => {
  vi.resetModules();
  mockSettingsModal();
  Object.assign(control, { loads: 0, mounts: 0, failures: 0, throwOnRender: false });
  control.gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  lazy = await import("./LazyDataGridModals");
  ({ DataGrid } = (await import("./DataGrid")) as unknown as {
    DataGrid: typeof DataGrid;
  });
  vi.useFakeTimers();
});

afterEach(() => {
  vi.doUnmock("./DataGridSettingsModal");
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("useDataGridSettingsModal with LazyDataGridSettingsModal", () => {
  it("loads nothing until the trigger is used", async () => {
    render(<Page />);
    await advance(LOADING_GRACE_MS * 4);
    expect(control.loads).toBe(0);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows loading after the grace period of a slow load, then opens one dialog", async () => {
    render(<Page />);
    fireEvent.click(trigger());

    await advance(LOADING_GRACE_MS - 1);
    expect(isBusy(trigger())).toBe(false);
    await advance(1);
    expect(isBusy(trigger())).toBe(true);

    release();
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
    expect(isBusy(trigger())).toBe(false);
  });

  it("never shows loading when the dialog is already loaded", async () => {
    control.gate = undefined;
    lazy.preloadDataGridSettingsModal();
    await vi.waitFor(() => expect(control.loads).toBe(1));
    await settle();

    render(<Page />);
    const seen = watchBusy(trigger());
    const fakeSetTimeout = globalThis.setTimeout;
    const delays: unknown[] = [];
    globalThis.setTimeout = ((handler: () => void, ms?: number) => {
      delays.push(ms);
      return fakeSetTimeout(handler, ms);
    }) as typeof setTimeout;
    try {
      fireEvent.click(trigger());
    } finally {
      globalThis.setTimeout = fakeSetTimeout;
    }
    // No grace timer is even started for a module that is already in.
    expect(delays).not.toContain(LOADING_GRACE_MS);
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    await advance(LOADING_GRACE_MS * 4);
    expect(seen.busy).toBe(false);
    expect(control.loads).toBe(1);
  });

  it("never shows loading when the load lands inside the grace period", async () => {
    render(<Page />);
    const seen = watchBusy(trigger());
    fireEvent.click(trigger());

    await advance(LOADING_GRACE_MS / 2);
    release();
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    await advance(LOADING_GRACE_MS * 4);
    expect(seen.busy).toBe(false);
  });

  it("prefetches on hover and focus without loading state or a dialog", async () => {
    render(<Page />);
    const seen = watchBusy(trigger());
    fireEvent.pointerEnter(trigger());
    act(() => trigger().focus());
    await advance(LOADING_GRACE_MS * 4);
    release();
    await settle();

    expect(seen.busy).toBe(false);
    expect(control.loads).toBe(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens exactly one dialog for clicks inside and after the grace period", async () => {
    render(<Page />);
    fireEvent.click(trigger());
    fireEvent.click(trigger());
    await advance(LOADING_GRACE_MS);
    expect(isBusy(trigger())).toBe(true);
    fireEvent.click(trigger());

    release();
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    await settle();
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
    expect(control.loads).toBe(1);
  });

  it("closes once on a failed load, then loads exactly once on the next open", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.failures = 1;
    const onOpenChange = vi.fn();
    render(<Page onOpenChange={onOpenChange} />);
    fireEvent.click(trigger());
    await advance(LOADING_GRACE_MS);
    expect(isBusy(trigger())).toBe(true);

    release();
    await vi.waitFor(() => expect(isBusy(trigger())).toBe(false));
    await settle();
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(control.loads).toBe(1);

    fireEvent.click(trigger());
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(control.loads).toBe(2);
    expect(isBusy(trigger())).toBe(false);
  });

  it("stays mounted between opens", async () => {
    control.gate = undefined;
    render(<Page />);
    fireEvent.click(trigger());
    let dialog = await vi.waitFor(() => screen.getByRole("dialog"));
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await vi.waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );

    fireEvent.click(trigger());
    dialog = await vi.waitFor(() => screen.getByRole("dialog"));
    expect(control.mounts).toBe(1);
    expect(control.loads).toBe(1);
  });

  it("renders a prefetched dialog in the click's own render pass, without suspending", async () => {
    control.gate = undefined;
    lazy.preloadDataGridSettingsModal();
    await vi.waitFor(() => expect(control.loads).toBe(1));
    await settle();

    render(<Page />);
    // Synchronous: no microtask, no timer. A suspending `lazy` shows nothing here.
    act(() => {
      fireEvent.click(trigger());
    });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(control.mounts).toBe(1);
  });

  it("renders a prefetched dialog in the same pass from DataGrid's own trigger", async () => {
    control.gate = undefined;
    lazy.preloadDataGridSettingsModal();
    await vi.waitFor(() => expect(control.loads).toBe(1));
    await settle();

    render(
      <DataGrid
        idKey="id"
        columns={[{ key: "name", header: "Name", renderCell: (row) => row.name }]}
        data={[{ id: "1", name: "row-1" }]}
        columnSettings={{}}
      />,
    );
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Table Settings" }));
    });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("suspends while the dialog is not loaded, then shows it", async () => {
    render(<Page />);
    act(() => {
      fireEvent.click(trigger());
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await settle();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    release();
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(control.mounts).toBe(1);
  });

  it("loads again on the next open after a dialog unmounted while its load failed", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.failures = 1;
    const { unmount } = render(<Page />);
    fireEvent.click(trigger());
    await settle();
    expect(control.loads).toBe(1);
    unmount();
    release();
    await settle();
    await advance(1000);
    await settle();

    const onOpenChange = vi.fn();
    render(<Page onOpenChange={onOpenChange} />);
    fireEvent.click(trigger());
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    await settle();
    expect(control.loads).toBe(2);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("opens on the first click after a failed hover prefetch", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.gate = undefined;
    control.failures = 1;
    const onOpenChange = vi.fn();
    render(<Page onOpenChange={onOpenChange} />);
    fireEvent.pointerEnter(trigger());
    await vi.waitFor(() => expect(control.failures).toBe(0));
    await settle();

    fireEvent.click(trigger());
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(control.loads).toBe(2);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("makes one attempt per click when the import always fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.gate = undefined;
    control.failures = Infinity;
    render(<Page />);
    for (let open = 1; open <= 3; open++) {
      fireEvent.click(trigger());
      for (let i = 0; i < 5; i++) {
        await settle();
        await advance(LOADING_GRACE_MS);
      }
      expect(control.loads).toBe(open);
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    }
  });

  it("shares one load with DataGrid's own trigger", async () => {
    control.gate = undefined;
    render(
      <>
        <Page />
        <DataGrid
          idKey="id"
          columns={[{ key: "name", header: "Name", renderCell: (row) => row.name }]}
          data={[{ id: "1", name: "row-1" }]}
          columnSettings={{}}
        />
      </>,
    );
    fireEvent.pointerEnter(trigger());
    await vi.waitFor(() => expect(control.loads).toBe(1));
    await settle();

    const gridTrigger = screen.getByRole("button", { name: "Table Settings" });
    const seen = watchBusy(gridTrigger);
    fireEvent.click(gridTrigger);
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(seen.busy).toBe(false);
    expect(control.loads).toBe(1);
  });
});

describe("LazyDataGridSettingsModal without the hook", () => {
  function Controlled({ onOpenChange }: { onOpenChange?: (isOpen: boolean) => void }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button label="Columns" onClick={() => setIsOpen(true)} />
        <lazy.LazyDataGridSettingsModal
          isOpen={isOpen}
          onOpenChange={(next) => {
            onOpenChange?.(next);
            setIsOpen(next);
          }}
          columns={COLUMNS}
          visibleColumnKeys={["name", "size"]}
          onApply={() => setIsOpen(false)}
        />
      </>
    );
  }

  it("loads on first open and closes through onOpenChange", async () => {
    control.gate = undefined;
    render(<Controlled />);
    await settle();
    expect(control.loads).toBe(0);

    fireEvent.click(trigger());
    const dialog = await vi.waitFor(() => screen.getByRole("dialog"));
    expect(control.loads).toBe(1);
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await vi.waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
  });

  it("closes on a failed load and loads again on the next open", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.gate = undefined;
    control.failures = 1;
    const onOpenChange = vi.fn();
    render(<Controlled onOpenChange={onOpenChange} />);

    fireEvent.click(trigger());
    await vi.waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
    await settle();
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(control.loads).toBe(1);

    fireEvent.click(trigger());
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(control.loads).toBe(2);
  });

  it("does not retry while a parent keeps isOpen true after a failed load", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.gate = undefined;
    control.failures = 1;
    const onOpenChange = vi.fn();
    const props = {
      onOpenChange,
      columns: COLUMNS,
      visibleColumnKeys: ["name", "size"],
      onApply: () => {},
    };
    const { rerender } = render(<lazy.LazyDataGridSettingsModal {...props} isOpen />);

    await vi.waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
    for (let i = 0; i < 5; i++) {
      await settle();
      await advance(LOADING_GRACE_MS);
    }
    rerender(<lazy.LazyDataGridSettingsModal {...props} isOpen />);
    await settle();
    expect(control.loads).toBe(1);
    expect(onOpenChange).toHaveBeenCalledTimes(1);

    rerender(<lazy.LazyDataGridSettingsModal {...props} isOpen={false} />);
    rerender(<lazy.LazyDataGridSettingsModal {...props} isOpen />);
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(control.loads).toBe(2);
  });

  it("opens after a failed prefetch with nothing mounted", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.gate = undefined;
    control.failures = 1;
    lazy.preloadDataGridSettingsModal();
    await vi.waitFor(() => expect(control.failures).toBe(0));
    await settle();

    const onOpenChange = vi.fn();
    render(<Controlled onOpenChange={onOpenChange} />);
    fireEvent.click(trigger());
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(control.loads).toBe(2);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("mounts open after another dialog unmounted while its load failed", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.failures = 1;
    const { unmount } = render(<Page />);
    fireEvent.click(trigger());
    await settle();
    unmount();
    release();
    await settle();

    const onOpenChange = vi.fn();
    render(
      <lazy.LazyDataGridSettingsModal
        isOpen
        onOpenChange={onOpenChange}
        columns={COLUMNS}
        visibleColumnKeys={["name"]}
        onApply={() => {}}
      />,
    );
    await vi.waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(control.loads).toBe(2);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("keeps one attempt per open when the import always fails and the parent keeps isOpen true", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.gate = undefined;
    control.failures = Infinity;
    const onOpenChange = vi.fn();
    const props = {
      onOpenChange,
      columns: COLUMNS,
      visibleColumnKeys: ["name", "size"],
      onApply: () => {},
    };
    const { rerender } = render(<lazy.LazyDataGridSettingsModal {...props} isOpen />);
    for (let open = 1; open <= 3; open++) {
      for (let i = 0; i < 5; i++) {
        await settle();
        await advance(LOADING_GRACE_MS);
        rerender(<lazy.LazyDataGridSettingsModal {...props} isOpen />);
      }
      expect(control.loads).toBe(open);
      expect(onOpenChange).toHaveBeenCalledTimes(open);
      rerender(<lazy.LazyDataGridSettingsModal {...props} isOpen={false} />);
      rerender(<lazy.LazyDataGridSettingsModal {...props} isOpen />);
    }
  });

  it("does not loop when an always-failing load rejects while the dialog is still suspended", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.failures = Infinity;
    const onOpenChange = vi.fn();
    render(
      <lazy.LazyDataGridSettingsModal
        isOpen
        onOpenChange={onOpenChange}
        columns={COLUMNS}
        visibleColumnKeys={["name"]}
        onApply={() => {}}
      />,
    );
    await settle();
    expect(control.loads).toBe(1);
    // The dialog has never committed; the rejection lands now.
    release();
    for (let i = 0; i < 10; i++) {
      await settle();
      await advance(LOADING_GRACE_MS);
    }
    expect(control.loads).toBe(1);
    expect(onOpenChange).toHaveBeenCalledTimes(1);
  });

  it("lets a render error inside the loaded dialog reach the outer boundary", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.gate = undefined;
    control.throwOnRender = true;

    class Outer extends Component<{ children: ReactNode }, { caught?: string }> {
      override state: { caught?: string } = {};
      static getDerivedStateFromError(error: Error) {
        return { caught: error.message };
      }
      override render() {
        return this.state.caught ? (
          <p>caught: {this.state.caught}</p>
        ) : (
          this.props.children
        );
      }
    }
    const onOpenChange = vi.fn();
    render(
      <Outer>
        <lazy.LazyDataGridSettingsModal
          isOpen
          onOpenChange={onOpenChange}
          columns={COLUMNS}
          visibleColumnKeys={["name"]}
          onApply={() => {}}
        />
      </Outer>,
    );

    expect(
      await vi.waitFor(() => screen.getByText("caught: render failed")),
    ).toBeVisible();
    expect(onOpenChange).not.toHaveBeenCalled();
  });
});

describe("LazyDataGridSettingsModal under a Suspense that retries above it", () => {
  // The dialog decides `renew()` once per open, but while an ancestor Suspense
  // keeps retrying before the dialog commits, each retry after a failed load
  // may start one more load. Bounded by those retries, never self-sustaining.
  const props = {
    onOpenChange: () => {},
    columns: COLUMNS,
    visibleColumnKeys: ["name"],
    onApply: () => {},
  };

  it("starts at most one load per ancestor retry, and none once it stops", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.gate = undefined;
    control.failures = Infinity;
    const retries = 5;
    let left = retries;
    let pending: Promise<void> | undefined;
    function Sibling(): null {
      if (left > 0) {
        pending ??= new Promise<void>((resolve) =>
          setTimeout(() => {
            left--;
            pending = undefined;
            resolve();
          }, 100),
        );
        throw pending;
      }
      return null;
    }
    render(
      <Suspense fallback="outer">
        <lazy.LazyDataGridSettingsModal isOpen {...props} />
        <Sibling />
      </Suspense>,
    );
    for (let i = 0; i < 20; i++) {
      await settle();
      await advance(100);
    }
    expect(left).toBe(0);
    const loads = control.loads;
    expect(loads).toBeGreaterThanOrEqual(1);
    expect(loads).toBeLessThanOrEqual(retries + 1);

    for (let i = 0; i < 20; i++) {
      await settle();
      await advance(LOADING_GRACE_MS);
    }
    expect(control.loads).toBe(loads);
  });

  it("stays at two loads under a sibling that never resolves, after a failed prefetch", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    control.gate = undefined;
    control.failures = Infinity;
    lazy.preloadDataGridSettingsModal();
    await settle();
    const never = new Promise<void>(() => {});
    function Never(): null {
      throw never;
    }
    render(
      <Suspense fallback="outer">
        <lazy.LazyDataGridSettingsModal isOpen {...props} />
        <Never />
      </Suspense>,
    );
    for (let i = 0; i < 20; i++) {
      await settle();
      await advance(200);
    }
    expect(control.loads).toBeLessThanOrEqual(2);
  });
});

describe("preloadDataGridSettingsModal", () => {
  it("loads once and never rejects, even when the load fails", async () => {
    control.gate = undefined;
    control.failures = 1;
    const unhandled = vi.fn();
    process.on("unhandledRejection", unhandled);
    try {
      lazy.preloadDataGridSettingsModal();
      lazy.preloadDataGridSettingsModal();
      await settle();
      expect(control.loads).toBe(1);
      await vi.waitFor(() => expect(control.failures).toBe(0));
      await settle();
      vi.useRealTimers();
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(unhandled).not.toHaveBeenCalled();

      // A failed preload is forgotten: the next one loads again.
      lazy.preloadDataGridSettingsModal();
      await vi.waitFor(() => expect(control.loads).toBe(2));
    } finally {
      process.off("unhandledRejection", unhandled);
    }
  });
});

describe("useDataGridExportModal with LazyDataGridExportModal", () => {
  function ExportPage() {
    const csv = lazy.useDataGridExportModal();
    return (
      <>
        <Button label="Export" {...csv.triggerProps} />
        <lazy.LazyDataGridExportModal
          {...csv.modalProps}
          columns={[{ key: "name", label: "Name", exportKeys: ["name"] }]}
          supportedKeys={["name"]}
          onExport={csv.close}
        />
      </>
    );
  }

  it("opens the export dialog from a trigger of its own", async () => {
    vi.useRealTimers();
    render(<ExportPage />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Export" }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("checkbox", { name: "Name" })).toBeInTheDocument();
  });
});
