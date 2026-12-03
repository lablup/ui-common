/**
 * DataGrid loads its settings and export dialogs on first open
 * (lazyModal.tsx). Each `vi.mock` factory below runs once per load of the
 * dialog's module, so the counters are the number of loads.
 */
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { DataGrid, type DataGridColumn } from "./DataGrid";

const loads = vi.hoisted(() => ({ settings: 0, export: 0 }));

vi.mock("./DataGridSettingsModal", async (importOriginal) => {
  loads.settings++;
  return importOriginal();
});
vi.mock("./DataGridExportModal", async (importOriginal) => {
  loads.export++;
  return importOriginal();
});

interface Row {
  id: string;
  name: string;
  size: number;
}

const COLUMNS: DataGridColumn<Row>[] = [
  {
    key: "name",
    header: "Name",
    renderCell: (row) => row.name,
    isAlwaysVisible: true,
    exportKeys: ["name"],
  },
  {
    key: "size",
    header: "Size",
    renderCell: (row) => String(row.size),
    exportKeys: ["size"],
  },
];

const renderGrid = () =>
  render(
    <DataGrid<Row>
      idKey="id"
      columns={COLUMNS}
      data={[{ id: "1", name: "row-1", size: 1 }]}
      columnSettings={{}}
      csvExport={{ supportedKeys: ["name", "size"], onExport: async () => {} }}
    />,
  );

describe("DataGrid's lazy dialogs", () => {
  it("loads neither dialog with the grid", () => {
    renderGrid();
    expect(loads).toEqual({ settings: 0, export: 0 });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("prefetches a dialog once, on pointer-enter or focus of its trigger", async () => {
    renderGrid();
    const settings = screen.getByRole("button", { name: "Table Settings" });
    const csv = screen.getByRole("button", { name: "Export CSV" });

    await userEvent.hover(settings);
    await waitFor(() => expect(loads.settings).toBe(1));
    await userEvent.unhover(settings);
    await userEvent.hover(settings);
    act(() => settings.focus());

    act(() => csv.focus());
    await waitFor(() => expect(loads.export).toBe(1));
    await userEvent.hover(csv);

    expect(loads).toEqual({ settings: 1, export: 1 });
  });

  it("opens the dialog on click, without loading it again", async () => {
    renderGrid();
    await userEvent.click(screen.getByRole("button", { name: "Table Settings" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(loads.settings).toBe(1);
  });

  it("keeps the dialog's behaviour across close and reopen", async () => {
    renderGrid();
    const trigger = screen.getByRole("button", { name: "Table Settings" });

    await userEvent.click(trigger);
    let dialog = await screen.findByRole("dialog");
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Size" }));
    expect(within(dialog).getByRole("checkbox", { name: "Size" })).not.toBeChecked();
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());

    // Fresh on every open, as when the dialog was imported statically.
    await userEvent.click(trigger);
    dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("checkbox", { name: "Size" })).toBeChecked();

    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Size" }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Apply" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(screen.getAllByRole("columnheader").map((th) => th.textContent)).toEqual([
      "Name",
    ]);
    expect(loads.settings).toBe(1);
  });
});
