import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { Chart, ChartAxis, ChartLine } from "../../astryx/lab";
import { Text } from "../../astryx/Text";
import { ChartTooltipSurface } from "../../components/ChartTooltip";
import { ChartTooltip } from "./ChartTooltip";

const data = [
  { hour: "09:00", gpu: 42 },
  { hour: "10:00", gpu: 58 },
  { hour: "11:00", gpu: 71 },
  { hour: "12:00", gpu: 64 },
  { hour: "13:00", gpu: 80 },
];

/**
 * ui-common's lab ChartTooltip: the floating card is the dark
 * ChartTooltipSurface, whatever `render` returns. Each story hovers the
 * middle point, so the balloon is open in the picture.
 */
const meta = {
  title: "Forks/ChartTooltip",
  component: ChartTooltip,
  decorators: [
    (Story) => (
      <div style={{ width: 480, paddingBottom: 96 }}>
        <Chart data={data} xKey="hour" yKeys={["gpu"]} height={220}>
          <ChartAxis position="bottom" />
          <ChartAxis position="left" />
          <ChartLine dataKey="gpu" color="#FF7A00" />
          <Story />
        </Chart>
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const capture = await waitFor(() => {
      const rect = canvasElement.querySelector<SVGRectElement>(
        'svg > g rect[fill="transparent"]',
      );
      expect(rect?.getBoundingClientRect().width).toBeGreaterThan(0);
      return rect!;
    });
    const box = capture.getBoundingClientRect();
    capture.dispatchEvent(
      new PointerEvent("pointermove", {
        bubbles: true,
        pointerType: "mouse",
        clientX: box.left + box.width / 2,
        clientY: box.top + box.height / 2,
      }),
    );
    const surfaces = await waitFor(() => {
      const found = document.querySelectorAll(".uic-chart-tooltip-surface");
      expect(found).toHaveLength(1);
      return found;
    });
    expect(surfaces[0]).toHaveTextContent("11:00");
  },
} satisfies Meta<typeof ChartTooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

/** No `render`: the x value as the title, every other key as a row. */
export const DefaultContent: Story = {};

/** `render` returns a ChartTooltipSurface: still one balloon, no box inside it. */
export const SurfaceRender: Story = {
  args: {
    render: (d) => (
      <ChartTooltipSurface
        title={String(d.hour)}
        items={[
          { name: "GPU utilization", value: `${String(d.gpu)}%`, color: "#FF7A00" },
        ]}
      />
    ),
  },
};

/** `render` returns plain content: it lands on the dark surface and reads on it. */
export const PlainRender: Story = {
  args: {
    render: (d) => (
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Text weight="semibold">{String(d.hour)}</Text>
        <Text color="secondary">GPU {String(d.gpu)}%</Text>
      </div>
    ),
  },
};
