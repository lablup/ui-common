/**
 * CodeEditor: Astryx lab's, with its own undo history, a reachable final
 * line, key handling before lab's, language values by name and wrapping.
 *
 * jsdom has no layout and user-event types nothing into a
 * `contenteditable="plaintext-only"` element, so text the browser itself
 * would insert is written with `typeText` (the DOM edit and the `input`
 * event a browser makes). Keys lab or this component handle go through
 * user-event. The stylesheet is read as source where a rule is the contract.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { createRef, useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CodeEditor as LabCodeEditor } from "@astryxdesign/lab";
import { afterEach, describe, expect, it, vi } from "vitest";

import * as labMirror from "../../astryx/lab";
import { CodeEditor, type CodeEditorProps } from "./CodeEditor";
import { HISTORY_COALESCE_MS } from "./textHistory";

const css = readFileSync(join(__dirname, "CodeEditor.css"), "utf8");

type HarnessProps = Omit<CodeEditorProps, "value" | "onChange" | "label"> & {
  initial?: string;
  onChange?: (value: string) => void;
};

/** A caller that keeps the value in state, as a form does. */
function Harness({ initial = "", onChange, ...props }: HarnessProps) {
  const [value, setValue] = useState(initial);
  return (
    <CodeEditor
      label="Code"
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
    />
  );
}

function setCaret(editor: HTMLElement, start: number, end = start) {
  const offsetIn = (offset: number): [Node, number] => {
    const walker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT);
    let remaining = offset;
    let node = walker.nextNode();
    while (node) {
      const length = node.textContent?.length ?? 0;
      if (remaining <= length) return [node, remaining];
      remaining -= length;
      node = walker.nextNode();
    }
    return [editor, editor.childNodes.length];
  };
  const range = document.createRange();
  range.setStart(...offsetIn(start));
  range.setEnd(...offsetIn(end));
  const selection = window.getSelection()!;
  selection.removeAllRanges();
  selection.addRange(range);
}

function caretOf(editor: HTMLElement): number {
  const range = window.getSelection()!.getRangeAt(0);
  const before = range.cloneRange();
  before.selectNodeContents(editor);
  before.setEnd(range.startContainer, range.startOffset);
  return before.toString().length;
}

/** What a browser does for typed or pasted text it inserts itself. */
function typeText(editor: HTMLElement, text: string) {
  const selection = window.getSelection()!;
  const range = selection.getRangeAt(0);
  range.deleteContents();
  const node = document.createTextNode(text);
  range.insertNode(node);
  range.setStartAfter(node);
  range.collapse(true);
  selection.removeAllRanges();
  selection.addRange(range);
  fireEvent.input(editor);
}

function renderEditor(initial = "", props: HarnessProps = {}) {
  const onChange = vi.fn();
  const user = userEvent.setup();
  const view = render(
    <div>
      <button type="button">before</button>
      <Harness initial={initial} onChange={onChange} {...props} />
      <button type="button">after</button>
    </div>,
  );
  const editor = screen.getByRole("textbox", { name: "Code" });
  editor.focus();
  setCaret(editor, initial.length);
  return { editor, onChange, user, ...view };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("CodeEditor: lab's API", () => {
  it("is what @lablup/ui-common/lab exports under lab's name", () => {
    expect(labMirror.CodeEditor).toBe(CodeEditor);
    expect(labMirror.CodeEditor).not.toBe(LabCodeEditor);
  });

  it("is named by its label and forwards its ref to the root", () => {
    const ref = createRef<HTMLDivElement>();
    render(<CodeEditor label="Query" value="" onChange={() => {}} ref={ref} />);
    const editor = screen.getByRole("textbox", { name: "Query" });
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toContainElement(editor);
    expect(ref.current).toHaveClass("uic-code-editor");
  });

  it("passes lab's own props through", () => {
    render(
      <CodeEditor
        label="Query"
        value=""
        onChange={() => {}}
        placeholder="Type a query"
        className="mine"
        data-testid="root"
      />,
    );
    expect(screen.getByText("Type a query")).toBeInTheDocument();
    expect(screen.getByTestId("root")).toHaveClass("uic-code-editor", "mine");
  });

  it("indents with Tab and leaves with Escape then Tab, as lab does", async () => {
    const { editor, onChange, user } = renderEditor();
    await user.keyboard("{Tab}");
    expect(onChange).toHaveBeenLastCalledWith("  ");
    expect(document.activeElement).toBe(editor);
    await user.keyboard("{Escape}{Tab}");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "after" }));
  });

  it("describes the editor with the catalog's escape hint, or the caller's", () => {
    const { editor, unmount } = renderEditor();
    expect(
      document.getElementById(editor.getAttribute("aria-describedby")!),
    ).toHaveTextContent("Press Escape then Tab to move focus out of the editor.");
    unmount();
    const { editor: other } = renderEditor("", { escapeHint: "Esc, Tab" });
    expect(
      document.getElementById(other.getAttribute("aria-describedby")!),
    ).toHaveTextContent("Esc, Tab");
  });
});

