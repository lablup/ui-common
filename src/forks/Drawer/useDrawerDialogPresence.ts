// Copyright (c) Meta Platforms, Inc. and affiliates.
//
// Forked from @astryxdesign/core 0.7.26, src/Drawer/useDrawerDialogPresence.ts
// (MIT; see NOTICE). Changed (marked `ui-common:`): a non-modal drawer opens
// with `show()`, not `showPopover()`, so it stays out of the top layer (Drawer.tsx).
// 0.7.17's focus return when the drawer is removed while open comes from
// ../focusReturn.ts, upstream's helper less its focus-ring rule. Left out:
// 0.7.26's close-time focus check (`trackLayerFocus` / `isLayerFocusStranded`
// and drawerFrameFocus.ts), which keeps the opener from taking focus back when
// focus already moved elsewhere. It reads core's per-document open-layer
// records, module state shared with core's other layers, so the fork still
// returns focus to the opener on every close.
// Provenance and the drift guard: src/forks/provenance.json.

"use client";

/**
 * @file useDrawerDialogPresence.ts
 * @input Controlled open state, modal mode, dialog ref, and rendered-state setter
 * @output Coordinates native dialog presence, exit timing, focus restoration, and unmount cleanup, including focus return after removal while open
 * @position Drawer-internal hook; consumed only by Drawer.tsx
 *
 * The drawer has two independent notions of presence:
 * - React's rendered state keeps the panel visible for its CSS exit.
 * - The native dialog's `open` state: `showModal()` (top layer) with a scrim,
 *   `show()` (in the page, by z-index) without (ui-common; lab uses
 *   `showPopover()`).
 *
 * Their close ordering is a browser-visible invariant: the panel must finish
 * its exit, then leave the active native host and hide in the same task. If the
 * hide lands a frame later, a transformed ancestor becomes the containing block
 * for the now-non-top-layer `position: fixed` panel and it paints back inside
 * the page for one frame.
 *
 * SYNC: When modified, update:
 * - /packages/core/src/Drawer/Drawer.test.tsx
 * - /.github/scripts/modal-close-visibility.js
 */

import {
  useEffect,
  useRef,
  type Dispatch,
  type RefObject,
  type SetStateAction,
} from "react";
import { flushSync } from "react-dom";

import { prepareFocusReturnOnRemoval } from "../focusReturn";

/** Slack past the computed transition before the backstop gives up waiting. */
const EXIT_BACKSTOP_BUFFER_MS = 50;

/**
 * Hold used when the transition duration cannot be read — an unresolved
 * `var()` outside a real browser. Picking a fixed number would otherwise make
 * an assumption about the consumer's theme.
 */
const EXIT_FALLBACK_MS = 250;

type UseDrawerDialogPresenceOptions = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  isOpen: boolean;
  isModal: boolean;
  setIsRendered: Dispatch<SetStateAction<boolean>>;
};

// ui-common: a non-modal drawer opens with `show()` and stacks by z-index, as
// it did before lab 0.6.5 moved it into the top layer as a manual popover.
// ui-common's `Modal` and notification stack are z-index surfaces too, so a
// top-layer drawer would paint over every one of them (Drawer.tsx).
function isDrawerHostOpen(dialog: HTMLDialogElement): boolean {
  return dialog.open;
}

function showDrawerHost(dialog: HTMLDialogElement, isModal: boolean): void {
  if (isModal) {
    dialog.showModal();
  } else {
    dialog.show();
  }
}

/** Leaves the native host; `close()` fires the native `close` event itself. */
function hideDrawerHost(dialog: HTMLDialogElement): void {
  if (dialog.open) {
    dialog.close();
  }
}

/**
 * Coordinates the native dialog and React-rendered presence for Drawer.
 *
 * Opening captures the trigger, opens the dialog (`showModal()` or `show()`),
 * and honours the component's `data-autofocus` contract. Closing waits for the
 * actual transform transition (with a computed-duration backstop), then calls
 * `close()` (which fires the native `close` event) and synchronously hides the
 * panel before the browser can paint it outside the top layer, then restores
 * focus to the captured trigger. Unmount cleanup closes a dialog left open by
 * React Activity or a removed subtree.
 */
