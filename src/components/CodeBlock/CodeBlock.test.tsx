/**
 * CodeBlock and useClipboard: Astryx's, which also copy where the browser has
 * no Clipboard API. jsdom has neither that API nor the copy command, so both
 * are stubbed; the real browsers' copy command is not covered here.
 */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { CodeBlock as AstryxCodeBlock } from "@astryxdesign/core/CodeBlock";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useClipboard } from "../../hooks/clipboard";
import { CodeBlock } from "./CodeBlock";

const CODE = "pnpm install";
const copied: [type: string, text: string][] = [];
const execCommand = vi.fn();

function stubClipboardApi(clipboard: unknown) {
  Object.defineProperty(navigator, "clipboard", {
    value: clipboard,
    configurable: true,
  });
}

beforeEach(() => {
  copied.length = 0;
  execCommand.mockReset().mockImplementation(() => {
    document.body.dispatchEvent(
      Object.assign(new Event("copy", { bubbles: true, cancelable: true }), {
        clipboardData: {
          setData: (type: string, text: string) => copied.push([type, text]),
        },
      }),
    );
    return true;
  });
  Object.defineProperty(document, "execCommand", {
    value: execCommand,
    configurable: true,
  });
  stubClipboardApi(undefined);
});

afterEach(() => {
  Reflect.deleteProperty(document, "execCommand");
  Reflect.deleteProperty(navigator, "clipboard");
  vi.useRealTimers();
});

const copyButton = () => screen.getByRole("button", { name: "Copy code" });

describe("CodeBlock without the Clipboard API", () => {
  it("copies the code as plain text and shows the copied state for 2 seconds", () => {
    vi.useFakeTimers();
    const onCopy = vi.fn();
    render(<CodeBlock code={CODE} onCopy={onCopy} />);

    fireEvent.click(copyButton());

    expect(copied).toEqual([["text/plain", CODE]]);
    expect(onCopy).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(2000));
    expect(copyButton()).toBeInTheDocument();
  });

  it("reports a copy the browser refused", () => {
    execCommand.mockReturnValue(false);
    const onCopy = vi.fn();
    const onCopyError = vi.fn();
    render(<CodeBlock code={CODE} onCopy={onCopy} onCopyError={onCopyError} />);

    fireEvent.click(copyButton());

    expect(onCopy).not.toHaveBeenCalled();
    expect(onCopyError).toHaveBeenCalledWith(expect.any(Error));
    expect(screen.queryByRole("button", { name: "Copied" })).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Failed to copy value to clipboard." }),
    ).toBeInTheDocument();
  });

  it("keeps the caller's controls before Copy, and hides Copy when asked", () => {
    const { rerender } = render(
      <CodeBlock code={CODE} endContent={<button type="button">Run</button>} />,
    );
    expect(
      screen
        .getAllByRole("button")
        .map((b) => b.getAttribute("aria-label") ?? b.textContent),
    ).toEqual(["Run", "Copy code"]);

    rerender(<CodeBlock code={CODE} hasCopyButton={false} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("does not toggle a collapsible block", () => {
    // Astryx collapses only a block of several lines.
    const lines = Array.from({ length: 30 }, (_, i) => `line ${i}`).join("\n");
    render(<CodeBlock code={lines} title="Install" isCollapsible />);
    const header = screen.getByRole("button", { name: /Install/ });
    const wasExpanded = header.getAttribute("aria-expanded");

    fireEvent.click(copyButton());

    expect(header).toHaveAttribute("aria-expanded", wasExpanded);
  });

  it("renders Copy as Astryx's does, its colour from ui-common's stylesheet", () => {
    const markup = () => {
      const button = copyButton();
      button.classList.remove("uic-code-block__copy", ...copyColorClasses);
      return button.outerHTML.replace(/_r_\w+_/g, "id");
    };
    // Astryx's default ghost colour, and its own Copy's tint.
    const copyColorClasses = ["x1tgivj0", "x1mjzq1q"];
    const own = render(<CodeBlock code={CODE} title="Install" />);
    const html = markup();
    own.unmount();
    render(<AstryxCodeBlock code={CODE} title="Install" />);
    expect(html).toBe(markup());
  });

  it("is still needed: Astryx's CodeBlock does not copy", async () => {
    render(<AstryxCodeBlock code={CODE} />);

    await act(async () => fireEvent.click(copyButton()));

    expect(copied).toEqual([]);
  });
});

it("CodeBlock renders Astryx's markup when the Clipboard API is there", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  stubClipboardApi({ writeText });
  const own = render(<CodeBlock code={CODE} title="Install" />);
  const html = own.container.innerHTML;
  await act(async () => fireEvent.click(copyButton()));
  expect(writeText).toHaveBeenCalledWith(CODE);
  expect(execCommand).not.toHaveBeenCalled();
  own.unmount();

  const astryx = render(<AstryxCodeBlock code={CODE} title="Install" />);
  const withoutIds = (s: string) => s.replace(/_r_\w+_/g, "id");
  expect(withoutIds(html)).toBe(withoutIds(astryx.container.innerHTML));
});

describe("useClipboard", () => {
  const results: boolean[] = [];
  function CopyAnswer() {
    const { copy, isCopied } = useClipboard();
    return (
      <button
        type="button"
        onClick={() => void copy("an answer").then((r) => results.push(r))}
      >
        {isCopied ? "copied" : "copy"}
      </button>
    );
  }
  beforeEach(() => {
    results.length = 0;
  });
  const click = () => act(async () => fireEvent.click(screen.getByRole("button")));

  it("copies with the copy command without the Clipboard API", async () => {
    render(<CopyAnswer />);
    await click();
    expect(copied).toEqual([["text/plain", "an answer"]]);
    expect(results).toEqual([true]);
    expect(screen.getByRole("button")).toHaveTextContent("copied");
  });

  it("resolves false and stays uncopied when the browser refuses", async () => {
    execCommand.mockReturnValue(false);
    render(<CopyAnswer />);
    await click();
    expect(results).toEqual([false]);
    expect(screen.getByRole("button")).toHaveTextContent(/^copy$/);
  });

  it("writes through the Clipboard API when it is there", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    stubClipboardApi({ writeText });
    render(<CopyAnswer />);
    await click();
    expect(writeText).toHaveBeenCalledWith("an answer");
    expect(execCommand).not.toHaveBeenCalled();
    expect(results).toEqual([true]);
  });
});
