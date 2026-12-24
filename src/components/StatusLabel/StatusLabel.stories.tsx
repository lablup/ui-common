import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusLabel } from "./StatusLabel";

const meta = {
  title: "Components/StatusLabel",
  component: StatusLabel,
  args: { variant: "success", label: "Running" },
  argTypes: {
    variant: {
      control: "select",
      options: ["success", "warning", "error", "accent", "neutral"],
    },
  },
} satisfies Meta<typeof StatusLabel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <StatusLabel variant="success" label="Running" />
      <StatusLabel variant="accent" label="Preparing" isPulsing />
      <StatusLabel variant="warning" label="Stopping" isPulsing />
      <StatusLabel variant="error" label="Failed" />
      <StatusLabel variant="neutral" label="Terminated" />
    </div>
  ),
};
