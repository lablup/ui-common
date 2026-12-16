/**
 * The undo history of ui-common's `CodeEditor`, as plain data.
 *
 * A step is the text it removed and the text it inserted at one offset, not
 * a copy of the document, so a long history of a large file stays small.
 */

/** One undo step: at `at`, `removed` was replaced with `inserted`. */
export interface TextChange {
  at: number;
  removed: string;
  inserted: string;
}

export interface TextHistory {
  /** Every step, oldest first; the first `applied` of them are done. */
  changes: TextChange[];
  applied: number;
  /** When the last step was recorded, for coalescing; 0 after an undo or redo. */
  lastEditAt: number;
  /** The text the history ends at: the value the editor last produced. */
  text: string;
}

/** Edits closer together than this are one undo step. */
export const HISTORY_COALESCE_MS = 400;
/** The oldest steps beyond this many are dropped. */
export const HISTORY_LIMIT = 500;

export function emptyHistory(text: string): TextHistory {
  return { changes: [], applied: 0, lastEditAt: 0, text };
}

// A slice of a long string keeps the whole string alive in V8, so a step
// stores copies: it must not hold on to a document.
function textChange(at: number, removed: string, inserted: string): TextChange {
  return {
    at,
    removed: structuredClone(removed),
    inserted: structuredClone(inserted),
  };
}

/** The one change that turns `from` into `to`: their common prefix and suffix kept. */
export function changeBetween(from: string, to: string): TextChange {
  const limit = Math.min(from.length, to.length);
  let prefix = 0;
  while (prefix < limit && from.charCodeAt(prefix) === to.charCodeAt(prefix))
    prefix += 1;
  let suffix = 0;
  while (
    suffix < limit - prefix &&
    from.charCodeAt(from.length - 1 - suffix) === to.charCodeAt(to.length - 1 - suffix)
  )
    suffix += 1;
  return textChange(
    prefix,
    from.slice(prefix, from.length - suffix),
    to.slice(prefix, to.length - suffix),
  );
}

/**
 * `first` then `second`, as one change. `between` is the text after `first`
 * only, `after` the text after both.
 */
export function mergedChange(
  first: TextChange,
  second: TextChange,
  between: string,
  after: string,
): TextChange {
  const at = Math.min(first.at, second.at);
  const firstEnd = first.at + first.inserted.length;
  const end = Math.max(firstEnd, second.at + second.removed.length);
  return textChange(
    at,
    between.slice(at, first.at) + first.removed + between.slice(firstEnd, end),
    after.slice(at, end + second.inserted.length - second.removed.length),
  );
}

/**
 * The history after the editor produced `next` at time `now`. Steps undone
 * before it are dropped; an edit within `HISTORY_COALESCE_MS` of the last
 * one joins its step, and a burst that ends where it began leaves no step.
 */
export function recordEdit(
  history: TextHistory,
  next: string,
  now: number,
): TextHistory {
  if (next === history.text) return history;
  const done = history.changes.slice(0, history.applied);
  const last = done.at(-1);
  const change = changeBetween(history.text, next);
  const merged =
    last && now - history.lastEditAt < HISTORY_COALESCE_MS
      ? mergedChange(last, change, history.text, next)
      : undefined;
  const isUndone = merged !== undefined && merged.removed === merged.inserted;
  const changes = [
    ...(merged ? done.slice(0, -1) : done),
    ...(isUndone ? [] : [merged ?? change]),
  ].slice(-HISTORY_LIMIT);
  return {
    changes,
    applied: changes.length,
    lastEditAt: isUndone ? 0 : now,
    text: next,
  };
}

/**
 * One undo (`-1`) or redo (`1`) step: the history after it and where the
 * caret goes, or `null` when there is no step that way.
 */
export function travel(
  history: TextHistory,
  step: -1 | 1,
): { history: TextHistory; caret: number } | null {
  const change = history.changes[history.applied + (step === -1 ? -1 : 0)];
  if (!change) return null;
  const [from, to] =
    step === -1 ? [change.inserted, change.removed] : [change.removed, change.inserted];
  const text =
    history.text.slice(0, change.at) + to + history.text.slice(change.at + from.length);
  return {
    history: {
      changes: history.changes,
      applied: history.applied + step,
      lastEditAt: 0,
      text,
    },
    caret: change.at + to.length,
  };
}
