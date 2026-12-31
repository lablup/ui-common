import type { Meta, StoryObj } from "@storybook/react-vite";
import { Ban, Copy, Folder, Pencil, Share2, Trash2 } from "lucide-react";
import { expect, fn, waitFor } from "storybook/test";

import { Link } from "../../astryx/Link";
import { Text } from "../../astryx/Text";
import { overlayDocs, withMaxWidth } from "../../stories/helpers";
import { NameActionCell, type NameAction } from "./NameActionCell";

const edit: NameAction = {
  key: "edit",
  label: "Edit",
  icon: <Pencil size="1em" />,
  onClick: fn(),
};
const share: NameAction = {
  key: "share",
  label: "Share",
  icon: <Share2 size="1em" />,
  onClick: fn(),
};
const duplicate: NameAction = {
  key: "duplicate",
  label: "Duplicate",
  icon: <Copy size="1em" />,
  onClick: fn(),
};
const deactivate: NameAction = {
  key: "deactivate",
  label: "Deactivate",
  icon: <Ban size="1em" />,
  tone: "danger",
  confirm: {
    title: "Deactivate this project?",
    description: "It can be activated again later.",
    actionLabel: "Deactivate",
  },
  clickAction: fn(() => new Promise<void>((resolve) => setTimeout(resolve, 1500))),
};
const remove: NameAction = {
  key: "delete",
  label: "Delete",
  icon: <Trash2 size="1em" />,
  tone: "danger",
  onClick: fn(),
};

const meta = {
  title: "Components/NameActionCell",
  component: NameActionCell,
  args: {
    children: <Text maxLines={1}>Quarterly report</Text>,
    actions: [edit, share, duplicate, remove],
  },
  argTypes: {
    children: { control: false },
    icon: { control: false },
    actions: { control: false },
    actionsVisibility: { control: "inline-radio", options: ["always", "hover"] },
  },
  // The actions hold elements, which hang the generated JSX snippet.
  parameters: { docs: { source: { type: "code" } } },
  decorators: [withMaxWidth(360)],
} satisfies Meta<typeof NameActionCell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIconAndLink: Story = {
  args: {
    icon: <Folder size="1em" />,
    children: (
      <Link href="#report" maxLines={1}>
        Quarterly report
      </Link>
    ),
  },
};

/** The actions take their width at rest, and show on hover or keyboard focus. */
export const RevealOnHover: Story = {
  args: { actionsVisibility: "hover" },
};

export const Tones: Story = {
  args: { actions: [edit, { ...share, tone: "info" }, remove] },
};

/** Two buttons fit beside the name; the rest are in the menu. */
export const Folded: Story = {
  args: {
    children: <Text maxLines={1}>Quarterly report for the whole organization</Text>,
  },
  decorators: [withMaxWidth(144)],
};

export const FoldedMenuOpen: Story = {
  args: {
    actions: [
      { ...edit, tone: "info" },
      { ...share, isDisabled: true, disabledMessage: "Only the owner can share" },
      remove,
      { ...duplicate, isMenuOnly: true },
    ],
  },
  parameters: overlayDocs("240px"),
  decorators: [withMaxWidth(72)],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "More actions" }));
  },
};

export const MenuOnlyAction: Story = {
  args: { actions: [edit, share, { ...remove, isMenuOnly: true }] },
};

export const DisabledAction: Story = {
  args: {
    actions: [
      edit,
      { ...share, isDisabled: true, disabledMessage: "Only the owner can share" },
    ],
  },
};

/** For an action that can be undone. One that cannot opens a `DeleteConfirmModal`. */
export const Confirm: Story = {
  args: { actions: [edit, deactivate] },
  parameters: overlayDocs("240px"),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Deactivate" }));
  },
};

/** The same question, asked from the menu. */
export const ConfirmFromMenu: Story = {
  args: { actions: [edit, { ...deactivate, isMenuOnly: true }] },
  parameters: overlayDocs("320px"),
  play: async ({ canvas, userEvent }) => {
    // By keyboard: the menu ignores a click this soon after the one that opened it.
    canvas.getByRole("button", { name: "More actions" }).focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(canvas.getByRole("menuitem", { name: "Deactivate" })).toHaveFocus(),
    );
    await userEvent.keyboard("{Enter}");
  },
};

/** `clickAction` keeps the button pending until its promise settles. */
export const PendingAction: Story = {
  args: {
    actions: [
      {
        ...edit,
        onClick: undefined,
        clickAction: fn(
          () => new Promise<void>((resolve) => setTimeout(resolve, 1500)),
        ),
      },
      remove,
    ],
  },
};
