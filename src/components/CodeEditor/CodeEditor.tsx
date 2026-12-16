/**
 * CodeEditor, Astryx lab's with the editing a product's code editor needs,
 * served from `@lablup/ui-common/lab` in place of lab's. The API is lab's,
 * plus `isWrapped`.
 *
 * - **Undo history.** Lab writes Tab, Enter and auto-closed brackets to the
 *   DOM itself, which the browser's undo stack does not record: a native undo
 *   after them leaves the text half-reverted. So this component keeps the
 *   history and answers Cmd/Ctrl+Z, Shift+Cmd/Ctrl+Z, Ctrl+Y and the
 *   `historyUndo` / `historyRedo` input events (the browser's Edit menu). A
 *   `value` it did not produce (a loaded file, a form reset) starts a new
 *   history.
 * - **Final newline.** A browser gives a newline that ends the text no line
 *   of its own, so the caret could not reach the empty last line. An editable
 *   editor shows one more newline than `value` when the text ends with one;
 *   `onChange` and the history never carry it. The gutter's number for a line
 *   the browser does not draw is hidden (CodeEditor.css).
 * - **Keys before lab's.** Enter keeps the line's indentation; a typed
 *   closing bracket or quote moves over the one already there; a key during
 *   IME composition is the browser's; the first Escape stays in the editor,
 *   so Escape then Tab leaves it without closing the modal around it.
 * - **The caller's key handlers run first.** A key the caller prevents in
 *   `onKeyDownCapture` stops there: neither this component nor lab acts on it.
 * - **Language values.** With no `tokenizer`, a language Astryx ships only as
 *   a value (TOML, GraphQL, Dockerfile, ...) is highlighted by name, below
 *   2,000 characters: from there lab tokenizes by name only and ignores
 *   `tokenizer`.
 * - **Layout.** `isWrapped` wraps long lines; the text box fills a height
 *   the caller gives the editor, so a click below the last line lands in it.
 */
import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
} from "react";
import {
  CodeEditor as AstryxCodeEditor,
  type CodeEditorProps as AstryxCodeEditorProps,
} from "@astryxdesign/lab";
import { mergeRefs } from "@astryxdesign/core/utils";

import { useUicTranslator } from "../../i18n/useUicTranslator";
import { codeTokenizerFor } from "./codeTokenizer";
import { emptyHistory, recordEdit, travel as travelHistory } from "./textHistory";

import "./CodeEditor.css";

export interface CodeEditorProps extends AstryxCodeEditorProps {
  /**
   * Wrap long lines instead of scrolling them sideways. The line numbers are
   * not shown while wrapped: the gutter has one row per line, not per row a
   * wrapped line takes.
   * @default false
   */
  isWrapped?: boolean;
}

const AUTO_CLOSE_PAIRS: Record<string, string> = {
  "(": ")",
  "[": "]",
  "{": "}",
  '"': '"',
  "'": "'",
  "`": "`",
};
const CLOSING_CHARACTERS = new Set(Object.values(AUTO_CLOSE_PAIRS));
const QUOTE_CHARACTERS = new Set(['"', "'", "`"]);

/** Keys lab does not count as "the next key" after Escape (its MODE_NEUTRAL_KEYS). */
const MODIFIER_KEYS = new Set(["Shift", "Control", "Alt", "Meta", "CapsLock"]);

// A quote after a word character is an apostrophe or a closing quote: the
// browser inserts it, and lab must not add a second one.
const isQuoteAfterWord = (key: string, text: string, caret: number) =>
  QUOTE_CHARACTERS.has(key) && /\w/.test(text[caret - 1] ?? "");

const textboxOf = (root: HTMLElement | null) =>
  root?.querySelector<HTMLElement>('[role="textbox"]') ?? null;

/** The selection's start and end as offsets into the text box's text. */
function selectionOffsetsIn(textbox: HTMLElement): [number, number] | null {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return null;
  const range = selection.getRangeAt(0);
  if (!textbox.contains(range.startContainer)) return null;
  const before = range.cloneRange();
  before.selectNodeContents(textbox);
  before.setEnd(range.startContainer, range.startOffset);
  const start = before.toString().length;
  return [start, start + range.toString().length];
}

function placeCaretIn(textbox: HTMLElement, offset: number) {
  const selection = window.getSelection();
  if (!selection) return;
  const range = document.createRange();
  const walker = document.createTreeWalker(textbox, NodeFilter.SHOW_TEXT);
  let remaining = offset;
  let node = walker.nextNode();
  while (node) {
    const length = node.textContent?.length ?? 0;
    if (remaining <= length) {
      range.setStart(node, remaining);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
      return;
    }
    remaining -= length;
    node = walker.nextNode();
  }
  range.selectNodeContents(textbox);
  range.collapse(false);
  selection.removeAllRanges();
  selection.addRange(range);
}

