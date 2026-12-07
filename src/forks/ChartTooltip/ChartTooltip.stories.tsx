import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { Chart, ChartAxis, ChartLine } from "../../astryx/lab";
import { createPortal } from "react-dom";

import { Text } from "../../astryx/Text";
import { ChartTooltipSurface } from "../../components/ChartTooltip";
import { expectNoBalloon, expectOneBalloon } from "./balloonChecks";
import { ChartTooltip } from "./ChartTooltip";

/** Hovers the chart's middle point and returns the fork's card. */
async function hoverMiddle(canvasElement: HTMLElement) {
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
  return waitFor(() => {
    const found = document.querySelectorAll<HTMLElement>(".uic-chart-tooltip-card");
    expect(found).toHaveLength(1);
    return found[0]!;
  });
}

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
    const card = await hoverMiddle(canvasElement);
    expect(card).toHaveTextContent("11:00");
    await expectOneBalloon(card);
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

function RendersNothing() {
  return null;
}

/** `render` returns an element that renders nothing: no balloon shows. */
export const EmptyRender: Story = {
  args: { render: () => <RendersNothing /> },
  play: async ({ canvasElement }) => {
    await expectNoBalloon(await hoverMiddle(canvasElement));
  },
};

/** `render` returns a ChartTooltipSurface with nothing in it: no balloon shows. */
export const EmptySurfaceRender: Story = {
  args: { render: () => <ChartTooltipSurface /> },
  play: async ({ canvasElement }) => {
    await expectNoBalloon(await hoverMiddle(canvasElement));
  },
};

/**
 * A ChartTooltipSurface `render` portals elsewhere is not inside the card, so
 * it keeps its own box.
 */
export const PortalFromRender: Story = {
  args: {
    render: (d) => (
      <>
        <Text>Inside the card</Text>
        {createPortal(
          <div
            data-testid="portal-host"
            style={{ position: "fixed", insetBlockStart: 8, insetInlineStart: 8 }}
          >
            <ChartTooltipSurface title={`Portaled ${String(d.hour)}`} />
          </div>,
          document.body,
        )}
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const card = await hoverMiddle(canvasElement);
    await expectOneBalloon(card);
    const portaled = await waitFor(() => {
      const found = document.querySelector<HTMLElement>(
        '[data-testid="portal-host"] .uic-chart-tooltip-surface',
      );
      expect(found).not.toBeNull();
      return found!;
    });
    expect(card.contains(portaled)).toBe(false);
    expect(getComputedStyle(portaled).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    expect(getComputedStyle(portaled).paddingInlineStart).not.toBe("0px");
  },
};
