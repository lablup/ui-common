/**
 * Story checks shared by the ChartTooltip and RadialTooltip fork stories: what
 * the fork's card paints, read back in the browser.
 */
import { expect, waitFor } from "storybook/test";

/** The card paints the dark balloon, and no surface inside it paints a box. */
export async function expectOneBalloon(card: HTMLElement) {
  await waitFor(() =>
    expect(getComputedStyle(card).backgroundColor).not.toBe("rgba(0, 0, 0, 0)"),
  );
  for (const inner of card.querySelectorAll<HTMLElement>(
    ".uic-chart-tooltip-surface",
  )) {
    expect(getComputedStyle(inner).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    expect(getComputedStyle(inner).paddingInlineStart).toBe("0px");
  }
}

/** The card is in the page but shows nothing. */
export async function expectNoBalloon(card: HTMLElement) {
  await waitFor(() => expect(getComputedStyle(card).display).toBe("none"));
}
