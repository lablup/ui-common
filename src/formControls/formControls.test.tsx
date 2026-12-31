/**
 * Every src/formControls wrapper honours Form.Item's contract (#69): one
 * label, linked by the item; one message on error, with the control's own
 * error state; disabled by `<Form disabled>`; required announced without
 * Astryx's "Required" marker; and no `value` needed up front.
 */
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import { cloneElement, useState, type ComponentProps, type ReactElement } from "react";
import { beforeEach, describe, expect, expectTypeOf, it, vi } from "vitest";

import { Form, type FormInstance } from "../components/Form";
import { Modal } from "../components/Modal";
import { PasswordInput } from "../components/PasswordInput";
import { Popover } from "../components/Popover";
import { CheckboxInput } from "./CheckboxInput";
import { CheckboxList, CheckboxListItem } from "./CheckboxList";
import { DateInput } from "./DateInput";
import { DateRangeInput } from "./DateRangeInput";
import { DateTimeInput } from "./DateTimeInput";
import { FileInput } from "./FileInput";
import { MultiSelector } from "./MultiSelector";
import { NumberInput } from "./NumberInput";
import { RadioList, RadioListItem } from "./RadioList";
import { SegmentedControl, SegmentedControlItem } from "./SegmentedControl";
import { Selector } from "./Selector";
import {
  Slider,
  type SliderBaseProps,
  type SliderRangeProps,
  type SliderSingleProps,
} from "./Slider";
import { Switch } from "./Switch";
import { TagsInput } from "./TagsInput";
import { TextArea } from "./TextArea";
import { TextInput } from "./TextInput";
import { TimeInput } from "./TimeInput";
import { Tokenizer } from "./Tokenizer";
import { createStaticSource, Typeahead } from "./Typeahead";
import type { FormControlStatus } from "./formControl";

beforeEach(() => {
  // jsdom has no Popover API; the selectors' surfaces call it on mount.
  HTMLElement.prototype.showPopover = vi.fn();
  HTMLElement.prototype.hidePopover = vi.fn();
});

const OPTIONS = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
];
const source = createStaticSource([{ id: "a", label: "Alpha" }]);

/** `control` is the element `Form.Item`'s label is meant to name. */
const CASES: Array<[string, ReactElement, string]> = [
  ["TextInput", <TextInput />, "input"],
  ["TextArea", <TextArea />, "textarea"],
  ["NumberInput", <NumberInput />, "input"],
  ["Selector", <Selector options={OPTIONS} />, "#field"],
  ["MultiSelector", <MultiSelector options={OPTIONS} />, "#field"],
  ["Typeahead", <Typeahead searchSource={source} />, "input"],
  ["Tokenizer", <Tokenizer searchSource={source} />, "input"],
  ["TagsInput", <TagsInput />, "input"],
  ["PasswordInput", <PasswordInput />, "input"],
  ["DateInput", <DateInput />, "#field"],
  ["TimeInput", <TimeInput />, "#field"],
  ["DateTimeInput", <DateTimeInput />, "#field"],
  ["DateRangeInput", <DateRangeInput />, "#field"],
  ["Switch", <Switch />, "#field"],
  ["CheckboxInput", <CheckboxInput />, "#field"],
  [
    "CheckboxList",
    <CheckboxList>
      <CheckboxListItem value="a" label="Alpha" />
    </CheckboxList>,
    "[role=group]",
  ],
  [
    "RadioList",
    <RadioList>
      <RadioListItem value="a" label="Alpha" />
    </RadioList>,
    "[role=radiogroup]",
  ],
  [
    "SegmentedControl",
    <SegmentedControl>
      <SegmentedControlItem value="a" label="Alpha" />
    </SegmentedControl>,
    "[role=radiogroup]",
  ],
  ["Slider", <Slider />, "[role=slider]"],
  ["FileInput", <FileInput />, "button"],
];

function renderItem(
  control: ReactElement,
  {
    disabled,
    required,
    form,
    validateTrigger,
  }: {
    disabled?: boolean;
    required?: boolean;
    form?: { current?: FormInstance };
    validateTrigger?: string;
  } = {},
) {
  function Harness() {
    const [instance] = Form.useForm();
    if (form) form.current = instance;
    return (
      <Form form={instance} disabled={disabled}>
        <Form.Item
          label="Field label"
          name="field"
          validateTrigger={validateTrigger}
          rules={required ? [{ required: true, message: "Fill this in." }] : []}
        >
          {control}
        </Form.Item>
      </Form>
    );
  }
  return render(<Harness />);
}