/**
 * Makes the text box read `to` instead of `from` by changing the end of its
 * last text node: a new node would drop the CSS Highlight ranges lab set on
 * the old one, and lab does not set them again for an unchanged value.
 */
function replaceTextEnd(textbox: HTMLElement, from: string, to: string) {
  const walker = document.createTreeWalker(textbox, NodeFilter.SHOW_TEXT);
  let last: Text | null = null;
  for (let node = walker.nextNode(); node; node = walker.nextNode())
    last = node as Text;
  const removed = from.length - to.length;
  if (last && to.startsWith(from)) last.appendData(to.slice(from.length));
  else if (last && from.startsWith(to) && last.length >= removed)
    last.deleteData(last.length - removed, removed);
  else textbox.textContent = to;
}

export function CodeEditor({
  value,
  onChange,
  language = "plaintext",
  isReadOnly = false,
  hasLineNumbers = false,
  isWrapped = false,
  tokenizer,
  escapeHint,
  className,
  onKeyDownCapture,
  onKeyDown,
  ref,
  ...rest
}: CodeEditorProps) {
  const t = useUicTranslator();
  const isEditable = !isReadOnly;

  // The text shown ends with one more newline than the value: its last,
  // empty line, which the browser would otherwise not draw.
  const hasExtraNewline = isEditable && value.endsWith("\n");
  const shownText = hasExtraNewline ? `${value}\n` : value;

  const rootRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef(emptyHistory(value));
  const pendingCaretRef = useRef<number | null>(null);
  const isEscapeArmedRef = useRef(false);
  // The keydown this component sends lab so it ends its Escape mode; neither
  // the caller's handlers nor this component's own see it.
  const nudgeRef = useRef<Event | null>(null);

  // A value this component did not produce starts a new history.
  useEffect(() => {
    if (historyRef.current.text !== value) historyRef.current = emptyHistory(value);
  }, [value]);

  // Runs after lab's own layout effect has written the new text: a parent's
  // layout effects run after its children's.
  useLayoutEffect(() => {
    const textbox = textboxOf(rootRef.current);
    if (pendingCaretRef.current !== null && textbox) {
      placeCaretIn(textbox, pendingCaretRef.current);
    }
    pendingCaretRef.current = null;
  }, [value]);

  const commit = (next: string) => {
    const history = recordEdit(historyRef.current, next, Date.now());
    if (history === historyRef.current) return;
    historyRef.current = history;
    onChange(next);
  };

  const travel = (step: -1 | 1) => {
    const result = travelHistory(historyRef.current, step);
    if (!result) return;
    historyRef.current = result.history;
    pendingCaretRef.current = result.caret;
    onChange(result.history.text);
  };

  // Lab reports the text shown. A newline that ends it with the caret before
  // it is the extra one: this component's, or one the browser added itself.
  const handleShownChange = (shown: string) => {
    const textbox = textboxOf(rootRef.current);
    const caret = (textbox && selectionOffsetsIn(textbox)?.[1]) ?? null;
    if (
      hasExtraNewline &&
      caret === shown.length &&
      shown.length > shownText.length &&
      shown.startsWith(shownText)
    ) {
      // Typed after the extra newline, where the caret shows on the empty last
      // line: the text goes before that newline.
      const next = value + shown.slice(shownText.length);
      pendingCaretRef.current = next.length;
      commit(next);
      return;
    }
    const keepsExtraNewline =
      shown.endsWith("\n") && (caret === null ? hasExtraNewline : caret < shown.length);
    const next = keepsExtraNewline ? shown.slice(0, -1) : shown;
    const nextCaret = Math.min(caret ?? next.length, next.length);
    if (next === value) {
      // Only the extra newline was deleted: no render follows to restore it.
      if (textbox && shown !== shownText) {
        replaceTextEnd(textbox, shown, shownText);
        placeCaretIn(textbox, nextCaret);
      }
      return;
    }
    // Lab rewrites the whole text when the extra newline comes or goes.
    if (keepsExtraNewline !== next.endsWith("\n")) pendingCaretRef.current = nextCaret;
    commit(next);
  };

  const handleKeyDownCapture = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.nativeEvent === nudgeRef.current) return;
    onKeyDownCapture?.(event);
    const wasEscapeArmed = isEscapeArmedRef.current;
    if (event.key !== "Escape" && !MODIFIER_KEYS.has(event.key)) {
      isEscapeArmedRef.current = false;
    }
    const textbox = textboxOf(rootRef.current);
    // Stopping the key here also keeps it from the caller's `onKeyDown`, so
    // that runs first; true when it prevented the key. Lab ends its "Escape,
    // then Tab" mode on the next key it sees, so it is sent one.
    const stopBeforeLab = () => {
      onKeyDown?.(event);
      event.stopPropagation();
      if (wasEscapeArmed && textbox) {
        isEscapeArmedRef.current = false;
        const nudge = new globalThis.KeyboardEvent("keydown", {
          key: "Unidentified",
          bubbles: true,
        });
        nudgeRef.current = nudge;
        textbox.dispatchEvent(nudge);
        nudgeRef.current = null;
      }
      return event.defaultPrevented;
    };
    // A key the caller prevented is the caller's: lab does not see it either.
    if (event.defaultPrevented) {
      stopBeforeLab();
      return;
    }
    if (!isEditable) return;
    if (event.nativeEvent.isComposing || event.keyCode === 229) {
      stopBeforeLab();
      return;
    }
    // AltGr arrives as Ctrl+Alt on Windows and types brackets on many layouts.
    if ((event.metaKey || event.ctrlKey) && !event.altKey) {
      const key = event.key.toLowerCase();
      const isUndo = key === "z" && !event.shiftKey;
      const isRedo = (key === "z" && event.shiftKey) || key === "y";
      if (!isUndo && !isRedo) return;
      if (stopBeforeLab()) return;
      event.preventDefault();
      travel(isUndo ? -1 : 1);
      return;
    }
    const offsets = textbox && selectionOffsetsIn(textbox);
    if (!textbox || !offsets) return;
    // A selection can reach past the extra newline shown after the value.
    const start = Math.min(offsets[0], value.length);
    const end = Math.min(offsets[1], value.length);

    if (event.key === "Enter" && !event.altKey) {
      if (stopBeforeLab()) return;
      event.preventDefault();
      const before = value.slice(0, start);
      const indent =
        before.slice(before.lastIndexOf("\n") + 1).match(/^\s*/)?.[0] ?? "";
      pendingCaretRef.current = start + 1 + indent.length;
      commit(`${before}\n${indent}${value.slice(end)}`);
      return;
    }
    if (start !== end || value[start] === undefined) {
      if (start === end && isQuoteAfterWord(event.key, value, start)) stopBeforeLab();
      return;
    }
    const isQuote = QUOTE_CHARACTERS.has(event.key);
    const previous = value[start - 1] ?? "";
    if (CLOSING_CHARACTERS.has(event.key) && value[start] === event.key) {
      // A quote in front of the same quote is typed over only inside a pair;
      // at the start of a word it opens a new one, without auto-closing.
      if (stopBeforeLab()) return;
      if (!isQuote || /\S/.test(previous)) {
        event.preventDefault();
        placeCaretIn(textbox, start + 1);
      }
      return;
    }
    if (isQuoteAfterWord(event.key, value, start)) stopBeforeLab();
  };

  // Lab's hint is "Escape, then Tab" to leave the editor. The first Escape
  // stays in the editor, so the modal around it does not close on it.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.nativeEvent === nudgeRef.current) return;
    onKeyDown?.(event);
    if (
      !isEditable ||
      event.defaultPrevented ||
      event.key !== "Escape" ||
      isEscapeArmedRef.current
    )
      return;
    isEscapeArmedRef.current = true;
    event.preventDefault();
    event.stopPropagation();
  };

  // Undo and redo from the browser's Edit menu arrive as `beforeinput` only.
  const onHistoryInput = useEffectEvent((step: -1 | 1) => travel(step));
  useEffect(() => {
    const textbox = textboxOf(rootRef.current);
    if (!textbox || !isEditable) return;
    const onBeforeInput = (event: InputEvent) => {
      if (event.inputType !== "historyUndo" && event.inputType !== "historyRedo")
        return;
      event.preventDefault();
      onHistoryInput(event.inputType === "historyUndo" ? -1 : 1);
    };
    // Lab leaves its Escape mode on blur; so does this component.
    const onBlur = () => {
      isEscapeArmedRef.current = false;
    };
    textbox.addEventListener("beforeinput", onBeforeInput);
    textbox.addEventListener("blur", onBlur);
    return () => {
      textbox.removeEventListener("beforeinput", onBeforeInput);
      textbox.removeEventListener("blur", onBlur);
    };
  }, [isEditable]);

  return (
    <AstryxCodeEditor
      {...rest}
      ref={mergeRefs<HTMLDivElement>(ref, rootRef)}
      className={[
        "uic-code-editor",
        isWrapped && "uic-code-editor--wrapped",
        // The gutter numbers a line after a final newline, which the browser
        // does not draw: the extra one shown, or the value's own when read-only.
        shownText.endsWith("\n") && "uic-code-editor--final-newline",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      value={shownText}
      onChange={handleShownChange}
      onKeyDownCapture={handleKeyDownCapture}
      onKeyDown={handleKeyDown}
      language={language}
      tokenizer={tokenizer ?? codeTokenizerFor(language)}
      isReadOnly={isReadOnly}
      hasLineNumbers={hasLineNumbers && !isWrapped}
      escapeHint={escapeHint ?? t("uic.CodeEditor.escapeHint")}
    />
  );
}

CodeEditor.displayName = "CodeEditor";
