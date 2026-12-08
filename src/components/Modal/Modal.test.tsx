/**
 * Modal: the portalled surface (no native `<dialog>`; the page behind it inert,
 * notification stacks excepted), nesting, dismissal by purpose, the content
 * lifecycle, and the structured header/footer mode with its catalog defaults.
 *
 * jsdom treats `inert` as markup only, and there is no layout, so these check
 * the attributes and custom properties the browser acts on.
 */
import { StrictMode, useRef, useState, type ComponentProps } from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  onTestFinished,
  vi,
} from "vitest";
import { DialogHeader as CoreDialogHeader } from "@astryxdesign/core/Dialog";
import { Button } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import { Layout, LayoutContent } from "@astryxdesign/core/Layout";
import { Theme, defineTheme } from "@astryxdesign/core/theme";

import { captureUnhandledRejections } from "../../test/captureUnhandledRejections";
import { DialogHeader, Modal, ModalHeader } from ".";
import { NotificationStack } from "../NotificationStack";
import {
  MODAL_LIVE_ATTRIBUTE,
  MODAL_OPEN_ATTRIBUTE,
  ModalPortalContext,
  configureModalZIndex,
} from "./modalStack";

type ModalTestProps = Partial<ComponentProps<typeof Modal>>;

function renderModal(props: ModalTestProps = {}) {
  const onOpenChange = vi.fn();
  const result = render(
    <Modal isOpen onOpenChange={onOpenChange} {...props}>
      <Layout
        header={<ModalHeader title="Portal title" />}
        content={
          <LayoutContent>
            <button type="button">Inside</button>
          </LayoutContent>
        }
      />
    </Modal>,
  );
  return { ...result, onOpenChange };
}

const rootOf = (name?: string) =>
  (name === undefined
    ? document.querySelector(".uic-modal")
    : screen.getByRole("dialog", { name }).closest(".uic-modal")) as HTMLElement;

const getMask = () => document.querySelector(".uic-modal__mask") as HTMLElement;
const levelOf = (root: HTMLElement) =>
  Number(root.style.getPropertyValue("--modal-level"));
const zOf = (root: HTMLElement) => Number(root.style.getPropertyValue("--modal-z"));

afterEach(() => {
  configureModalZIndex();
});

