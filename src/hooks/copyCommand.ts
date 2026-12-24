import { useAnnounce, type UseClipboardOptions } from "@astryxdesign/core/hooks";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/** Astryx's `useClipboard` default. */
const DEFAULT_RESET_AFTER_MS = 2000;

const subscribeToNothing = () => () => {};

/** Browsers offer the Clipboard API only on HTTPS and localhost. */
export function hasClipboardApi(): boolean {
  return navigator.clipboard !== undefined;
}

/** `hasClipboardApi` for a render: true on the server, so hydration matches. */
export function useHasClipboardApi(): boolean {
  return useSyncExternalStore(subscribeToNothing, hasClipboardApi, () => true);
}

/**
 * Copies plain text with the browser's copy command, which needs no HTTPS. The
 * text goes in through the `copy` event, so focus and the selection stay where
 * they are. Returns whether the browser copied.
 */
export function copyWithCommand(text: string): boolean {
  let isWritten = false;
  const onCopy = (event: ClipboardEvent) => {
    if (!event.clipboardData) return;
    event.clipboardData.setData("text/plain", text);
    event.preventDefault();
    // The page's own copy handlers must not change this copy.
    event.stopImmediatePropagation();
    isWritten = true;
  };
  // WebKit runs the command without a selection only when this is cancelled.
  const onBeforeCopy = (event: Event) => event.preventDefault();
  window.addEventListener("copy", onCopy, true);
  window.addEventListener("beforecopy", onBeforeCopy, true);
  try {
    return document.execCommand("copy") && isWritten;
  } catch {
    return false;
  } finally {
    window.removeEventListener("copy", onCopy, true);
    window.removeEventListener("beforecopy", onBeforeCopy, true);
  }
}

export interface UseCopyCommandOptions extends UseClipboardOptions {
  /** Announced to the assertive live region when the browser does not copy. */
  announceFailure?: string;
}

/** Astryx's `useClipboard` over the copy command, plus the failed state. */
export function useCopyCommand({
  announce: announceMessage,
  announceFailure,
  resetAfterMs = DEFAULT_RESET_AFTER_MS,
}: UseCopyCommandOptions) {
  const announce = useAnnounce();
  const [result, setResult] = useState<"copied" | "failed">();
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copy = useCallback(
    (text: string): boolean => {
      const didCopy = copyWithCommand(text);
      setResult(didCopy ? "copied" : "failed");
      if (didCopy && announceMessage) announce(announceMessage);
      if (!didCopy && announceFailure) announce(announceFailure, "assertive");
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setResult(undefined), resetAfterMs);
      return didCopy;
    },
    [announce, announceMessage, announceFailure, resetAfterMs],
  );

  return { copy, isCopied: result === "copied", isFailed: result === "failed" };
}
