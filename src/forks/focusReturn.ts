// Copyright (c) Meta Platforms, Inc. and affiliates.
// Modifications copyright (c) Lablup Inc.
//
// Adapted from @astryxdesign/core 0.7.17, src/utils/focusReturn.ts
// (MIT; see NOTICE), which core does not export. Used by the Drawer and Tour
// forks.

import { isFocusDetached } from "@astryxdesign/core/utils";

/**
 * True when focus would be lost if `surface` hid now: nothing is focused, or
 * focus sits inside `surface`. Upstream's `isFocusLost`.
 */
function isFocusLost(surface: Element): boolean {
  const doc = surface.ownerDocument;
  return isFocusDetached(doc) || surface.contains(doc.activeElement);
}

/**
 * Prepares the focus return of a surface that may be removed while open.
 * Call it while the surface is mounted, and the returned function from the
 * effect cleanup with the opener. Once the commit has finished, the opener
 * takes focus only when the surface really left the document (StrictMode's
 * simulated unmount keeps it) and the removal lost focus, in the surface's
 * document and in the one that hosts its frame: a control the user pressed
 * outside keeps its focus.
 *
 * Upstream's `prepareFocusReturnOnRemoval`, with one part left out: the
 * opener takes focus through the browser's own `focus()`, not core's
 * `focusForLastInput`, whose rule for the focus ring (none after pointer
 * input) reads core's private interaction-modality state.
 */
export function prepareFocusReturnOnRemoval(
  surface: Element,
): (opener: Element | null) => void {
  const host = surface.ownerDocument.defaultView?.frameElement ?? null;
  return (opener) => {
    queueMicrotask(() => {
      if (surface.isConnected) return;
      if (!isFocusLost(surface) || (host != null && !isFocusLost(host))) return;
      if (opener != null && opener.isConnected) {
        (opener as HTMLElement).focus({ preventScroll: true });
      }
    });
  };
}