describe("Modal surface", () => {
  it("portals to document.body without a native <dialog>", () => {
    const { container } = renderModal();
    const dialog = screen.getByRole("dialog", { name: "Portal title" });

    expect(dialog.tagName).toBe("DIV");
    expect(document.querySelector("dialog")).toBeNull();
    expect(container.contains(dialog)).toBe(false);
    expect(rootOf().parentElement).toBe(document.body);
    expect(rootOf()).toHaveAttribute(MODAL_OPEN_ATTRIBUTE);
  });

  it("is aria-modal, and makes the page behind it inert until it closes", () => {
    const page = document.createElement("main");
    document.body.prepend(page);
    const { rerender, container } = renderModal();
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
    expect(page).toHaveAttribute("inert");
    expect(container).toHaveAttribute("inert");
    expect(rootOf()).not.toHaveAttribute("inert");

    rerender(
      <Modal isOpen={false} onOpenChange={vi.fn()}>
        body
      </Modal>,
    );
    expect(page).not.toHaveAttribute("inert");
    expect(container).not.toHaveAttribute("inert");
    page.remove();
  });

  it("keeps a NotificationStack reachable over the modal", () => {
    render(
      <>
        <main>page</main>
        <NotificationStack
          notifications={[{ key: "n", title: "Saved" }]}
          onClose={vi.fn()}
          data-testid="stack"
        />
        <Modal isOpen onOpenChange={vi.fn()} aria-label="over">
          <button type="button">inside</button>
        </Modal>
      </>,
    );
    const stack = screen.getByTestId("stack");
    expect(stack).toHaveAttribute(MODAL_LIVE_ATTRIBUTE);
    for (let el: HTMLElement | null = stack; el; el = el.parentElement)
      expect(el).not.toHaveAttribute("inert");
    expect(screen.getByText("page")).toHaveAttribute("inert");
  });

  it("leaves Astryx's live regions reachable, so announcements inside it are spoken", () => {
    const region = document.createElement("div");
    region.setAttribute("data-astryx-live-region", "polite");
    document.body.appendChild(region);
    try {
      const { container } = render(
        <>
          <main>page</main>
          <Modal isOpen onOpenChange={vi.fn()} aria-label="over">
            body
          </Modal>
        </>,
      );
      expect(container).toHaveAttribute("inert");
      expect(region).not.toHaveAttribute("inert");
    } finally {
      region.remove();
    }
  });

  it("picks up a NotificationStack that appears while the modal is open", () => {
    function App({ notices }: { notices: number }) {
      return (
        <>
          <main>page</main>
          <NotificationStack
            notifications={Array.from({ length: notices }, (_, i) => ({
              key: i,
              title: `Notice ${i}`,
            }))}
            onClose={vi.fn()}
            data-testid="stack"
          />
          <Modal isOpen onOpenChange={vi.fn()} aria-label="over">
            body
          </Modal>
        </>
      );
    }
    const { rerender, container } = render(<App notices={0} />);
    expect(container).toHaveAttribute("inert");
    rerender(<App notices={1} />);
    expect(container).not.toHaveAttribute("inert");
    expect(screen.getByText("page")).toHaveAttribute("inert");
  });

  it("keeps the .astryx-dialog surface themes key off", () => {
    renderModal();
    expect(screen.getByRole("dialog").querySelector(".astryx-dialog")).not.toBeNull();
  });

  it("uses role=alertdialog for a required modal, and lets a passed role win", () => {
    const { unmount } = renderModal({ purpose: "required" });
    expect(
      screen.getByRole("alertdialog", { name: "Portal title" }),
    ).toBeInTheDocument();
    unmount();

    renderModal({ purpose: "form", role: "alertdialog" });
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it("re-emits the nearest theme name so theme CSS reaches the portal", () => {
    const theme = defineTheme({ name: "uic-modal-test", tokens: {} });
    render(
      <Theme theme={theme}>
        <Modal isOpen onOpenChange={vi.fn()} aria-label="themed">
          body
        </Modal>
      </Theme>,
    );
    expect(rootOf("themed")).toHaveAttribute("data-astryx-theme", "uic-modal-test");
  });

  it("places a positioned modal with logical inline offsets", () => {
    renderModal({ position: { top: 8, end: "2rem" } });
    const wrap = screen.getByRole("dialog");
    expect(wrap).toHaveClass("uic-modal__wrap--positioned");
    expect(wrap.style.top).toBe("8px");
    expect(wrap.style.insetInlineEnd).toBe("2rem");
    expect(wrap.style.bottom).toBe("auto");
  });

  it("sizes the wrap, so a percentage resolves against the viewport", () => {
    renderModal({ width: "80%" });
    expect(screen.getByRole("dialog").style.width).toBe("80%");
  });

  it("leaves a fullscreen modal to size itself", () => {
    renderModal({ variant: "fullscreen", width: 600 });
    expect(screen.getByRole("dialog").style.width).toBe("");
  });

  it("renders in flow, without a portal, when isInline", () => {
    const { container } = render(
      <Modal isInline isOpen onOpenChange={vi.fn()} title="Preview">
        body
      </Modal>,
    );
    expect(document.querySelector(".uic-modal")).toBeNull();
    expect(container.textContent).toContain("Preview");
  });
});

describe("Modal dismissal", () => {
  it("closes on a backdrop click for an info modal", () => {
    const { onOpenChange } = renderModal();
    fireEvent.mouseDown(getMask());
    fireEvent.click(getMask());
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it.each(["form", "required"] as const)(
    "ignores the backdrop for a %s modal",
    (purpose) => {
      const { onOpenChange } = renderModal({ purpose });
      fireEvent.mouseDown(getMask());
      fireEvent.click(getMask());
      expect(onOpenChange).not.toHaveBeenCalled();
    },
  );

  it("keeps a drag that started inside the surface from dismissing it", () => {
    const { onOpenChange } = renderModal();
    fireEvent.mouseDown(screen.getByRole("dialog"));
    fireEvent.click(getMask());
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it.each(["info", "form"] as const)(
    "closes on Escape for a %s modal",
    async (purpose) => {
      const user = userEvent.setup();
      const { onOpenChange } = renderModal({ purpose });
      await user.keyboard("{Escape}");
      expect(onOpenChange).toHaveBeenCalledWith(false);
    },
  );

  it("does not close on Escape for a required modal", async () => {
    const user = userEvent.setup();
    const { onOpenChange } = renderModal({ purpose: "required" });
    await user.keyboard("{Escape}");
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("restores focus to the trigger when it closes", () => {
    const trigger = document.createElement("button");
    document.body.appendChild(trigger);
    trigger.focus();

    const view = renderModal();
    expect(document.activeElement).not.toBe(trigger);

    view.unmount();
    expect(document.activeElement).toBe(trigger);
    trigger.remove();
  });
});

describe("Modal first focus", () => {
  const surfaceOf = (dialog: HTMLElement) => dialog.firstElementChild;

  // The requested control is the least destructive choice; a disabled one is
  // not stood in for by another control, which could be the destructive one.
  it.each<[string, ComponentProps<"button">]>([
    ["aria-disabled", { "aria-disabled": true }],
    ["natively disabled", { disabled: true }],
  ])("focuses its surface when the [data-autofocus] control is %s", (_label, props) => {
    render(
      <Modal isOpen onOpenChange={() => {}} aria-label="Pick">
        <button type="button" data-autofocus="" {...props}>
          Disabled
        </button>
        <button type="button">Enabled</button>
      </Modal>,
    );
    expect(document.activeElement).toBe(surfaceOf(screen.getByRole("dialog")));
    expect(screen.getByRole("button", { name: "Enabled" })).not.toHaveFocus();
  });

  // An aria-disabled control keeps its Tab stop; the first focus skips it.
  it("without [data-autofocus], skips an aria-disabled control for the next enabled one", () => {
    render(
      <Modal isOpen onOpenChange={() => {}} aria-label="Pick">
        <button type="button" aria-disabled="true">
          Disabled
        </button>
        <button type="button">Enabled</button>
      </Modal>,
    );
    expect(screen.getByRole("button", { name: "Enabled" })).toHaveFocus();
  });

  it("focuses its surface when no control can take focus", () => {
    render(
      <Modal isOpen onOpenChange={() => {}} aria-label="Note">
        <button type="button" aria-disabled="true">
          Disabled
        </button>
      </Modal>,
    );
    const surface = surfaceOf(screen.getByRole("dialog"));
    expect(document.activeElement).toBe(surface);
    expect(surface).toHaveAttribute("tabindex", "-1");
  });

  it("takes the surface out of focus reach again once focus leaves it", () => {
    render(
      <Modal isOpen onOpenChange={() => {}} aria-label="Note">
        <button type="button" aria-disabled="true">
          Disabled
        </button>
      </Modal>,
    );
    const surface = surfaceOf(screen.getByRole("dialog"));
    expect(document.activeElement).toBe(surface);

    act(() => screen.getByRole("button", { name: "Disabled" }).focus());

    expect(surface).not.toHaveAttribute("tabindex");
  });

  // A combobox's own focus handler may open its popup and move focus there.
  it("leaves focus where a candidate's focus handler moved it inside the modal", () => {
    function Combo() {
      const popup = useRef<HTMLDivElement>(null);
      return (
        <>
          <input
            aria-label="Combo"
            data-autofocus=""
            onFocus={() => popup.current?.focus()}
          />
          <div ref={popup} tabIndex={-1} role="listbox" aria-label="Options" />
          <button type="button">Later</button>
        </>
      );
    }
    render(
      <Modal isOpen onOpenChange={() => {}} aria-label="Search">
        <Combo />
      </Modal>,
    );
    expect(screen.getByRole("listbox", { name: "Options" })).toHaveFocus();
  });

  it("focuses its controls when its host sits under an aria-hidden ancestor", () => {
    const hidden = document.createElement("div");
    hidden.setAttribute("aria-hidden", "true");
    const host = document.createElement("div");
    hidden.appendChild(host);
    document.body.appendChild(hidden);
    try {
      render(
        <ModalPortalContext value={host}>
          <Modal isOpen onOpenChange={() => {}} aria-label="Hosted">
            <button type="button">Inside</button>
          </Modal>
        </ModalPortalContext>,
      );
      expect(host.querySelector("button")).toHaveFocus();
    } finally {
      hidden.remove();
    }
  });
});

/**
 * A tooltip is a layer on Astryx's dismissal stack while it shows, so Escape
 * closes it before the modal. These pin that the modal is never left behind a
 * tooltip that is gone. jsdom has no Popover API; the stub stands in for it.
 */
describe("Modal dismissal with a tooltip inside", () => {
  const openTooltip = () => document.querySelector('[role="tooltip"][popover-open]');

  beforeEach(() => {
    const originalMatches = HTMLElement.prototype.matches;
    HTMLElement.prototype.showPopover = function (this: HTMLElement) {
      this.setAttribute("popover-open", "");
    };
    HTMLElement.prototype.hidePopover = function (this: HTMLElement) {
      this.removeAttribute("popover-open");
    };
    vi.spyOn(HTMLElement.prototype, "matches").mockImplementation(function (
      this: HTMLElement,
      selector: string,
    ) {
      if (selector === ":popover-open") return this.hasAttribute("popover-open");
      return originalMatches.call(this, selector);
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(HTMLElement.prototype, "showPopover");
    Reflect.deleteProperty(HTMLElement.prototype, "hidePopover");
  });

  // A control that swaps itself for an editor on click, as an inline rename's
  // pencil does: the trigger unmounts, and its tooltip with it.
  function InlineEdit() {
    const [isEditing, setIsEditing] = useState(false);
    return isEditing ? (
      <input
        aria-label="name"
        autoFocus
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          setIsEditing(false);
        }}
      />
    ) : (
      <IconButton
        label="Edit"
        tooltip="Edit"
        icon={<span />}
        onClick={() => setIsEditing(true)}
      />
    );
  }

  function renderInlineEdit() {
    const onOpenChange = vi.fn();
    render(
      <Modal isOpen onOpenChange={onOpenChange} title="Folder">
        <InlineEdit />
      </Modal>,
    );
    return onOpenChange;
  }

  it("gives one Escape to an open tooltip and the next to the modal", async () => {
    const user = userEvent.setup();
    const onOpenChange = renderInlineEdit();

    await user.hover(screen.getByRole("button", { name: "Edit" }));
    await waitFor(() => expect(openTooltip()).toHaveTextContent("Edit"));

    await user.keyboard("{Escape}");
    expect(openTooltip()).toBeNull();
    expect(onOpenChange).not.toHaveBeenCalled();

    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  });

  it("owes nothing to the tooltip of a trigger that unmounted while hovered", async () => {
    const user = userEvent.setup();
    const onOpenChange = renderInlineEdit();

    await user.hover(screen.getByRole("button", { name: "Edit" }));
    await waitFor(() => expect(openTooltip()).toHaveTextContent("Edit"));
    await user.click(screen.getByRole("button", { name: "Edit" }));
    expect(openTooltip()).toBeNull();

    // The editor claims this press for itself and puts the trigger back.
    await user.keyboard("{Escape}");
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Edit" })).toBeInTheDocument();
    expect(openTooltip()).toBeNull();

    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  });
});

describe("Modal nesting", () => {
  function Nested() {
    const [isInnerOpen, setIsInnerOpen] = useState(false);
    return (
      <Modal isOpen onOpenChange={vi.fn()} aria-label="outer">
        <button type="button" onClick={() => setIsInnerOpen(true)}>
          open inner
        </button>
        <button type="button">outer-b</button>
        <Modal isOpen={isInnerOpen} onOpenChange={setIsInnerOpen} aria-label="inner">
          <button type="button">inner-a</button>
          <button type="button">inner-b</button>
        </Modal>
      </Modal>
    );
  }

  it("stacks from level 0 upward and inerts the covered root", async () => {
    const user = userEvent.setup();
    render(<Nested />);
    await user.click(screen.getByRole("button", { name: "open inner" }));

    const outer = rootOf("outer");
    const inner = rootOf("inner");
    expect([levelOf(outer), levelOf(inner)]).toEqual([0, 1]);
    expect(zOf(inner)).toBeGreaterThan(zOf(outer));
    expect(outer).toHaveAttribute("inert");
    expect(inner).not.toHaveAttribute("inert");
    expect(screen.getByRole("dialog", { name: "inner" })).toHaveAttribute(
      "aria-modal",
      "true",
    );
    expect(screen.getByRole("dialog", { name: "outer" })).not.toHaveAttribute(
      "aria-modal",
    );
  });

  it("keeps Tab inside the modal opened on top", async () => {
    const user = userEvent.setup();
    render(<Nested />);
    await user.click(screen.getByRole("button", { name: "open inner" }));

    screen.getByRole("button", { name: "inner-a" }).focus();
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "inner-b" }),
    );
  });

  it("closes only the top modal on Escape", async () => {
    const user = userEvent.setup();
    render(<Nested />);
    await user.click(screen.getByRole("button", { name: "open inner" }));
    screen.getByRole("button", { name: "inner-a" }).focus();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "inner" })).toBeNull();
    expect(screen.getByRole("dialog", { name: "outer" })).toBeInTheDocument();
    expect(rootOf("outer")).not.toHaveAttribute("inert");
  });

  it("honours a zIndex inside the band and ignores one outside it", () => {
    const { unmount } = renderModal({ zIndex: 5000 });
    expect(zOf(rootOf())).toBe(5000);
    unmount();

    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    renderModal({ zIndex: 10 });
    expect(zOf(rootOf())).toBe(1100);
  });

  it("paints in the band configureModalZIndex sets", () => {
    configureModalZIndex({ base: 500, step: 5, max: 900 });
    renderModal();
    expect(zOf(rootOf())).toBe(500);
  });
});

describe("Modal content lifecycle", () => {
  function Toggle(props: ModalTestProps) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setIsOpen((open) => !open)}>
          toggle
        </button>
        <Modal isOpen={isOpen} onOpenChange={setIsOpen} aria-label="life" {...props}>
          <input aria-label="field" defaultValue="" />
        </Modal>
      </>
    );
  }

  it("does not render content before the first open", () => {
    render(<Toggle />);
    expect(screen.queryByLabelText("field")).toBeNull();
    expect(document.querySelector(".uic-modal")).toBeNull();
  });

  it("fires afterOpenChange on each edge, never on mount", async () => {
    const user = userEvent.setup();
    const afterOpenChange = vi.fn();
    render(<Toggle afterOpenChange={afterOpenChange} />);
    expect(afterOpenChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "toggle" }));
    expect(afterOpenChange).toHaveBeenLastCalledWith(true);
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "toggle", hidden: true }));
    });
    expect(afterOpenChange).toHaveBeenLastCalledWith(false);
    expect(afterOpenChange).toHaveBeenCalledTimes(2);
  });

  it("keeps content, and its state, mounted while closed", async () => {
    const user = userEvent.setup();
    render(<Toggle />);
    await user.click(screen.getByRole("button", { name: "toggle" }));
    await user.type(screen.getByLabelText("field"), "kept");
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "toggle", hidden: true }));
    });

    expect(rootOf()).toHaveClass("uic-modal--closed");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByDisplayValue("kept")).toBeInTheDocument();
  });

  it("drops content on close with unmountOnClose", async () => {
    const user = userEvent.setup();
    render(<Toggle unmountOnClose />);
    await user.click(screen.getByRole("button", { name: "toggle" }));
    await user.type(screen.getByLabelText("field"), "dropped");
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "toggle", hidden: true }));
    });

    expect(document.querySelector(".uic-modal")).toBeNull();
    await user.click(screen.getByRole("button", { name: "toggle" }));
    expect(screen.getByLabelText("field")).toHaveValue("");
  });
});