describe.each(CASES)("%s in Form.Item", (name, control, selector) => {
  const find = (container: HTMLElement) =>
    container.querySelector<HTMLElement>(selector)!;

  it("renders with no value, named once by the item's label", () => {
    const { container } = renderItem(control);
    const el = find(container);
    expect(el).toBeInTheDocument();
    // DateRangeInput's trigger adds its state after the label, as Astryx's does.
    expect(el).toHaveAccessibleName(/^Field label(: .*)?$/);
  });

  it("shows one message on error and marks the control invalid", async () => {
    const form: { current?: FormInstance } = {};
    const { container } = renderItem(control, { required: true, form });
    await act(async () => {
      await form.current!.validateFields().catch(() => {});
    });
    expect(screen.getAllByText("Fill this in.")).toHaveLength(1);
    const invalid = container.querySelector('[aria-invalid="true"]');
    expect(invalid).not.toBeNull();
  });

  // Astryx 0.7.8 and later: a form's required default sets nothing on a
  // CheckboxInput: an unchecked box is an answer. Only its own `isRequired`
  // does, which also switches on the browser's native validation.
  it.skipIf(name === "CheckboxInput")(
    "announces required without Astryx's Required marker",
    () => {
      const { container } = renderItem(control, { required: true });
      // A button (FileInput's and DateRangeInput's triggers) cannot carry
      // aria-required, so Astryx describes it with a visually hidden "Required"
      // instead; that one stays.
      const announced =
        container.querySelector('[aria-required="true"], [required]') !== null ||
        /Required/.test(
          (find(container).getAttribute("aria-describedby") ?? "")
            .split(" ")
            .map((id) => document.getElementById(id)?.textContent ?? "")
            .join(" "),
        );
      expect(announced).toBe(true);
      // Astryx's marker is "∙ Required" in the label.
      expect(screen.queryByText("∙", { exact: false })).toBeNull();
    },
  );

  it("is disabled by <Form disabled>", () => {
    const { container } = renderItem(control, { disabled: true });
    expect(
      container.querySelector('[disabled], [aria-disabled="true"], [data-disabled]'),
    ).not.toBeNull();
  });

  it('validates when focus leaves it, with validateTrigger="onBlur"', async () => {
    const { container } = renderItem(control, {
      required: true,
      validateTrigger: "onBlur",
    });
    // The control the item names, or the first focusable part of it.
    const FOCUSABLE =
      'input:not([type=hidden]):not([aria-hidden=true]), textarea, button, [tabindex="0"]';
    const el = find(container);
    const focusable = el.matches(FOCUSABLE)
      ? el
      : el.querySelector<HTMLElement>(FOCUSABLE)!;
    act(() => focusable.focus());
    act(() => focusable.blur());
    expect(await screen.findByText("Fill this in.")).toBeInTheDocument();
  });

  it("takes focus from form.focusField, as the first error does", () => {
    const form: { current?: FormInstance } = {};
    const { container } = renderItem(control, { form });
    act(() => form.current!.focusField("field"));
    expect(container.contains(document.activeElement)).toBe(true);
    expect(document.activeElement).not.toBe(container);
  });
});

