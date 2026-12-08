import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import { Layout, LayoutContent } from "@astryxdesign/core/Layout";

import { uiCommonMessages } from "../../i18n/messages";
import { Modal } from "../Modal/Modal";
import { AlertModal } from "./AlertModal";

const renderAlert = (props: Partial<ComponentProps<typeof AlertModal>> = {}) => {
  const onOpenChange = vi.fn();
  const onAction = vi.fn();
  const result = render(
    <AlertModal
      isOpen
      onOpenChange={onOpenChange}
      onAction={onAction}
      title="Delete session?"
      description="This action cannot be undone."
      actionLabel="Delete"
      {...props}
    />,
  );
  return { ...result, onOpenChange, onAction };
};

const getMask = () => document.querySelector(".uic-modal__mask") as HTMLElement;

const levelOf = (root: Element | null | undefined) =>
  Number((root as HTMLElement).style.getPropertyValue("--modal-level"));

describe("AlertModal", () => {
  it("portals to document.body without a native <dialog>", () => {
    renderAlert();

    const root = document.body.querySelector(".uic-modal");
    expect(root?.parentElement).toBe(document.body);
    expect(document.querySelector("dialog")).toBeNull();
    expect(root?.hasAttribute("data-uic-modal-open")).toBe(true);
  });

  // Astryx AlertDialog's only off-top-layer path renders role="group", so
  // the role is the first thing a rewrite loses.
  it("exposes role=alertdialog with an accessible name and description", () => {
    renderAlert();

    const alert = screen.getByRole("alertdialog");
    expect(alert).toHaveAccessibleName("Delete session?");
    expect(alert).toHaveAccessibleDescription("This action cannot be undone.");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.queryByRole("group")).toBeNull();
  });

  it("focuses the least destructive choice first", () => {
    renderAlert();

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Cancel" }));
  });

  // A disabled Cancel is not stood in for by the action: a stray Enter must
  // not confirm a destructive action.
  it("focuses the dialog surface, not the action, when Cancel is disabled", () => {
    renderAlert({ isCancelDisabled: true });

    const surface = screen.getByRole("alertdialog").firstElementChild;
    expect(document.activeElement).toBe(surface);
    expect(screen.getByRole("button", { name: "Delete" })).not.toHaveFocus();
  });

  it("focuses the dialog surface when both buttons are disabled", () => {
    renderAlert({ isCancelDisabled: true, isActionLoading: true });

    const surface = screen.getByRole("alertdialog").firstElementChild;
    expect(document.activeElement).toBe(surface);
    expect(screen.getByRole("button", { name: "Cancel" })).not.toHaveFocus();
    expect(screen.getByRole("button", { name: "Delete" })).not.toHaveFocus();
  });

  it.each([
    { label: "Escape", cancels: true },
    { label: "a backdrop click", cancels: false },
  ])("$label cancels: $cancels", async ({ label, cancels }) => {
    const user = userEvent.setup();
    const { onOpenChange } = renderAlert();

    if (label === "Escape") await user.keyboard("{Escape}");
    else await user.click(getMask());

    expect(onOpenChange).toHaveBeenCalledTimes(cancels ? 1 : 0);
    if (cancels) expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("cancels from the Cancel button", async () => {
    const user = userEvent.setup();
    const { onOpenChange, onAction } = renderAlert();

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onAction).not.toHaveBeenCalled();
  });

  it("does not cancel while the action is loading", async () => {
    const user = userEvent.setup();
    const { onOpenChange } = renderAlert({ isActionLoading: true });
    const cancel = screen.getByRole("button", { name: "Cancel" });

    expect(cancel).toHaveAttribute("aria-disabled", "true");
    await user.keyboard("{Escape}");
    await user.click(cancel);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("runs the action without closing itself", async () => {
    const user = userEvent.setup();
    const { onOpenChange, onAction } = renderAlert();

    await user.click(screen.getByRole("button", { name: "Delete" }));

    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  // A disabled Astryx Button keeps its Tab stop (aria-disabled, not the
  // native attribute) and ignores a press.
  it("disables either button on request", async () => {
    const { onAction, onOpenChange } = renderAlert({
      isCancelDisabled: true,
      isActionDisabled: true,
    });

    const cancel = screen.getByRole("button", { name: "Cancel" });
    const action = screen.getByRole("button", { name: "Delete" });
    expect(cancel).toHaveAttribute("aria-disabled", "true");
    expect(action).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(cancel);
    await userEvent.click(action);
    expect(onAction).not.toHaveBeenCalled();
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("takes a caller's cancel label over the catalog", () => {
    renderAlert({ cancelLabel: "Keep it" });

    expect(screen.getByRole("button", { name: "Keep it" })).toBeInTheDocument();
  });

  it("translates the cancel label through the catalog", () => {
    render(
      <InternationalizationProvider locale="ko-KR" messages={uiCommonMessages}>
        <AlertModal
          isOpen
          onOpenChange={vi.fn()}
          onAction={vi.fn()}
          title="t"
          description="d"
          actionLabel="a"
        />
      </InternationalizationProvider>,
    );

    expect(screen.getByRole("button", { name: "취소" })).toBeInTheDocument();
  });

  // Both surfaces claim from one stack, or an alert raised from inside a
  // modal neither paints above it nor inerts it.
  it("stacks above an open Modal and inerts it", () => {
    render(
      <>
        <Modal isOpen onOpenChange={vi.fn()} aria-label="base">
          <Layout content={<LayoutContent>base body</LayoutContent>} />
        </Modal>
        <AlertModal
          isOpen
          onOpenChange={vi.fn()}
          onAction={vi.fn()}
          title="Delete session?"
          description="This action cannot be undone."
          actionLabel="Delete"
        />
      </>,
    );

    const baseRoot = screen.getByRole("dialog", { name: "base" }).closest(".uic-modal");
    const alertRoot = screen.getByRole("alertdialog").closest(".uic-modal");

    expect(levelOf(baseRoot)).toBe(0);
    expect(levelOf(alertRoot)).toBe(1);
    expect(baseRoot?.hasAttribute("inert")).toBe(true);
    expect(alertRoot?.hasAttribute("inert")).toBe(false);
  });

  it("forwards a zIndex override to the portal root", () => {
    renderAlert({ zIndex: 5000 });

    expect(
      screen
        .getByRole("alertdialog")
        .closest<HTMLElement>(".uic-modal")
        ?.style.getPropertyValue("--modal-z"),
    ).toBe("5000");
  });
});
