import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "@astryxdesign/core/Badge";
import { MoreMenu } from "@astryxdesign/core/MoreMenu";
import { File, Settings } from "lucide-react";

import { TabView } from "./TabView";

const ITEMS = [
  { value: "overview", label: "Overview", content: "What this model does." },
  { value: "files", label: "Files", content: "Twelve files." },
  { value: "settings", label: "Settings", content: "Nothing to configure." },
];

const meta = {
  title: "Components/TabView",
  component: TabView,
  args: { "aria-label": "Model details", items: ITEMS },
  argTypes: {
    variant: { control: "inline-radio", options: ["underlined", "segmented"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    layout: { control: "inline-radio", options: ["hug", "fill"] },
    stripEndContent: { control: false },
  },
} satisfies Meta<typeof TabView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Segmented: Story = { args: { variant: "segmented" } };

export const SegmentedSmall: Story = { args: { variant: "segmented", size: "sm" } };

export const WithIconsAndCounts: Story = {
  args: {
    items: [
      { value: "files", label: "Files", icon: <File />, content: "Twelve files." },
      {
        value: "settings",
        label: "Settings",
        icon: <Settings />,
        endContent: <Badge label="3" />,
        content: "Three changes.",
      },
    ],
  },
};

export const FullHeight: Story = {
  args: { isFullHeight: true },
  render: (args) => (
    <div style={{ height: 240, display: "flex" }}>
      <TabView {...args} />
    </div>
  ),
};

export const StripOnly: Story = {
  render: function StripOnlyStory(args) {
    const [value, setValue] = useState("overview");
    return (
      <>
        <TabView
          {...args}
          hasPanel={false}
          items={ITEMS.map((item) => ({ ...item, panelId: "strip-only-panel" }))}
          value={value}
          onChange={setValue}
        />
        <div id="strip-only-panel" role="tabpanel" aria-label={value}>
          {ITEMS.find((item) => item.value === value)?.content}
        </div>
      </>
    );
  },
};

export const WithAllTabsMenu: Story = {
  render: function WithAllTabsMenuStory(args) {
    const [value, setValue] = useState("overview");
    return (
      <div style={{ width: 240 }}>
        <TabView
          {...args}
          value={value}
          onChange={setValue}
          stripEndContent={
            <MoreMenu
              label="All tabs"
              size="sm"
              items={ITEMS.map((item) => ({
                label: item.label,
                onClick: () => {
                  setValue(item.value);
                },
              }))}
            />
          }
        />
      </div>
    );
  },
};
