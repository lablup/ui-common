/**
 * A dialog that fails to load must leave its trigger usable: the next open
 * loads again. The settings dialog's first load below fails, as a chunk
 * request does when the network drops or a deploy replaced the file.
 */
import { Component, lazy, useEffect, type ComponentType, type ReactNode } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { DataGrid } from "./DataGrid";
import {
  lazyModal,
  lazyModalComponent,
  ModalLoadBoundary,
  ModalLoadError,
  type LazyModal,
  type LazyModalOpenProps,
} from "./lazyModal";

const loads = vi.hoisted(() => ({ settings: 0, failuresLeft: 1 }));

vi.mock("./DataGridSettingsModal", async (importOriginal) => {
  loads.settings++;
  if (loads.failuresLeft > 0) {
    loads.failuresLeft--;
    throw new Error("Failed to fetch dynamically imported module");
  }
  return importOriginal();
});

describe("lazyModal", () => {
  it("loads once however often it is prefetched", async () => {
    const load = vi.fn(async () => () => null);
    const modal = lazyModal(load);
    modal.prefetch();
    modal.prefetch();
    await waitFor(() => expect(load).toHaveBeenCalledTimes(1));
  });

  it("forgets a failed load, so the next prefetch tries again", async () => {
    const load = vi
      .fn<() => Promise<() => null>>()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValue(() => null);
    const modal = lazyModal(load);
    modal.prefetch();
    await waitFor(() => expect(load).toHaveBeenCalledTimes(1));
    await new Promise((resolve) => setTimeout(resolve));
    modal.prefetch();
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("swaps in a fresh lazy component on reset", () => {
    const modal = lazyModal(async () => () => null);
    const first = modal.Component;
    modal.reset();
    expect(modal.Component).not.toBe(first);
  });
});

describe("ModalLoadBoundary", () => {
  class Outer extends Component<{ children: ReactNode }, { caught?: string }> {
    override state: { caught?: string } = {};
    static getDerivedStateFromError(error: Error) {
      return { caught: error.message };
    }
    override render() {
      return this.state.caught ? `outer: ${this.state.caught}` : this.props.children;
    }
  }

  function Throws({ error }: { error: Error }): ReactNode {
    throw error;
  }

  it("catches a load failure and reports it", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const onLoadError = vi.fn();
    const { container } = render(
      <Outer>
        <ModalLoadBoundary onLoadError={onLoadError}>
          <Throws error={new ModalLoadError(new Error("offline"))} />
        </ModalLoadBoundary>
      </Outer>,
    );
    expect(onLoadError).toHaveBeenCalledWith(expect.any(ModalLoadError));
    expect(container).toBeEmptyDOMElement();
  });

  it("passes any other error on", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const onLoadError = vi.fn();
    const { container } = render(
      <Outer>
        <ModalLoadBoundary onLoadError={onLoadError}>
          <Throws error={new Error("render bug")} />
        </ModalLoadBoundary>
      </Outer>,
    );
    expect(onLoadError).not.toHaveBeenCalled();
    expect(container).toHaveTextContent("outer: render bug");
  });
});

describe("DataGrid after a dialog failed to load", () => {
  it("closes quietly and loads again on the next open", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const didCatch = vi.spyOn(ModalLoadBoundary.prototype, "componentDidCatch");
    render(
      <DataGrid<{ id: string; name: string }>
        idKey="id"
        columns={[{ key: "name", header: "Name", renderCell: (row) => row.name }]}
        data={[{ id: "1", name: "row-1" }]}
        columnSettings={{}}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Table Settings" });

    // A bare click: no pointer-enter, so the failing load is the dialog's own.
    fireEvent.click(trigger);
    await waitFor(() =>
      expect(didCatch).toHaveBeenCalledWith(
        expect.any(ModalLoadError),
        expect.anything(),
      ),
    );
    expect(loads.settings).toBe(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await userEvent.click(trigger);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(loads.settings).toBe(2);
  });
});

describe("lazyModalComponent", () => {
  it("keeps the element type a mount started with when the load lands later", async () => {
    let mounts = 0;
    function Dialog({ isOpen }: LazyModalOpenProps) {
      useEffect(() => {
        mounts++;
      }, []);
      return isOpen ? <div role="dialog" /> : null;
    }
    // A lazy that resolves while `loaded` is still unset, so the mount commits
    // on the lazy path and `loaded` appears afterwards.
    const resolved: { dialog?: ComponentType<LazyModalOpenProps> } = {};
    const Lazy = lazy(async () => ({ default: Dialog }));
    const modal: LazyModal<LazyModalOpenProps> = {
      isLoaded: false,
      load: async () => Dialog,
      prefetch: () => {},
      Component: Lazy,
      get loaded() {
        return resolved.dialog;
      },
      reset: () => {},
      renew: () => {},
    };
    const LazyDialog = lazyModalComponent(modal, "LazyDialog");

    const { rerender } = render(<LazyDialog isOpen />);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(mounts).toBe(1);

    resolved.dialog = Dialog;
    rerender(<LazyDialog isOpen={false} />);
    rerender(<LazyDialog isOpen />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(mounts).toBe(1);
  });
});