describe("Modal focus return with autofocusing content", () => {
  // The content mounts in the same commit as the open, and its field takes
  // focus during that commit, before any effect of Modal's own runs.
  function Opener(props: ModalTestProps) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setIsOpen(true)}>
          opener
        </button>
        <Modal
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          title="Autofocus"
          onAction={() => setIsOpen(false)}
          {...props}
        >
          <input aria-label="field" autoFocus />
        </Modal>
      </>
    );
  }

  type User = ReturnType<typeof userEvent.setup>;
  const opener = () => screen.getByRole("button", { name: "opener", hidden: true });

  const closers: Array<[string, (user: User) => Promise<void>]> = [
    ["Escape", (user) => user.keyboard("{Escape}")],
    ["Cancel", (user) => user.click(screen.getByRole("button", { name: "Cancel" }))],
    ["the action", (user) => user.click(screen.getByRole("button", { name: "OK" }))],
    [
      "the backdrop",
      async () => {
        act(() => {
          fireEvent.mouseDown(getMask());
          fireEvent.click(getMask());
        });
      },
    ],
  ];

  it.each(closers)(
    "returns focus to the opener on the first open, closed by %s",
    async (_, closeWith) => {
      const user = userEvent.setup();
      render(<Opener />);
      await user.click(opener());
      expect(screen.getByRole("dialog")).toContainElement(
        document.activeElement as HTMLElement,
      );

      await closeWith(user);
      // The action closes from an awaited clickAction, a tick later.
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      expect(document.activeElement).toBe(opener());
    },
  );

  it("returns focus to the opener under StrictMode", async () => {
    const user = userEvent.setup();
    render(
      <StrictMode>
        <Opener />
      </StrictMode>,
    );
    await user.click(opener());
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(opener());
  });

  it("returns focus on every open with unmountOnClose", async () => {
    const user = userEvent.setup();
    render(<Opener unmountOnClose />);
    for (let round = 0; round < 2; round += 1) {
      await user.click(opener());
      expect(screen.getByRole("dialog")).toContainElement(
        document.activeElement as HTMLElement,
      );
      await user.keyboard("{Escape}");
      expect(document.querySelector(".uic-modal")).toBeNull();
      expect(document.activeElement).toBe(opener());
    }
  });

  it("returns focus to the opener inside a covered modal", async () => {
    function NestedOpener() {
      const [isInnerOpen, setIsInnerOpen] = useState(false);
      return (
        <Modal isOpen onOpenChange={vi.fn()} aria-label="outer">
          <button type="button" onClick={() => setIsInnerOpen(true)}>
            open inner
          </button>
          <Modal isOpen={isInnerOpen} onOpenChange={setIsInnerOpen} aria-label="inner">
            <input aria-label="inner field" autoFocus />
          </Modal>
        </Modal>
      );
    }
    const user = userEvent.setup();
    render(<NestedOpener />);
    const openInner = screen.getByRole("button", { name: "open inner" });
    await user.click(openInner);
    expect(document.activeElement).toBe(screen.getByLabelText("inner field"));

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "inner" })).toBeNull();
    expect(document.activeElement).toBe(openInner);
  });
});

