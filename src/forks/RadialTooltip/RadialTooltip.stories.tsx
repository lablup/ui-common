import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { RadialChart, RadialSlice } from "../../astryx/lab";
import { ChartTooltipSurface } from "../../components/ChartTooltip";
import { RadialTooltip } from "./RadialTooltip";

const data = [
  { status: "Running", count: 128 },
  { status: "Pending", count: 37 },
  { status: "Error", count: 6 },
];

/**
 * ui-common's lab RadialTooltip: the floating card is the dark
 * ChartTooltipSurface. Each story hovers the largest slice, so the balloon
 * is open in the picture.
 */
const meta = {
  title: "Forks/RadialTooltip",
  component: RadialTooltip,
  decorators: [
    (Story) => (
      <div style={{ width: 360, paddingBottom: 48 }}>
        <RadialChart
          data={data}
          valueKey="count"
          labelKey="status"
          innerRadius={0.6}
          height={260}
        >
          <RadialSlice colors={["#FF7A00", "#6d9cfe", "#e5484d"]} />
          <Story />
        </RadialChart>
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const capture = await waitFor(() => {
      const circle = canvasElement.querySelector<SVGCircleElement>(
        'circle[fill="transparent"]',
      );
      expect(circle?.getBoundingClientRect().width).toBeGreaterThan(0);
      return circle!;
    });
    const box = capture.getBoundingClientRect();
    // On the ring, right of the centre: the first (largest) slice.
    capture.dispatchEvent(
      new PointerEvent("pointermove", {
        bubbles: true,
        pointerType: "mouse",
        clientX: box.left + box.width * 0.88,
        clientY: box.top + box.height / 2,
      }),
    );
    const surfaces = await waitFor(() => {
      const found = document.querySelectorAll(".uic-chart-tooltip-surface");
      expect(found).toHaveLength(1);
      return found;
    });
    expect(surfaces[0]).toHaveTextContent("Running");
  },
} satisfies Meta<typeof RadialTooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

/** No `render`: the label as the title, then Value and Share. */
export const DefaultContent: Story = {};

/** `render` returns a ChartTooltipSurface: still one balloon. */
export const SurfaceRender: Story = {
  args: {
    render: (d) => (
      <ChartTooltipSurface
        title={d.label}
        items={[{ name: "Sessions", value: d.value.toLocaleString() }]}
      />
    ),
  },
};
