/**
 * DataGrid's settings and export dialogs, loaded on first open, for a trigger
 * outside the grid. They share one load with the grid's own triggers. This
 * module must not import the dialogs statically: the settings dialog carries
 * dnd-kit.
 */
import type { ReactElement } from "react";

import type { DataGridExportModalProps } from "./DataGridExportModal";
import type { DataGridSettingsModalProps } from "./DataGridSettingsModal";
import {
  lazyModal,
  lazyModalComponent,
  useLazyModalTrigger,
  type LazyModalTrigger,
  type LazyModalTriggerProps,
} from "./lazyModal";

export const settingsModal = /* @__PURE__ */ lazyModal(() =>
  import("./DataGridSettingsModal").then((m) => m.DataGridSettingsModal),
);
export const exportModal = /* @__PURE__ */ lazyModal(() =>
  import("./DataGridExportModal").then((m) => m.DataGridExportModal),
);

/** The open state of a lazy DataGrid dialog and its trigger's props. */
export type DataGridModalTrigger = LazyModalTrigger;
/** Spread onto the `Button` or `IconButton` that opens a lazy DataGrid dialog. */
export type DataGridModalTriggerProps = LazyModalTriggerProps;

/**
 * `DataGridSettingsModal`, loaded on first open and kept mounted after it. A
 * failed load calls `onOpenChange(false)`; the next open loads again.
 */
export const LazyDataGridSettingsModal: (
  props: DataGridSettingsModalProps,
) => ReactElement | null = /* @__PURE__ */ lazyModalComponent(
  settingsModal,
  "LazyDataGridSettingsModal",
);

/**
 * `DataGridExportModal`, loaded on first open and kept mounted after it. A
 * failed load calls `onOpenChange(false)`; the next open loads again.
 */
export const LazyDataGridExportModal: (
  props: DataGridExportModalProps,
) => ReactElement | null = /* @__PURE__ */ lazyModalComponent(
  exportModal,
  "LazyDataGridExportModal",
);

/** Starts loading `DataGridSettingsModal`. Never rejects. */
export function preloadDataGridSettingsModal(): void {
  settingsModal.prefetch();
}

/** Starts loading `DataGridExportModal`. Never rejects. */
export function preloadDataGridExportModal(): void {
  exportModal.prefetch();
}

/**
 * Opens `LazyDataGridSettingsModal` from a trigger of your own: spread
 * `triggerProps` onto it and `modalProps` onto the dialog.
 */
export function useDataGridSettingsModal(): DataGridModalTrigger {
  return useLazyModalTrigger(settingsModal);
}

/**
 * Opens `LazyDataGridExportModal` from a trigger of your own: spread
 * `triggerProps` onto it and `modalProps` onto the dialog.
 */
export function useDataGridExportModal(): DataGridModalTrigger {
  return useLazyModalTrigger(exportModal);
}