describe("Modal structured mode", () => {
  it("puts headerClassName and footerClassName on the generated chrome", () => {
    render(
      <Modal
        isOpen
        onOpenChange={vi.fn()}
        title="Rename"
        onAction={vi.fn()}
        headerClassName="my-header"
        footerClassName="my-footer"
      >
        body
      </Modal>,
    );
    const header = document.querySelector(".my-header");
    const footer = document.querySelector(".my-footer");
    expect(header).toHaveTextContent("Rename");
    expect(footer?.querySelectorAll("button")).toHaveLength(2);
  });

  it("renders children alone when no structure is asked for", () => {
    render(
      <Modal isOpen onOpenChange={vi.fn()} aria-label="bare">
        only the body
      </Modal>,
    );
    expect(screen.getByRole("dialog", { name: "bare" })).toHaveTextContent(
      "only the body",
    );
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("names itself from title and closes from the header button", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Modal isOpen onOpenChange={onOpenChange} title="Rename" subtitle="Folder">
        body
      </Modal>,
    );
    expect(screen.getByRole("dialog", { name: "Rename" })).toHaveTextContent("Folder");
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("drops the header close button when asked", () => {
    render(
      <Modal isOpen onOpenChange={vi.fn()} title="Rename" hasCloseButton={false}>
        body
      </Modal>,
    );
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });

  it("generates OK and Cancel with catalog defaults when onAction is set", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const onAction = vi.fn();
    render(
      <Modal isOpen onOpenChange={onOpenChange} title="Rename" onAction={onAction}>
        body
      </Modal>,
    );

    await user.click(screen.getByRole("button", { name: "OK" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onOpenChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("takes translated defaults from the provider and explicit labels over them", () => {
    const messages = {
      "ko-KR": {
        "uic.common.ok": { defaultMessage: "확인" },
        "uic.common.cancel": { defaultMessage: "취소" },
      },
    };
    const { unmount } = render(
      <InternationalizationProvider locale="ko-KR" messages={messages}>
        <Modal isOpen onOpenChange={vi.fn()} title="t" onAction={vi.fn()}>
          body
        </Modal>
      </InternationalizationProvider>,
    );
    expect(screen.getByRole("button", { name: "확인" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "취소" })).toBeInTheDocument();
    unmount();

    render(
      <InternationalizationProvider locale="ko-KR" messages={messages}>
        <Modal
          isOpen
          onOpenChange={vi.fn()}
          title="t"
          onAction={vi.fn()}
          actionLabel="Rename"
          cancelLabel="Keep"
        >
          body
        </Modal>
      </InternationalizationProvider>,
    );
    expect(screen.getByRole("button", { name: "Rename" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Keep" })).toBeInTheDocument();
  });

  it("holds the action pending until its promise settles", async () => {
    const user = userEvent.setup();
    let resolve: () => void = () => undefined;
    const onAction = vi.fn(
      () =>
        new Promise<void>((r) => {
          resolve = r;
        }),
    );
    render(
      <Modal
        isOpen
        onOpenChange={vi.fn()}
        title="t"
        onAction={onAction}
        actionLabel="Save"
      >
        body
      </Modal>,
    );
    const save = screen.getByRole("button", { name: "Save" });

    await user.click(save);
    await user.click(save);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(save).toHaveAttribute("aria-busy", "true");

    await act(async () => {
      resolve();
    });
    expect(save).not.toHaveAttribute("aria-busy", "true");
  });

  it("clears the pending state when the action rejects and leaves the modal open", async () => {
    const user = userEvent.setup();
    let reject: (reason: unknown) => void = () => undefined;
    const rejection = new Error("save failed");
    const onAction = vi.fn(
      () =>
        new Promise<void>((_resolve, rejectPromise) => {
          reject = rejectPromise;
        }),
    );
    const onOpenChange = vi.fn();
    // Like antd's ActionButton, the rejection goes back out as one nobody
    // handled, never into React's render as an error.
    const unhandled = captureUnhandledRejections();
    const onError = vi.fn();
    window.addEventListener("error", onError);
    onTestFinished(() => {
      window.removeEventListener("error", onError);
    });
    render(
      <Modal
        isOpen
        onOpenChange={onOpenChange}
        title="t"
        onAction={onAction}
        actionLabel="Save"
      >
        body
      </Modal>,
    );
    const save = screen.getByRole("button", { name: "Save" });

    await user.click(save);
    expect(save).toHaveAttribute("aria-busy", "true");

    await act(async () => {
      reject(rejection);
    });
    expect(save).not.toHaveAttribute("aria-busy", "true");
    expect(onOpenChange).not.toHaveBeenCalled();
    await waitFor(() => expect(unhandled).toEqual([rejection]));
    expect(onError).not.toHaveBeenCalled();
    expect(save).toBeInTheDocument();
  });

  it("shows the action pending from isActionLoading, and from the promise until it settles", async () => {
    const user = userEvent.setup();
    let resolve: () => void = () => undefined;
    const onAction = vi.fn(
      () =>
        new Promise<void>((r) => {
          resolve = r;
        }),
    );
    const { rerender } = render(
      <Modal
        isOpen
        onOpenChange={vi.fn()}
        title="t"
        onAction={onAction}
        actionLabel="Save"
        isActionLoading
      >
        body
      </Modal>,
    );
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute(
      "aria-busy",
      "true",
    );

    rerender(
      <Modal
        isOpen
        onOpenChange={vi.fn()}
        title="t"
        onAction={onAction}
        actionLabel="Save"
      >
        body
      </Modal>,
    );
    const save = screen.getByRole("button", { name: "Save" });
    expect(save).not.toHaveAttribute("aria-busy");

    await user.click(save);
    expect(save).toHaveAttribute("aria-busy", "true");
    await act(async () => {
      resolve();
    });
    expect(save).not.toHaveAttribute("aria-busy");
  });

  it("stays pending while isActionLoading is true after the promise settles", async () => {
    const user = userEvent.setup();
    let resolve: () => void = () => undefined;
    const onAction = vi.fn(
      () =>
        new Promise<void>((r) => {
          resolve = r;
        }),
    );
    const renderModal = (isActionLoading: boolean) => (
      <Modal
        isOpen
        onOpenChange={vi.fn()}
        title="t"
        onAction={onAction}
        actionLabel="Save"
        isActionLoading={isActionLoading}
      >
        body
      </Modal>
    );
    const { rerender } = render(renderModal(false));
    const save = screen.getByRole("button", { name: "Save" });

    // The click has to happen while the prop is off: a controlled pending
    // button is busy-only, so it would not call the action.
    await user.click(save);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(save).toHaveAttribute("aria-busy", "true");

    rerender(renderModal(true));
    await act(async () => {
      resolve();
    });
    // The controlled prop, not the settled promise, keeps the button pending.
    expect(save).toHaveAttribute("aria-busy", "true");

    rerender(renderModal(false));
    expect(save).not.toHaveAttribute("aria-busy");
  });

  it("uses the destructive variant and passes button props through", () => {
    render(
      <Modal
        isOpen
        onOpenChange={vi.fn()}
        title="t"
        onAction={vi.fn()}
        actionLabel="Delete"
        actionVariant="destructive"
        actionButtonProps={{ type: "submit", form: "the-form" }}
        hasCancelButton={false}
      >
        body
      </Modal>,
    );
    const button = screen.getByRole("button", { name: "Delete" });
    expect(button).toHaveAttribute("data-variant", "destructive");
    expect(button).toHaveAttribute("type", "submit");
    expect(button).toHaveAttribute("form", "the-form");
    expect(screen.queryByRole("button", { name: "Cancel" })).toBeNull();
  });

  it("replaces the footer with a node, or removes it with null", () => {
    const { unmount } = render(
      <Modal
        isOpen
        onOpenChange={vi.fn()}
        title="t"
        footer={<span>custom footer</span>}
      >
        body
      </Modal>,
    );
    expect(screen.getByText("custom footer")).toBeInTheDocument();
    unmount();

    render(
      <Modal isOpen onOpenChange={vi.fn()} title="t" onAction={vi.fn()} footer={null}>
        body
      </Modal>,
    );
    expect(screen.queryByRole("button", { name: "OK" })).toBeNull();
  });

  it("shows a skeleton in place of the body while loading", () => {
    render(
      <Modal isOpen onOpenChange={vi.fn()} title="t" isLoading>
        real body
      </Modal>,
    );
    expect(screen.queryByText("real body")).toBeNull();
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
  });
});

describe("Modal exports", () => {
  it("ModalHeader and DialogHeader are Astryx's DialogHeader", () => {
    expect(ModalHeader).toBe(CoreDialogHeader);
    expect(DialogHeader).toBe(CoreDialogHeader);
  });
});

describe("Modal close while the action is pending", () => {
  const pendingAction = () => {
    const settle: { resolve: () => void; reject: (reason: unknown) => void } = {
      resolve: () => undefined,
      reject: () => undefined,
    };
    const onAction = vi.fn(
      () =>
        new Promise<void>((resolve, reject) => {
          settle.resolve = resolve;
          settle.reject = reject;
        }),
    );
    return { onAction, settle };
  };
  const renderPending = (props: ModalTestProps = {}) => {
    const onOpenChange = vi.fn();
    render(
      <Modal
        isOpen
        onOpenChange={onOpenChange}
        title="t"
        actionLabel="Save"
        onAction={vi.fn()}
        {...props}
      >
        body
      </Modal>,
    );
    return {
      onOpenChange,
      save: screen.getByRole("button", { name: "Save" }),
      cancel: screen.getByRole("button", { name: "Cancel" }),
      closeButton: screen.getByRole("button", { name: "Close" }),
    };
  };
  const tryEveryClosePath = async (
    user: ReturnType<typeof userEvent.setup>,
    buttons: { cancel: HTMLElement; closeButton: HTMLElement },
  ) => {
    await user.keyboard("{Escape}");
    fireEvent.mouseDown(getMask());
    fireEvent.click(getMask());
    fireEvent.click(buttons.cancel);
    fireEvent.click(buttons.closeButton);
  };

  it("ignores every close path while the onAction promise is pending", async () => {
    const user = userEvent.setup();
    const { onAction, settle } = pendingAction();
    const { onOpenChange, save, cancel, closeButton } = renderPending({ onAction });

    await user.click(save);
    expect(save).toHaveAttribute("aria-busy", "true");
    expect(cancel).toHaveAttribute("aria-disabled", "true");
    await tryEveryClosePath(user, { cancel, closeButton });
    expect(onOpenChange).not.toHaveBeenCalled();

    await act(async () => {
      settle.resolve();
    });
    expect(cancel).not.toHaveAttribute("aria-disabled");
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("unblocks when its own action settles, whatever else is pending", async () => {
    const user = userEvent.setup();
    const { onAction, settle } = pendingAction();
    // An unrelated async action elsewhere on the page, still pending.
    let finishElsewhere: () => void = () => undefined;
    render(
      <Button
        label="Elsewhere"
        clickAction={() =>
          new Promise<void>((resolve) => {
            finishElsewhere = resolve;
          })
        }
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Elsewhere" }));
    const { onOpenChange, save, cancel } = renderPending({ onAction });

    await user.click(save);
    expect(cancel).toHaveAttribute("aria-disabled", "true");
    await act(async () => {
      settle.resolve();
    });
    expect(cancel).not.toHaveAttribute("aria-disabled");
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);

    // React keeps async-action entanglement module-wide; end it here.
    await act(async () => {
      finishElsewhere();
    });
  });

  it("stays blocked until the last of overlapping interruptible runs settles", async () => {
    const user = userEvent.setup();
    const resolvers: Array<() => void> = [];
    const onAction = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolvers.push(resolve);
        }),
    );
    const { onOpenChange, save, cancel } = renderPending({
      onAction,
      actionButtonProps: { isInterruptible: true },
    });

    await user.click(save);
    await user.click(save);
    expect(onAction).toHaveBeenCalledTimes(2);
    await act(async () => {
      resolvers[0]?.();
    });
    expect(cancel).toHaveAttribute("aria-disabled", "true");
    await user.keyboard("{Escape}");
    expect(onOpenChange).not.toHaveBeenCalled();

    await act(async () => {
      resolvers[1]?.();
    });
    expect(cancel).not.toHaveAttribute("aria-disabled");
  });

  it("closes again once the action rejects", async () => {
    const user = userEvent.setup();
    const { onAction, settle } = pendingAction();
    const unhandled = captureUnhandledRejections();
    const { onOpenChange, save, cancel } = renderPending({ onAction });
    const rejection = new Error("save failed");

    await user.click(save);
    expect(cancel).toHaveAttribute("aria-disabled", "true");
    await act(async () => {
      settle.reject(rejection);
    });
    await waitFor(() => expect(unhandled).toEqual([rejection]));
    expect(cancel).not.toHaveAttribute("aria-disabled");
    await user.click(cancel);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("ignores every close path while isActionLoading is set", async () => {
    const user = userEvent.setup();
    const { onOpenChange, cancel, closeButton } = renderPending({
      isActionLoading: true,
    });

    expect(cancel).toHaveAttribute("aria-disabled", "true");
    await tryEveryClosePath(user, { cancel, closeButton });
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("still closes while only actionButtonProps.isLoading is set", async () => {
    const user = userEvent.setup();
    const { onOpenChange, save, cancel } = renderPending({
      actionButtonProps: { isLoading: true },
    });

    expect(save).toHaveAttribute("aria-busy", "true");
    expect(cancel).not.toHaveAttribute("aria-disabled");
    await user.keyboard("{Escape}");
    await user.click(cancel);
    expect(onOpenChange).toHaveBeenCalledTimes(2);
  });
});
