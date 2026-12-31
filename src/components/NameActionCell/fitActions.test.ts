import { describe, expect, it } from "vitest";

import { fitActionCount, type ActionFit } from "./fitActions";

// Buttons of 24 and gaps of 2: two take 50, three 76, four 102.
const fit = ({ count = 4, ...over }: Partial<ActionFit> & { count?: number }) =>
  fitActionCount({
    widths: Array<number>(count).fill(24),
    available: 200,
    moreWidth: 24,
    gap: 2,
    minVisible: 0,
    hasMenuOnly: false,
    isLastIconOnly: true,
    ...over,
  });

describe("fitActionCount", () => {
  it("shows every action when they fit exactly", () => {
    expect(fit({ available: 102 })).toBe(4);
    expect(fit({ count: 0 })).toBe(0);
  });

  it("makes room for the more button once one folds", () => {
    // 101 - 26 for the more button leaves 75: two buttons, not three.
    expect(fit({ available: 101 })).toBe(2);
    expect(fit({ available: 76 })).toBe(2);
    expect(fit({ available: 75 })).toBe(1);
  });

  it("folds everything when the name leaves no room", () => {
    expect(fit({ available: 0 })).toBe(0);
    expect(fit({ available: -50 })).toBe(0);
  });

  it("keeps minVisible buttons, up to the number there are", () => {
    expect(fit({ available: -50, minVisible: 1 })).toBe(1);
    expect(fit({ available: -50, minVisible: 9 })).toBe(4);
  });

  it("reserves the more button that menu-only actions need anyway", () => {
    expect(fit({ available: 128, hasMenuOnly: true })).toBe(4);
    expect(fit({ available: 127, hasMenuOnly: true })).toBe(3);
  });

  it("counts a wide text button at its own width", () => {
    // 90 + 2 + 85 needs 177; one of them and the more button needs 116.
    expect(fit({ widths: [90, 85], available: 177, isLastIconOnly: false })).toBe(2);
    expect(fit({ widths: [90, 85], available: 176, isLastIconOnly: false })).toBe(1);
    expect(fit({ widths: [90, 85], available: 115, isLastIconOnly: false })).toBe(0);
  });

  it("does not fold a last icon button alone, which would save nothing", () => {
    expect(fit({ count: 1, available: 0 })).toBe(1);
    expect(fit({ count: 1, available: 0, isLastIconOnly: false })).toBe(0);
    expect(fit({ count: 1, available: 0, hasMenuOnly: true })).toBe(0);
    expect(fit({ count: 2, available: 49, minVisible: 1 })).toBe(2);
  });
});