describe("form-control wrappers", () => {
  it("let focusField land on SegmentedControl's selected segment", () => {
    const form: { current?: FormInstance } = {};
    renderItem(
      <SegmentedControl>
        <SegmentedControlItem value="a" label="Alpha" />
        <SegmentedControlItem value="b" label="Beta" />
      </SegmentedControl>,
      { form },
    );
    act(() => form.current!.setFieldsValue({ field: "b" }));
    act(() => form.current!.focusField("field"));
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Beta" }));
  });

  it("let SegmentedControl's status mark it invalid on its own", () => {
    render(
      <SegmentedControl aria-label="View" status="error">
        <SegmentedControlItem value="a" label="Alpha" />
      </SegmentedControl>,
    );
    expect(screen.getByRole("radiogroup", { name: "View" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("keep focus while an error appears: the tree does not change shape", async () => {
    const form: { current?: FormInstance } = {};
    const { container } = renderItem(<TextInput />, { required: true, form });
    const input = container.querySelector("input")!;
    input.focus();
    await act(async () => {
      await form.current!.validateFields().catch(() => {});
    });
    expect(container.querySelector("input")).toBe(input);
    expect(input).toHaveFocus();
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("fall back to the item's status when status is empty, as antd's do", async () => {
    const form: { current?: FormInstance } = {};
    const { container } = renderItem(<TextInput status="" />, { required: true, form });
    await act(async () => {
      await form.current!.validateFields().catch(() => {});
    });
    expect(container.querySelector("input")).toHaveAttribute("aria-invalid", "true");
  });

  it("let CheckboxList fill a field that has no initial value", async () => {
    const form: { current?: FormInstance } = {};
    renderItem(
      <CheckboxList>
        <CheckboxListItem value="a" label="Alpha" />
      </CheckboxList>,
      { form },
    );
    await userEvent.click(screen.getByRole("checkbox", { name: "Alpha" }));
    expect(form.current!.getFieldValue("field")).toEqual(["a"]);
    expect(screen.getByRole("checkbox", { name: "Alpha" })).toBeChecked();
  });

  it("keep Tokenizer's search alive through a parent re-render while empty", async () => {
    let settle: (items: { id: string; label: string }[]) => void = () => {};
    const search = vi.fn(
      () =>
        new Promise<{ id: string; label: string }[]>((resolve) => {
          settle = resolve;
        }),
    );
    const asyncSource = { search, bootstrap: () => [] };
    let rerender: () => void = () => {};
    function Harness() {
      const [, setTick] = useState(0);
      rerender = () => setTick((n) => n + 1);
      return (
        <Form>
          <Form.Item label="Tags" name="tags">
            <Tokenizer searchSource={asyncSource} debounceMs={0} />
          </Form.Item>
        </Form>
      );
    }
    render(<Harness />);
    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "Al" } });
    await waitFor(() => expect(search).toHaveBeenCalled());
    act(() => rerender());
    await act(async () => {
      settle([{ id: "a", label: "Alpha" }]);
    });
    // The menu is a popover, which jsdom never shows, so the option is hidden
    // from the accessibility tree.
    expect(
      await screen.findByRole("option", { name: /Alpha/, hidden: true }),
    ).toBeInTheDocument();
    expect(input).not.toHaveAttribute("aria-busy", "true");
  });

  it("let TextInput take maxLength, as antd's Input does", () => {
    render(<TextInput aria-label="Code" maxLength={4} />);
    expect(screen.getByRole("textbox", { name: "Code" })).toHaveAttribute(
      "maxlength",
      "4",
    );
  });

  it("take an antd-style status for the border, with no message", () => {
    const { container } = render(<TextInput aria-label="Name" status="warning" />);
    expect(screen.getByRole("textbox", { name: "Name" })).toBeInTheDocument();
    // Scoped: Astryx's shared live regions outlive a test.
    expect(within(container).queryByRole("alert")).toBeNull();
  });

  it("let Switch and CheckboxInput take checked and children, as antd's do", () => {
    function Harness() {
      return (
        <Form initialValues={{ on: true, agree: true }}>
          <Form.Item label="Notifications" name="on" valuePropName="checked">
            <Switch>Email me</Switch>
          </Form.Item>
          <Form.Item name="agree" valuePropName="checked">
            <CheckboxInput>I agree</CheckboxInput>
          </Form.Item>
        </Form>
      );
    }
    render(<Harness />);
    expect(screen.getByRole("switch", { name: /Notifications/ })).toBeChecked();
    expect(screen.getByRole("switch")).toHaveAccessibleName(/Email me/);
    expect(screen.getByRole("checkbox", { name: "I agree" })).toBeChecked();
  });
});

describe.each(CASES)("%s on its own", (_, control, selector) => {
  it("is named by its aria-label, as antd's controls are", () => {
    const { container } = render(
      cloneElement(control as ReactElement<Record<string, unknown>>, {
        id: "field",
        "aria-label": "Standalone",
      }),
    );
    expect(container.querySelector<HTMLElement>(selector)).toHaveAccessibleName(
      /^Standalone(: .*)?$/,
    );
  });
});

describe("form-control parts", () => {
  it("are named after the item's label", () => {
    renderItem(<TextInput hasClear defaultValue="x" />);
    expect(
      screen.getByRole("button", { name: "Clear Field label" }),
    ).toBeInTheDocument();
  });

  it("report null from a clearable RadioList, and show the group empty", async () => {
    const onFinish = vi.fn();
    render(
      <Form initialValues={{ role: "a" }} onFinish={onFinish}>
        <Form.Item name="role" label="Role">
          <RadioList isClearable>
            <RadioListItem value="a" label="Alpha" />
          </RadioList>
        </Form.Item>
        <button type="submit">Save</button>
      </Form>,
    );
    const radio = screen.getByRole("radio", { name: "Alpha" });
    expect(radio).toBeChecked();
    await userEvent.click(radio);
    expect(radio).not.toBeChecked();
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() =>
      expect(onFinish).toHaveBeenCalledExactlyOnceWith({ role: null }),
    );
  });

  it("name NumberInput's steppers after the item's label", () => {
    renderItem(<NumberInput hasNumberSteppers />);
    expect(
      screen.getByRole("button", { name: /Increment Field label/, hidden: true }),
    ).toBeInTheDocument();
  });

  it("name DateTimeInput's time input after the item's label", () => {
    const { container } = renderItem(<DateTimeInput />);
    expect(container.querySelector('[aria-label="Field label time"]')).not.toBeNull();
  });

  it("are named after a standalone aria-label", () => {
    render(<TextInput aria-label="Search" hasClear defaultValue="x" />);
    expect(screen.getByRole("textbox")).toHaveAccessibleName("Search");
    expect(screen.getByRole("button", { name: "Clear Search" })).toBeInTheDocument();
  });
});

describe("form controls without a value (antd's uncontrolled mode)", () => {
  it("keep what the user types, and still report it", async () => {
    const onChange = vi.fn();
    render(<TextInput aria-label="Search" onChange={onChange} />);
    await userEvent.type(screen.getByRole("textbox"), "abc");
    expect(screen.getByRole("textbox")).toHaveValue("abc");
    expect(onChange).toHaveBeenLastCalledWith("abc", expect.anything());
  });

  it("start at defaultValue", () => {
    render(<TextInput aria-label="Search" defaultValue="hello" />);
    expect(screen.getByRole("textbox")).toHaveValue("hello");
  });

  it("let Switch and CheckboxInput toggle, from defaultChecked", async () => {
    render(
      <>
        <Switch aria-label="Dark mode" />
        <CheckboxInput defaultChecked>Agree</CheckboxInput>
      </>,
    );
    await userEvent.click(screen.getByRole("switch", { name: "Dark mode" }));
    expect(screen.getByRole("switch")).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Agree" })).toBeChecked();
    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("follow the item again when it resets the field", async () => {
    const form: { current?: FormInstance } = {};
    renderItem(<TextInput />, { form });
    const input = screen.getByRole("textbox");
    await userEvent.type(input, "abc");
    expect(form.current!.getFieldValue("field")).toBe("abc");
    act(() => form.current!.resetFields());
    // The item may remount its control on reset; read the one on screen.
    expect(screen.getByRole("textbox")).toHaveValue("");
    await userEvent.type(screen.getByRole("textbox"), "de");
    act(() => form.current!.setFieldsValue({ field: undefined }));
    expect(screen.getByRole("textbox")).toHaveValue("");
  });
});

describe("surfaces that are not part of the item", () => {
  it("keep a nested form's controls out of the outer item's status and name", async () => {
    const form: { current?: FormInstance } = {};
    function Harness() {
      const [instance] = Form.useForm();
      form.current = instance;
      return (
        <Form form={instance}>
          <Form.Item label="Owner" name="owner" rules={[{ required: true }]}>
            <div>
              <Form component={false}>
                <RadioList aria-label="Role">
                  <RadioListItem value="a" label="Admin" />
                </RadioList>
              </Form>
            </div>
          </Form.Item>
        </Form>
      );
    }
    render(<Harness />);
    await act(async () => {
      await form.current!.validateFields().catch(() => {});
    });
    const group = screen.getByRole("radiogroup");
    expect(group).toHaveAccessibleName("Role");
    expect(group).not.toHaveAttribute("aria-invalid", "true");
  });

  it("keep a Modal's controls out of the item it opens from", async () => {
    const form: { current?: FormInstance } = {};
    function Harness() {
      const [instance] = Form.useForm();
      form.current = instance;
      return (
        <Form form={instance}>
          <Form.Item label="Owner" name="owner" rules={[{ required: true }]}>
            <Modal
              isOpen
              onOpenChange={() => {}}
              title="Pick"
              footer={<TextInput aria-label="Note" />}
            >
              <TextInput aria-label="Search users" />
            </Modal>
          </Form.Item>
        </Form>
      );
    }
    render(<Harness />);
    await act(async () => {
      await form.current!.validateFields().catch(() => {});
    });
    const search = screen.getByRole("textbox", { name: "Search users", hidden: true });
    expect(search).not.toHaveAttribute("aria-invalid", "true");
    // The footer and header slots are outside the body but inside the Modal.
    const note = screen.getByRole("textbox", { name: "Note", hidden: true });
    expect(note).not.toHaveAttribute("aria-invalid", "true");
  });

  it("keep a Popover's controls out of the item it opens from", async () => {
    const form: { current?: FormInstance } = {};
    function Harness() {
      const [instance] = Form.useForm();
      form.current = instance;
      return (
        <Form form={instance}>
          <Form.Item label="Owner" name="owner" rules={[{ required: true }]}>
            <Popover
              label="Filter"
              isOpen
              onOpenChange={() => {}}
              content={<TextInput aria-label="Search users" />}
            >
              <button type="button">Filter</button>
            </Popover>
          </Form.Item>
        </Form>
      );
    }
    render(<Harness />);
    await act(async () => {
      await form.current!.validateFields().catch(() => {});
    });
    const search = screen.getByRole("textbox", { name: "Search users", hidden: true });
    expect(search).not.toHaveAttribute("aria-invalid", "true");
  });
});

describe("form-control types", () => {
  // Checked by `tsc`: an inline `onChange` is typed from the props, as on
  // Astryx's controls, instead of an implicit any.
  it("type an inline onChange from the branch the props pick", () => {
    render(
      <>
        <Selector
          aria-label="a"
          options={OPTIONS}
          onChange={(v) => expectTypeOf(v).toEqualTypeOf<string>()}
        />
        <Selector
          aria-label="b"
          options={OPTIONS}
          hasClear
          onChange={(v) => expectTypeOf(v).toEqualTypeOf<string | null>()}
        />
        <NumberInput
          aria-label="c"
          onChange={(v) => expectTypeOf(v).toEqualTypeOf<number | null>()}
        />
        <Slider
          aria-label="d"
          onChange={(v) => expectTypeOf(v).toEqualTypeOf<number>()}
        />
        <Slider
          aria-label="e"
          defaultValue={[1, 2]}
          onChange={(v) => expectTypeOf(v).toEqualTypeOf<[number, number]>()}
        />
      </>,
    );
    expect(screen.getAllByRole("slider")).toHaveLength(3);
  });
});

/** The `--x-width` each Astryx field under `root` was given, in order. */
function fieldWidths(root: ParentNode) {
  return [...root.querySelectorAll<HTMLElement>("[style]")]
    .map((el) => el.style.getPropertyValue("--x-width"))
    .filter(Boolean);
}

/**
 * Each wrapper's width inside a `Form.Item` when none is passed: what its antd
 * counterpart renders there (`IN_ITEM_WIDTH` in ./formControl.tsx). `null`
 * means no width is set.
 */
const NOT_FIT_CONTENT: Record<string, string | null> = {
  TextInput: "100%",
  TextArea: "100%",
  NumberInput: "90px",
  Selector: "100%",
  MultiSelector: "100%",
  Typeahead: "100%",
  Tokenizer: "100%",
  TagsInput: "100%",
  PasswordInput: "100%",
  Slider: null,
  SegmentedControl: null,
};

type Sizable = ReactElement<{ width?: number; "aria-label"?: string }>;

const ITEM_WIDTHS: Array<[string, Sizable, string | null]> = [
  ...CASES.map(([name, control]): [string, Sizable, string | null] => [
    name,
    control as Sizable,
    name in NOT_FIT_CONTENT ? (NOT_FIT_CONTENT[name] ?? null) : "fit-content",
  ]),
  ["FileInput (dropzone)", <FileInput mode="dropzone" />, "100%"],
];

describe("size a control inside a Form.Item as antd does, and only there", () => {
  it.each(ITEM_WIDTHS)("%s inside a Form.Item", (_, control, expected) => {
    const { container } = render(
      <Form>
        <Form.Item name="x" label="X">
          {control}
        </Form.Item>
      </Form>,
    );
    expect(fieldWidths(container)).toEqual(expected ? [expected] : []);
  });

  it.each(ITEM_WIDTHS)("%s keeps Astryx's width outside one", (_, control) => {
    const { container } = render(
      <Form>{cloneElement(control, { "aria-label": "Standalone" })}</Form>,
    );
    expect(fieldWidths(container)).toEqual([]);
  });

  it.each(ITEM_WIDTHS.filter(([name]) => name !== "SegmentedControl"))(
    "%s takes an explicit width, inside a Form.Item and outside",
    (_, control) => {
      const sized = cloneElement(control, { width: 123 });
      const { container } = render(
        <Form>
          <Form.Item name="x" label="X">
            {sized}
          </Form.Item>
          {cloneElement(sized, { "aria-label": "Standalone" })}
        </Form>,
      );
      expect(fieldWidths(container)).toEqual(["123px", "123px"]);
    },
  );

  it("let an explicit width win, inside a Form.Item and outside", () => {
    const { container } = render(
      <Form>
        <Form.Item name="x" label="X">
          <Selector width={120} options={OPTIONS} />
        </Form.Item>
        <Form.Item name="y" label="Y">
          <TextInput width="50%" />
        </Form.Item>
        <Selector aria-label="s" width={160} options={OPTIONS} />
        <TextInput aria-label="t" width={200} />
      </Form>,
    );
    expect(fieldWidths(container)).toEqual(["120px", "50%", "160px", "200px"]);
  });

  it("fill a noStyle item inside a styled one, not a noStyle item alone", () => {
    const { container } = render(
      <Form>
        <Form.Item label="Range">
          <Form.Item name="from" noStyle>
            <Selector aria-label="From" options={OPTIONS} />
          </Form.Item>
        </Form.Item>
        <Form.Item name="query" noStyle>
          <TextInput aria-label="Query" />
        </Form.Item>
      </Form>,
    );
    expect(fieldWidths(container)).toEqual(["100%"]);
  });

  it("keep a Modal's controls from filling the item it opens from", () => {
    const modal = (
      <Modal isOpen onOpenChange={() => {}} title="Pick">
        <TextInput aria-label="Search users" />
      </Modal>
    );
    // The widths the Modal gives its own parts, with no item around it.
    const alone = render(<Form>{modal}</Form>);
    const expected = fieldWidths(screen.getByRole("dialog", { hidden: true }));
    alone.unmount();
    render(
      <Form>
        <Form.Item label="Owner" name="owner">
          {modal}
        </Form.Item>
      </Form>,
    );
    const dialog = screen.getByRole("dialog", { hidden: true });
    expect(fieldWidths(dialog)).toEqual(expected);
  });
});

describe("what a host app's adapter used to add", () => {
  it("show MultiSelector's selection, not a count", () => {
    render(<MultiSelector aria-label="Tags" options={OPTIONS} value={["a", "b"]} />);
    expect(screen.getByRole("combobox")).toHaveTextContent("Alpha, Beta");
  });

  it("let NumberInput report null when emptied, as antd's InputNumber does", async () => {
    const onChange = vi.fn();
    render(<NumberInput aria-label="Count" value={5} onChange={onChange} />);
    const input = screen.getByRole("spinbutton", { name: "Count" });
    await userEvent.clear(input);
    await userEvent.tab();
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it("let NumberInput read a numeric string", () => {
    render(<NumberInput aria-label="Port" value="8080" />);
    expect(screen.getByRole("spinbutton", { name: "Port" })).toHaveValue("8080");
  });

  it("let NumberInput take NaN without re-rendering forever", () => {
    render(<NumberInput aria-label="Ratio" value={NaN} />);
    expect(screen.getByRole("spinbutton", { name: "Ratio" })).toHaveValue("");
  });

  it("round a decimal typed into an integer NumberInput", async () => {
    const onChange = vi.fn();
    render(
      <NumberInput aria-label="Replicas" isIntegerOnly max={10} onChange={onChange} />,
    );
    await userEvent.type(screen.getByRole("spinbutton", { name: "Replicas" }), "2.6");
    await userEvent.tab();
    expect(onChange).toHaveBeenLastCalledWith(3);
  });

  it("run changeAction once for the rounded number", async () => {
    const changeAction = vi.fn();
    render(
      <NumberInput
        aria-label="Replicas"
        isIntegerOnly
        defaultValue={1}
        changeAction={changeAction}
      />,
    );
    await userEvent.tripleClick(screen.getByRole("spinbutton", { name: "Replicas" }));
    await userEvent.keyboard("2.6");
    changeAction.mockClear();
    await userEvent.tab();
    expect(changeAction.mock.calls).toEqual([[3]]);
  });

  it.each([
    ["changes the value", { defaultValue: 1 }],
    ["leaves the value as it is", { defaultValue: 3 }],
    ["fills an empty field", {}],
  ])("show the rounded number, with no error, when it %s", async (_, props) => {
    render(<NumberInput aria-label="Replicas" isIntegerOnly {...props} />);
    const input = screen.getByRole("spinbutton", { name: "Replicas" });
    for (const leave of ["{Tab}", "{Enter}"]) {
      await userEvent.tripleClick(input);
      await userEvent.keyboard(`2.6${leave}`);
      expect(input).toHaveValue("3");
      expect(input).not.toHaveAttribute("aria-invalid", "true");
    }
  });

  it("show the rounded number while its changeAction runs", async () => {
    let finish = () => {};
    // Only the rounded number's action stays open; the typing's end at once.
    const changeAction = vi.fn((next: number | null) =>
      next === 3 ? new Promise<void>((done) => (finish = done)) : undefined,
    );
    render(
      <NumberInput
        aria-label="Replicas"
        isIntegerOnly
        value={1}
        changeAction={changeAction}
      />,
    );
    const input = screen.getByRole("spinbutton", { name: "Replicas" });
    await userEvent.tripleClick(input);
    await userEvent.keyboard("2.6{Tab}");
    expect(input).toHaveValue("3");
    expect(input).toHaveAttribute("aria-busy", "true");
    await userEvent.tripleClick(input);
    await userEvent.keyboard("3.2{Tab}");
    expect(changeAction.mock.calls.filter(([next]) => next === 3)).toHaveLength(1);
    // The caller kept `value`, so the field goes back to it.
    await act(async () => finish());
    expect(input).toHaveValue("1");
  });

  it("round only a decimal the user typed, in range and in the locale", async () => {
    const onChange = vi.fn();
    const field = () => screen.getByRole("spinbutton", { name: "Replicas" });
    const type = async (text: string) => {
      await userEvent.tripleClick(field());
      await userEvent.keyboard(text);
      onChange.mockClear();
      await userEvent.tab();
    };
    const base = { "aria-label": "Replicas", isIntegerOnly: true, onChange };

    // A stored fraction in a field nobody typed in.
    const { rerender } = render(<NumberInput {...base} value={2.5} isReadOnly />);
    await userEvent.click(field());
    await userEvent.tab();
    expect(onChange).not.toHaveBeenCalled();

    // No integer fits.
    rerender(<NumberInput {...base} key="range" min={1} max={0} />);
    await type("2.6");
    expect(onChange).not.toHaveBeenCalled();

    rerender(
      <InternationalizationProvider locale="de-DE">
        <NumberInput {...base} />
      </InternationalizationProvider>,
    );
    await type("2,6");
    expect(onChange.mock.calls).toEqual([[3]]);
    await type("1.234");
    expect(onChange.mock.calls).toEqual([[1234]]);
  });

  it("focus the first RadioList option that is not disabled", () => {
    const form: { current?: FormInstance } = {};
    function Harness() {
      const [instance] = Form.useForm();
      form.current = instance;
      return (
        <Form form={instance}>
          <Form.Item label="Plan" name="plan">
            <RadioList>
              <RadioListItem label="Free" value="free" isDisabled />
              <RadioListItem label="Team" value="team" />
            </RadioList>
          </Form.Item>
        </Form>
      );
    }
    render(<Harness />);
    act(() => form.current?.focusField("plan"));
    expect(screen.getByRole("radio", { name: "Team" })).toHaveFocus();
  });
});

describe("TagsInput", () => {
  function renderTags(props: Partial<ComponentProps<typeof TagsInput>> = {}) {
    const form: { current?: FormInstance } = {};
    function Harness() {
      const [instance] = Form.useForm();
      form.current = instance;
      return (
        <Form form={instance}>
          <Form.Item label="Hosts" name="hosts">
            <TagsInput {...props} />
          </Form.Item>
          <button type="button">Elsewhere</button>
        </Form>
      );
    }
    render(<Harness />);
    return form;
  }

  it("holds the tags as strings, one per separator typed", async () => {
    const form = renderTags({ tokenSeparators: [",", " "] });
    const input = screen.getByRole("combobox", { name: "Hosts" });
    // fireEvent, not userEvent: user-event keeps its own copy of the text and
    // misses the input being emptied.
    for (const [text, separator] of [
      ["a", ","],
      ["b", " "],
      ["c", ","],
    ]) {
      fireEvent.change(input, { target: { value: text } });
      fireEvent.keyDown(input, { key: separator });
      expect(input).toHaveValue("");
    }
    expect(form.current!.getFieldValue("hosts")).toEqual(["a", "b", "c"]);
  });

  it("splits a pasted entry when it is committed, dropping duplicates", async () => {
    const form = renderTags({ tokenSeparators: [","], defaultValue: ["a"] });
    const input = screen.getByRole("combobox", { name: "Hosts" });
    await userEvent.click(input);
    await userEvent.paste("a,b,c");
    await userEvent.keyboard("{Enter}");
    expect(form.current!.getFieldValue("hosts")).toEqual(["a", "b", "c"]);
  });

  it("keeps text left in the input when focus leaves", async () => {
    const form = renderTags();
    await userEvent.type(screen.getByRole("combobox", { name: "Hosts" }), "left");
    await userEvent.click(screen.getByRole("button", { name: "Elsewhere" }));
    expect(form.current!.getFieldValue("hosts")).toEqual(["left"]);
  });

  it("keeps the other tags as they are when one is removed", async () => {
    const form = renderTags({
      tokenSeparators: [","],
      defaultValue: ["a,b", "x", "y"],
    });
    await userEvent.click(screen.getByRole("button", { name: /Remove x/ }));
    expect(form.current!.getFieldValue("hosts")).toEqual(["a,b", "y"]);
  });

  it("labels the create row with ui-common's message", async () => {
    renderTags();
    await userEvent.type(screen.getByRole("combobox", { name: "Hosts" }), "new");
    expect(
      await screen.findByRole("option", { name: 'Create "new"', hidden: true }),
    ).toBeInTheDocument();
  });
});

describe("field chrome a caller still passes (#91)", () => {
  // A spread or plain JavaScript gets these past the types.
  const chrome = (props: Record<string, unknown>) => props as object;
  const dropped = (warn: { mock: { calls: unknown[][] } }) =>
    warn.mock.calls
      .map(([message]) => String(message))
      .filter((message) => message.includes("does not take"));

  it("warns once per control in development, naming what it drops", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    render(
      <TextArea aria-label="A" {...chrome({ label: "Notes", isRequired: true })} />,
    );
    render(<TextArea aria-label="B" {...chrome({ description: "Twice" })} />);
    render(
      <TimeInput
        aria-label="C"
        {...chrome({ status: { type: "error", message: "Bad" } })}
      />,
    );
    const messages = dropped(warn);
    warn.mockRestore();
    expect(messages).toHaveLength(2);
    expect(messages[0]).toMatch(
      /^TextArea: ui-common's TextArea does not take label, isRequired\. The enclosing Form.Item/,
    );
    expect(messages[1]).toMatch(
      /^TimeInput: ui-common's TimeInput does not take status \(an object\)\./,
    );
  });

  it("warns about nothing for the wrapper's own props", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    render(
      <Typeahead aria-label="Own" searchSource={source} status="error" disabled />,
    );
    const messages = dropped(warn);
    warn.mockRestore();
    expect(messages).toEqual([]);
  });

  it("keeps a caller's isDisabled disabling the control", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const { container } = render(
      <NumberInput aria-label="Locked" {...chrome({ isDisabled: true })} />,
    );
    warn.mockRestore();
    expect(
      container.querySelector('[disabled], [aria-disabled="true"], [data-disabled]'),
    ).not.toBeNull();
  });

  it("paints a status object's type as the border", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    render(<TextInput aria-label="Typed" {...chrome({ status: { type: "error" } })} />);
    warn.mockRestore();
    expect(screen.getByRole("textbox", { name: "Typed" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });
});

describe("Slider props types (#91)", () => {
  // Checked by `tsc`: the exported props are the wrapper's, not Astryx's.
  it("carry no field chrome and the border-only status", () => {
    expectTypeOf<SliderSingleProps>().not.toHaveProperty("label");
    expectTypeOf<SliderRangeProps>().not.toHaveProperty("isDisabled");
    expectTypeOf<SliderBaseProps>().not.toHaveProperty("description");
    expectTypeOf<SliderSingleProps["status"]>().toEqualTypeOf<
      FormControlStatus | undefined
    >();
    expectTypeOf<SliderRangeProps["value"]>().toEqualTypeOf<
      [number, number] | undefined
    >();
  });
});

describe("validateTrigger on a disabled text field", () => {
  // Astryx 0.7.5 keeps a disabled text field in the Tab order, so it still
  // blurs; nothing the user can edit, so nothing to validate.
  it.each([
    ["the item's own disabled", { disabled: true }, {}],
    ["<Form disabled>", {}, { disabled: true }],
  ])("does not validate on blur with %s", async (_, itemProps, formProps) => {
    render(
      <Form {...formProps}>
        <Form.Item
          label="Name"
          name="name"
          validateTrigger="onBlur"
          rules={[{ required: true, message: "Fill this in." }]}
        >
          <TextInput {...itemProps} />
        </Form.Item>
      </Form>,
    );
    await userEvent.tab();
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
    await userEvent.tab();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.queryByText("Fill this in.")).toBeNull();
  });

  it("still validates on blur when enabled", async () => {
    render(
      <Form>
        <Form.Item
          label="Name"
          name="name"
          validateTrigger="onBlur"
          rules={[{ required: true, message: "Fill this in." }]}
        >
          <TextInput />
        </Form.Item>
      </Form>,
    );
    await userEvent.tab();
    await userEvent.tab();
    expect(await screen.findByText("Fill this in.")).toBeInTheDocument();
  });
});
