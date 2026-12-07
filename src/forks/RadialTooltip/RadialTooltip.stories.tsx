import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { RadialChart, RadialSlice } from "../../astryx/lab";
import { ChartTooltipSurface } from "../../components/ChartTooltip";
import { expectNoBalloon, expectOneBalloon } from "../ChartTooltip/balloonChecks";
import { RadialTooltip } from "./RadialTooltip";

/** Hovers the largest slice and returns the fork's card. */
async function hoverLargestSlice(canvasElement: HTMLElement) {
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
  return waitFor(() => {
    const found = document.querySelectorAll<HTMLElement>(".uic-chart-tooltip-card");
    expect(found).toHaveLength(1);
    return found[0]!;
  });
}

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
    const card = await hoverLargestSlice(canvasElement);
    expect(card).toHaveTextContent("Running");
    await expectOneBalloon(card);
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

function RendersNothing() {
  return null;
}

/** `render` returns an element that renders nothing: no balloon shows. */
export const EmptyRender: Story = {
  args: { render: () => <RendersNothing /> },
  play: async ({ canvasElement }) => {
    await expectNoBalloon(await hoverLargestSlice(canvasElement));
  },
};

/** `render` returns a ChartTooltipSurface with nothing in it: no balloon shows. */
export const EmptySurfaceRender: Story = {
  args: { render: () => <ChartTooltipSurface /> },
  play: async ({ canvasElement }) => {
    await expectNoBalloon(await hoverLargestSlice(canvasElement));
  },
};
