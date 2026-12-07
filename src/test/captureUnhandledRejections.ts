import { onTestFinished } from "vitest";

/**
 * Collect the reasons of promise rejections nobody handles during the current
 * test, instead of letting Vitest fail the run on them. Vitest's own listener
 * is set aside for the test and put back when it finishes.
 *
 * jsdom has no `unhandledrejection` event on `window`, so this listens on
 * Node's `process`, which is where a rejection nobody handled ends up.
 */
export function captureUnhandledRejections(): unknown[] {
  const reasons: unknown[] = [];
  const previous = process.listeners("unhandledRejection");
  const listener = (reason: unknown) => {
    reasons.push(reason);
  };
  process.removeAllListeners("unhandledRejection");
  process.on("unhandledRejection", listener);
  onTestFinished(() => {
    process.off("unhandledRejection", listener);
    for (const restored of previous) process.on("unhandledRejection", restored);
  });
  return reasons;
}
