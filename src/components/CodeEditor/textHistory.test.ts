import { describe, expect, it } from "vitest";

import {
  HISTORY_COALESCE_MS,
  HISTORY_LIMIT,
  changeBetween,
  emptyHistory,
  mergedChange,
  recordEdit,
  travel,
} from "./textHistory";

describe("changeBetween", () => {
  it("keeps only the text that differs, not the document", () => {
    const document = `${"a".repeat(10_000)}\n${"b".repeat(10_000)}`;
    const edited = `${"a".repeat(10_000)}\nx${"b".repeat(10_000)}`;
    expect(changeBetween(document, edited)).toEqual({
      at: 10_001,
      removed: "",
      inserted: "x",
    });
  });

  it("describes a replacement and a deletion", () => {
    expect(changeBetween("let a = 1;", "let b = 1;")).toEqual({
      at: 4,
      removed: "a",
      inserted: "b",
    });
    expect(changeBetween("foo()", "foo")).toEqual({
      at: 3,
      removed: "()",
      inserted: "",
    });
  });

  it("finds no change between equal texts", () => {
    expect(changeBetween("same", "same")).toEqual({ at: 4, removed: "", inserted: "" });
  });
});

describe("mergedChange", () => {
  it("joins two edits into the one change between the first text and the last", () => {
    const first = changeBetween("ab", "aXb");
    const second = changeBetween("aXb", "aXYb");
    expect(mergedChange(first, second, "aXb", "aXYb")).toEqual(
      changeBetween("ab", "aXYb"),
    );
  });

  it("joins an edit that starts before the first one", () => {
    const first = changeBetween("abc", "abXc");
    const second = changeBetween("abXc", "Yc");
    expect(mergedChange(first, second, "abXc", "Yc")).toEqual({
      at: 0,
      removed: "ab",
      inserted: "Y",
    });
  });
});

describe("recordEdit", () => {
  it("records nothing for the text it already ends at", () => {
    const history = emptyHistory("a");
    expect(recordEdit(history, "a", 0)).toBe(history);
  });

  it("coalesces edits closer together than the coalescing window", () => {
    let history = emptyHistory("");
    history = recordEdit(history, "a", 1_000);
    history = recordEdit(history, "ab", 1_000 + HISTORY_COALESCE_MS - 1);
    expect(history.changes).toEqual([{ at: 0, removed: "", inserted: "ab" }]);
    history = recordEdit(history, "abc", 1_000 + 3 * HISTORY_COALESCE_MS);
    expect(history.changes).toHaveLength(2);
    expect(history.applied).toBe(2);
  });

  it("leaves no step for a burst that ends where it began", () => {
    let history = emptyHistory("x");
    history = recordEdit(history, "xa", 1_000);
    history = recordEdit(history, "x", 1_100);
    expect(history.changes).toEqual([]);
    expect(history.lastEditAt).toBe(0);
  });

  it("drops the steps that were undone", () => {
    let history = emptyHistory("");
    history = recordEdit(history, "a", 1_000);
    history = recordEdit(history, "ab", 10_000);
    history = travel(history, -1)!.history;
    history = recordEdit(history, "ac", 20_000);
    expect(history.changes.map((c) => c.inserted)).toEqual(["a", "c"]);
  });

  it(`keeps the last ${HISTORY_LIMIT} steps`, () => {
    let history = emptyHistory("");
    for (let i = 1; i <= HISTORY_LIMIT + 10; i += 1) {
      history = recordEdit(history, "x".repeat(i), i * HISTORY_COALESCE_MS * 2);
    }
    expect(history.changes).toHaveLength(HISTORY_LIMIT);
    expect(history.applied).toBe(HISTORY_LIMIT);
  });
});

describe("travel", () => {
  it("undoes and redoes a step and says where the caret goes", () => {
    let history = emptyHistory("ab");
    history = recordEdit(history, "aXYb", 1_000);
    const undone = travel(history, -1)!;
    expect(undone.history.text).toBe("ab");
    expect(undone.caret).toBe(1);
    const redone = travel(undone.history, 1)!;
    expect(redone.history.text).toBe("aXYb");
    expect(redone.caret).toBe(3);
  });

  it("has nowhere to go past either end", () => {
    const history = recordEdit(emptyHistory(""), "a", 1_000);
    expect(travel(history, 1)).toBeNull();
    expect(travel(travel(history, -1)!.history, -1)).toBeNull();
  });
});
