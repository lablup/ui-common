/** How many of a `NameActionCell`'s actions fit beside the name as buttons. */

export interface ActionFit {
  /** Width of each action that may show as a button, in order; no menu-only ones. */
  widths: readonly number[];
  /** Width left for the buttons once the name has its minimum. */
  available: number;
  /** Width of the "more" button, which is that of an icon button. */
  moreWidth: number;
  /** Gap between two buttons. */
  gap: number;
  /** Buttons kept however narrow the cell gets. */
  minVisible: number;
  /** The "more" button is there anyway, for menu-only actions. */
  hasMenuOnly: boolean;
  /** The last action has an icon, so its button is as wide as the "more" button. */
  isLastIconOnly: boolean;
}

export function fitActionCount({
  widths,
  available,
  moreWidth,
  gap,
  minVisible,
  hasMenuOnly,
  isLastIconOnly,
}: ActionFit): number {
  const count = widths.length;
  if (count === 0) return 0;
  const rowWidth = (n: number) =>
    widths.slice(0, n).reduce((sum, width) => sum + width, 0) +
    Math.max(0, n - 1) * gap;
  const more = moreWidth + gap;

  const room = hasMenuOnly ? available - more : available;
  if (room > 0 && rowWidth(count) <= room) return count;

  const roomBesideMore = hasMenuOnly ? room : room - more;
  let shown = 0;
  while (shown < count && rowWidth(shown + 1) <= roomBesideMore) shown++;
  shown = Math.min(count, Math.max(shown, minVisible));

  // Folding the last icon button alone would only swap it for a "more" button
  // of the same width.
  if (!hasMenuOnly && isLastIconOnly && count - shown === 1) return count;
  return shown;
}
