/**
 * The props ui-common's CodeEditor hands lab's. jsdom has no CSS Custom
 * Highlight API, so lab never calls a tokenizer here: which one it would get
 * is read from the props, with lab's component replaced by a recorder.
 */
import { render } from "@testing-library/react";
import type * as Lab from "@astryxdesign/lab";
import type { CodeEditorProps as LabCodeEditorProps } from "@astryxdesign/lab";
import { beforeEach, describe, expect, it, vi } from "vitest";

const received = vi.hoisted(() => ({ props: [] as LabCodeEditorProps[] }));

vi.mock("@astryxdesign/lab", async (importOriginal) => ({
  ...(await importOriginal<typeof Lab>()),
  CodeEditor: (props: LabCodeEditorProps) => {
    received.props.push(props);
    return null;
  },
}));

const { CodeEditor } = await import("./CodeEditor");
const { codeTokenizerFor } = await import("./codeTokenizer");

const last = () => received.props.at(-1)!;

beforeEach(() => {
  received.props = [];
});

describe("CodeEditor, as lab sees it", () => {
  it("highlights a language Astryx ships as a value by its name", () => {
    render(
      <CodeEditor label="Config" value="a = 1" onChange={() => {}} language="toml" />,
    );
    expect(last().tokenizer).toBe(codeTokenizerFor("toml"));
    expect(last().language).toBe("toml");
  });

  it("keeps the caller's tokenizer", () => {
    const tokenizer = vi.fn(() => []);
    render(
      <CodeEditor
        label="Config"
        value=""
        onChange={() => {}}
        language="toml"
        tokenizer={tokenizer}
      />,
    );
    expect(last().tokenizer).toBe(tokenizer);
  });

  it("leaves a built-in language to lab", () => {
    render(<CodeEditor label="Data" value="{}" onChange={() => {}} language="json" />);
    expect(last().tokenizer).toBeUndefined();
    render(<CodeEditor label="Text" value="" onChange={() => {}} />);
    expect(last().language).toBe("plaintext");
    expect(last().tokenizer).toBeUndefined();
  });

  it("turns line numbers off while wrapped", () => {
    render(<CodeEditor label="Code" value="" onChange={() => {}} hasLineNumbers />);
    expect(last().hasLineNumbers).toBe(true);
    render(
      <CodeEditor label="Code" value="" onChange={() => {}} hasLineNumbers isWrapped />,
    );
    expect(last().hasLineNumbers).toBe(false);
    expect(last()).not.toHaveProperty("isWrapped");
  });

  it("passes lab's other props as they are", () => {
    render(
      <CodeEditor
        label="Code"
        value="x"
        onChange={() => {}}
        isReadOnly
        maxHeight={240}
        size="sm"
        placeholder="Empty"
        style={{ height: 200 }}
      />,
    );
    expect(last()).toMatchObject({
      label: "Code",
      value: "x",
      isReadOnly: true,
      maxHeight: 240,
      size: "sm",
      placeholder: "Empty",
      style: { height: 200 },
    });
  });
});