describe("CodeEditor: undo history", () => {
  it("undoes and redoes what lab writes to the DOM (Tab, an auto-closed bracket)", async () => {
    let now = 1_000;
    vi.spyOn(Date, "now").mockImplementation(() => now);
    const { editor, onChange, user } = renderEditor("f");
    await user.keyboard("{Tab}");
    expect(editor.textContent).toBe("f  ");
    now += HISTORY_COALESCE_MS * 2;
    await user.keyboard("(");
    expect(onChange).toHaveBeenLastCalledWith("f  ()");

    await user.keyboard("{Meta>}z{/Meta}");
    expect(onChange).toHaveBeenLastCalledWith("f  ");
    expect(caretOf(editor)).toBe(3);
    await user.keyboard("{Control>}z{/Control}");
    expect(onChange).toHaveBeenLastCalledWith("f");
    expect(editor.textContent).toBe("f");

    await user.keyboard("{Meta>}{Shift>}z{/Shift}{/Meta}");
    expect(onChange).toHaveBeenLastCalledWith("f  ");
    await user.keyboard("{Control>}y{/Control}");
    expect(onChange).toHaveBeenLastCalledWith("f  ()");
    expect(caretOf(editor)).toBe(5);
  });

  it("makes edits close together one step", async () => {
    vi.spyOn(Date, "now").mockReturnValue(1_000);
    const { editor, onChange, user } = renderEditor("");
    typeText(editor, "a");
    typeText(editor, "b");
    await user.keyboard("{Tab}");
    expect(onChange).toHaveBeenLastCalledWith("ab  ");
    await user.keyboard("{Meta>}z{/Meta}");
    expect(onChange).toHaveBeenLastCalledWith("");
  });

  it("takes undo and redo from the browser's Edit menu (beforeinput)", () => {
    const { editor, onChange } = renderEditor("x");
    typeText(editor, "y");
    expect(onChange).toHaveBeenLastCalledWith("xy");
    const undo = new InputEvent("beforeinput", {
      inputType: "historyUndo",
      bubbles: true,
      cancelable: true,
    });
    fireEvent(editor, undo);
    expect(undo.defaultPrevented).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith("x");
    fireEvent(
      editor,
      new InputEvent("beforeinput", { inputType: "historyRedo", cancelable: true }),
    );
    expect(onChange).toHaveBeenLastCalledWith("xy");
  });

  it("starts a new history for a value it did not produce", async () => {
    function Loader() {
      const [value, setValue] = useState("draft");
      return (
        <>
          <button type="button" onClick={() => setValue("loaded")}>
            Load
          </button>
          <CodeEditor label="Code" value={value} onChange={setValue} />
        </>
      );
    }
    const user = userEvent.setup();
    render(<Loader />);
    const editor = screen.getByRole("textbox", { name: "Code" });
    editor.focus();
    setCaret(editor, 5);
    typeText(editor, "!");
    expect(editor.textContent).toBe("draft!");
    await user.click(screen.getByRole("button", { name: "Load" }));
    editor.focus();
    setCaret(editor, 0);
    await user.keyboard("{Meta>}z{/Meta}");
    expect(editor.textContent).toBe("loaded");
  });

  it("leaves undo to the browser when read-only", () => {
    const { editor, onChange } = renderEditor("x", { isReadOnly: true });
    expect(fireEvent.keyDown(editor, { key: "z", metaKey: true })).toBe(true);
    expect(
      fireEvent(
        editor,
        new InputEvent("beforeinput", { inputType: "historyUndo", cancelable: true }),
      ),
    ).toBe(true);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("CodeEditor: final newline", () => {
  it("shows one more newline than an editable value ends with", () => {
    const { editor, container } = renderEditor("a\n", { hasLineNumbers: true });
    expect(editor.textContent).toBe("a\n\n");
    const root = container.querySelector(".uic-code-editor")!;
    expect(root).toHaveClass("uic-code-editor--final-newline");
    // Lab numbers three lines; the stylesheet hides the last (below).
    expect(root.querySelector('[aria-hidden="true"]')?.children).toHaveLength(3);
  });

  it("never reports the extra newline", () => {
    const { editor, onChange } = renderEditor("a\n");
    setCaret(editor, 2);
    typeText(editor, "b");
    expect(onChange).toHaveBeenLastCalledWith("a\nb");
    expect(editor.textContent).toBe("a\nb");
  });

  it("puts the extra newline back when only it was deleted", () => {
    const { editor, onChange } = renderEditor("a\n");
    editor.textContent = "a\n";
    setCaret(editor, 2);
    fireEvent.input(editor);
    expect(onChange).not.toHaveBeenCalled();
    expect(editor.textContent).toBe("a\n\n");
    expect(caretOf(editor)).toBe(2);
  });

  it("puts text typed after the extra newline before it", () => {
    const { editor, onChange } = renderEditor("a\n");
    setCaret(editor, 3);
    typeText(editor, "b");
    expect(onChange).toHaveBeenLastCalledWith("a\nb");
    expect(editor.textContent).toBe("a\nb");
    expect(caretOf(editor)).toBe(3);
  });

  it("keeps text pasted before the extra newline there, even when it starts with a newline", () => {
    const { editor, onChange } = renderEditor("a\n");
    setCaret(editor, 2);
    typeText(editor, "\nfoo");
    expect(onChange).toHaveBeenLastCalledWith("a\n\nfoo");
  });

  it("puts the extra newline back into the same text node, keeping lab's highlights", () => {
    const { editor, onChange } = renderEditor("x = 1\n");
    const text = editor.firstChild as Text;
    expect(text.data).toBe("x = 1\n\n");
    text.deleteData(6, 1);
    setCaret(editor, 6);
    fireEvent.input(editor);
    expect(onChange).not.toHaveBeenCalled();
    expect(editor.firstChild).toBe(text);
    expect(text.data).toBe("x = 1\n\n");
  });

  it("adds no newline when read-only, but still hides the number past the last line", () => {
    const { editor, container } = renderEditor("a\n", { isReadOnly: true });
    expect(editor.textContent).toBe("a\n");
    expect(container.querySelector(".uic-code-editor")).toHaveClass(
      "uic-code-editor--final-newline",
    );
  });

  it("marks nothing for text without a final newline", () => {
    const { container } = renderEditor("a");
    expect(container.querySelector(".uic-code-editor")).not.toHaveClass(
      "uic-code-editor--final-newline",
    );
  });

  it("hides the gutter's last number for such text", () => {
    expect(css).toMatch(
      /\.uic-code-editor--final-newline > \[dir="ltr"\] > \[aria-hidden="true"\] > :last-child \{\s*display: none;/,
    );
  });
});

describe("CodeEditor: keys before lab's", () => {
  it("keeps the line's indentation on Enter", async () => {
    const { editor, onChange, user } = renderEditor("  foo");
    await user.keyboard("{Enter}");
    expect(onChange).toHaveBeenLastCalledWith("  foo\n  ");
    expect(caretOf(editor)).toBe(8);
  });

  it("replaces the selection on Enter and keeps the new last line reachable", async () => {
    const { editor, onChange, user } = renderEditor("ab cd");
    setCaret(editor, 2, 5);
    await user.keyboard("{Enter}");
    expect(onChange).toHaveBeenLastCalledWith("ab\n");
    expect(editor.textContent).toBe("ab\n\n");
    expect(caretOf(editor)).toBe(3);
  });

  it("records Enter in the history", async () => {
    const { onChange, user } = renderEditor("a");
    await user.keyboard("{Enter}");
    await user.keyboard("{Meta>}z{/Meta}");
    expect(onChange).toHaveBeenLastCalledWith("a");
  });

  it("moves over a closing bracket or quote instead of typing a second one", () => {
    const { editor, onChange } = renderEditor("f()");
    setCaret(editor, 2);
    expect(fireEvent.keyDown(editor, { key: ")" })).toBe(false);
    expect(caretOf(editor)).toBe(3);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("moves over a closing quote inside a pair", () => {
    const { editor, onChange } = renderEditor('"a"');
    setCaret(editor, 2);
    expect(fireEvent.keyDown(editor, { key: '"' })).toBe(false);
    expect(caretOf(editor)).toBe(3);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("opens a quote before a word without closing it", () => {
    const { editor, onChange } = renderEditor('x = "');
    setCaret(editor, 4);
    // Not prevented: the browser types the quote; lab adds no second one.
    expect(fireEvent.keyDown(editor, { key: '"' })).toBe(true);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("types an apostrophe after a word without closing it", () => {
    const { editor, onChange } = renderEditor("it");
    expect(fireEvent.keyDown(editor, { key: "'" })).toBe(true);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("still auto-closes a bracket, as lab does", async () => {
    const { onChange, user } = renderEditor("f");
    // "[[" is user-event's escape for one "[".
    await user.keyboard("[[");
    expect(onChange).toHaveBeenLastCalledWith("f[]");
  });

  it("leaves keys during IME composition to the browser", () => {
    const { editor, onChange } = renderEditor("a");
    expect(fireEvent.keyDown(editor, { key: "Enter", isComposing: true })).toBe(true);
    expect(fireEvent.keyDown(editor, { key: "(", keyCode: 229 })).toBe(true);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("ends lab's Escape mode on a key during IME composition", async () => {
    const { editor, onChange, user } = renderEditor("a");
    await user.keyboard("{Escape}");
    fireEvent.keyDown(editor, { key: "Process", keyCode: 229 });
    await user.keyboard("{Tab}");
    expect(document.activeElement).toBe(editor);
    expect(onChange).toHaveBeenLastCalledWith("a  ");
  });

  it("keeps the next Escape in the editor after the caller prevented one", async () => {
    const onParentKeyDown = vi.fn();
    const user = userEvent.setup();
    let isPreventing = false;
    render(
      <div onKeyDown={(event) => onParentKeyDown(event.key)}>
        <Harness
          onKeyDownCapture={(event) => {
            if (isPreventing && event.key === "Escape") event.preventDefault();
          }}
        />
      </div>,
    );
    screen.getByRole("textbox", { name: "Code" }).focus();
    await user.keyboard("{Escape}");
    isPreventing = true;
    await user.keyboard("{Escape}");
    isPreventing = false;
    await user.keyboard("{Escape}");
    expect(onParentKeyDown).not.toHaveBeenCalledWith("Escape");
  });

  it("keeps the first Escape in the editor and lets the second through", async () => {
    const onParentKeyDown = vi.fn();
    const user = userEvent.setup();
    render(
      <div onKeyDown={(event) => onParentKeyDown(event.key)}>
        <Harness />
      </div>,
    );
    screen.getByRole("textbox", { name: "Code" }).focus();
    await user.keyboard("{Escape}");
    expect(onParentKeyDown).not.toHaveBeenCalled();
    await user.keyboard("{Escape}");
    expect(onParentKeyDown).toHaveBeenCalledWith("Escape");
  });

  it("keeps Escape then Tab leaving the editor", async () => {
    const onParentKeyDown = vi.fn();
    const user = userEvent.setup();
    render(
      <div onKeyDown={(event) => onParentKeyDown(event.key)}>
        <Harness />
        <button type="button">after</button>
      </div>,
    );
    screen.getByRole("textbox", { name: "Code" }).focus();
    await user.keyboard("{Escape}{Tab}");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "after" }));
    expect(onParentKeyDown).not.toHaveBeenCalledWith("Escape");
  });

  it("ends lab's Escape mode on a key it handles itself", async () => {
    const onKeyDown = vi.fn();
    const { editor, onChange, user } = renderEditor("a", {
      onKeyDown: (event) => onKeyDown(event.key),
    });
    await user.keyboard("{Escape}{Enter}{Tab}");
    expect(document.activeElement).toBe(editor);
    expect(onChange).toHaveBeenLastCalledWith("a\n  ");
    // The key that ends lab's mode is not the caller's.
    expect(onKeyDown).not.toHaveBeenCalledWith("Unidentified");
  });

  it("treats the next Escape after leaving the editor as a first one", async () => {
    const onParentKeyDown = vi.fn();
    const user = userEvent.setup();
    render(
      <div onKeyDown={(event) => onParentKeyDown(event.key)}>
        <Harness />
      </div>,
    );
    const editor = screen.getByRole("textbox", { name: "Code" });
    editor.focus();
    await user.keyboard("{Escape}");
    editor.blur();
    editor.focus();
    await user.keyboard("{Escape}");
    expect(onParentKeyDown).not.toHaveBeenCalled();
  });

  it("lets Escape through when read-only", async () => {
    const onParentKeyDown = vi.fn();
    const user = userEvent.setup();
    render(
      <div onKeyDown={(event) => onParentKeyDown(event.key)}>
        <Harness isReadOnly />
      </div>,
    );
    screen.getByRole("textbox", { name: "Code" }).focus();
    await user.keyboard("{Escape}");
    expect(onParentKeyDown).toHaveBeenCalledWith("Escape");
  });
});

describe("CodeEditor: the caller's key handlers", () => {
  it("runs the caller's key handlers next to its own", async () => {
    const onKeyDownCapture = vi.fn();
    const onKeyDown = vi.fn();
    const { user } = renderEditor("", { onKeyDownCapture, onKeyDown });
    await user.keyboard("a");
    expect(onKeyDownCapture).toHaveBeenCalled();
    expect(onKeyDown).toHaveBeenCalled();
  });

  it("runs them before its own", async () => {
    const seen: Array<[string, boolean]> = [];
    const { user } = renderEditor("a", {
      onKeyDownCapture: (event) => seen.push(["capture", event.defaultPrevented]),
      onKeyDown: (event) => seen.push(["bubble", event.defaultPrevented]),
    });
    await user.keyboard("{Escape}");
    // The first Escape is the editor's, yet the caller still sees it unprevented.
    expect(seen).toEqual([
      ["capture", false],
      ["bubble", false],
    ]);
  });

  it("runs the caller's onKeyDown for the keys it handles itself", async () => {
    const onKeyDown = vi.fn();
    const { editor, user } = renderEditor("f(", {
      onKeyDown: (event) => onKeyDown(event.key),
    });
    await user.keyboard("{Enter}");
    await user.keyboard("{Control>}z{/Control}");
    fireEvent.keyDown(editor, { key: "Process", keyCode: 229 });
    expect(onKeyDown.mock.calls.map(([key]) => key)).toEqual([
      "Enter",
      "Control",
      "z",
      "Process",
    ]);
  });

  it("leaves a key the caller prevents in onKeyDown to the caller", async () => {
    const { onChange, user } = renderEditor("run()", {
      onKeyDown: (event) => {
        if (event.key === "Enter") event.preventDefault();
      },
    });
    await user.keyboard("{Enter}");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("leaves a key the caller prevented to the caller", async () => {
    const { onChange, user } = renderEditor("run()", {
      onKeyDownCapture: (event) => {
        if (event.key === "Enter" && event.metaKey) event.preventDefault();
        if (event.key === "Tab") event.preventDefault();
      },
    });
    await user.keyboard("{Meta>}{Enter}{/Meta}");
    await user.keyboard("{Tab}");
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("CodeEditor: wrapping and height", () => {
  it("wraps long lines with isWrapped and drops the line numbers", () => {
    const { container } = renderEditor("a", { isWrapped: true, hasLineNumbers: true });
    const root = container.querySelector(".uic-code-editor")!;
    expect(root).toHaveClass("uic-code-editor--wrapped");
    expect(root.querySelector('[aria-hidden="true"]')).toBeNull();
    expect(css).toMatch(
      /\.uic-code-editor--wrapped \[role="textbox"\] \{\s*white-space: pre-wrap;\s*overflow-wrap: anywhere;/,
    );
  });

  it("shows line numbers and scrolls long lines by default", () => {
    const { container } = renderEditor("a", { hasLineNumbers: true });
    const root = container.querySelector(".uic-code-editor")!;
    expect(root).not.toHaveClass("uic-code-editor--wrapped");
    expect(root.querySelector('[aria-hidden="true"]')?.textContent).toBe("1");
  });

  it("grows the text box to the height the editor is given", () => {
    expect(css).toMatch(
      /\.uic-code-editor > \[dir="ltr"\] > :has\(> \[role="textbox"\]\) \{\s*display: flex;\s*flex-direction: column;/,
    );
    expect(css).toMatch(/\.uic-code-editor \[role="textbox"\] \{\s*flex-grow: 1;/);
  });
});