export function useDrawerDialogPresence({
  dialogRef,
  isOpen,
  isModal,
  setIsRendered,
}: UseDrawerDialogPresenceOptions): void {
  // Element focused when the drawer opened — restored on close.
  const triggerElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (isOpen) {
      if (!isDrawerHostOpen(dialog)) {
        triggerElementRef.current = document.activeElement as HTMLElement | null;
        showDrawerHost(dialog, isModal);
        // React's autoFocus calls .focus() during commit, before the native host
        // is visible, so it silently fails — honour data-autofocus instead (same
        // contract as Dialog).
        dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus();
      }
      return;
    }

    if (!isDrawerHostOpen(dialog)) {
      return;
    }

    return waitForDrawerExit(dialog, () => {
      hideDrawerHost(dialog);
      // flushSync, not a plain setState: React's default scheduling can land
      // the commit after the next paint, and that one frame is exactly the
      // bug — the panel paints outside the top layer. Both happen in this
      // task, so the browser never gets to paint between them.
      // Upstream: the panel must stop painting in the task the native host closes.
      flushSync(() => {
        setIsRendered(false);
      });
      // Return focus after leaving the native host: a modal dialog makes the
      // rest of the document inert, so focusing earlier silently fails.
      triggerElementRef.current?.focus();
      triggerElementRef.current = null;
    });
  }, [dialogRef, isModal, isOpen, setIsRendered]);

  // Leave the active native host on unmount. When the drawer is mounted inside
  // an <Activity> that flips to mode="hidden", React runs effect cleanups (with
  // stale isOpen) instead of re-running the effect with isOpen=false. Leaving
  // the host active would strand the top-layer surface and skip the next open.
  // This is deliberately separate from the open/close effect: putting it in
  // that cleanup would cut off every delayed slide-out.
  useEffect(() => {
    const dialog = dialogRef.current;
    const returnFocusOnRemoval =
      dialog == null ? null : prepareFocusReturnOnRemoval(dialog);
    return () => {
      if (dialog && isDrawerHostOpen(dialog)) {
        hideDrawerHost(dialog);
      }
      // The trigger is null outside an open cycle.
      returnFocusOnRemoval?.(triggerElementRef.current);
    };
  }, [dialogRef]);
}

/**
 * Wait for the panel's transform transition, with a computed-duration
 * backstop. Mirrors BottomSheetPanel.waitForTransition: the native event is
 * authoritative, and the timeout only prevents a lost event from stranding an
 * open dialog.
 */
function waitForDrawerExit(
  element: HTMLDialogElement,
  complete: () => void,
): () => void {
  let done = false;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const finish = () => {
    if (done) {
      return;
    }
    done = true;
    if (timer != null) {
      clearTimeout(timer);
    }
    element.removeEventListener("transitionend", handleTransitionEnd);
    element.removeEventListener("transitioncancel", handleTransitionEnd);
    complete();
  };

  const handleTransitionEnd = (event: TransitionEvent) => {
    if (event.target === element && event.propertyName === "transform") {
      finish();
    }
  };

  element.addEventListener("transitionend", handleTransitionEnd);
  element.addEventListener("transitioncancel", handleTransitionEnd);

  const transitionMs = readTransformTransitionMs(element);
  timer = setTimeout(
    finish,
    (transitionMs ?? EXIT_FALLBACK_MS) + EXIT_BACKSTOP_BUFFER_MS,
  );

  return () => {
    done = true;
    if (timer != null) {
      clearTimeout(timer);
    }
    element.removeEventListener("transitionend", handleTransitionEnd);
    element.removeEventListener("transitioncancel", handleTransitionEnd);
  };
}

/** Read the transform transition's duration + delay from computed CSS. */
function readTransformTransitionMs(element: HTMLElement): number | null {
  const computed = window.getComputedStyle(element);
  const properties = computed.transitionProperty
    .split(",")
    .map((value) => value.trim());
  const durations = parseTimes(computed.transitionDuration);
  const delays = parseTimes(computed.transitionDelay);

  if (
    properties.length === 0 ||
    durations.length === 0 ||
    delays.length === 0 ||
    durations.includes(null) ||
    delays.includes(null)
  ) {
    return null;
  }

  return properties.reduce((longest, property, index) => {
    if (property !== "transform" && property !== "all") {
      return longest;
    }
    const duration = durations[index % durations.length];
    const delay = delays[index % delays.length];
    return Math.max(longest, (duration ?? 0) + (delay ?? 0));
  }, 0);
}

function parseTimes(value: string): (number | null)[] {
  return value.split(",").map((part) => {
    const trimmed = part.trim();
    const time = Number.parseFloat(trimmed);
    if (!Number.isFinite(time)) {
      return null;
    }
    if (trimmed.endsWith("ms")) {
      return time;
    }
    return trimmed.endsWith("s") ? time * 1000 : null;
  });
}
