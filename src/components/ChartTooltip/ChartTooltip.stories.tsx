import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { defineTheme, Theme, type DefinedTheme } from "../../astryx/theme";
import { Chart, ChartAxis, ChartLine, ChartTooltip } from "../../astryx/lab";
import { neutralTheme } from "../../astryx/theme/neutral/built";
import { lablupTheme } from "../../theme/lablup/built/lablup";
import { ChartTooltipSurface } from "./ChartTooltipSurface";
import { ChartTooltipContent } from "./ChartTooltipContent";

/**
 * The dark balloon a chart tooltip draws, with two ways in.
 *
 * `ChartTooltipSurface` is the plain surface: a title line and series rows, or
 * any children. `ChartTooltipContent` is the recharts adapter: pass it as a
 * `Tooltip`'s `content` and recharts fills `active`, `payload` and `label`.
 * Either way the balloon is Tooltip's: the same dark pair on a light page and
 * on a dark one, the same radius, font, padding and secondary text, and the
 * theme's `astryx-tooltip` class.
 */
const meta = {
  title: "Components/ChartTooltip",
  component: ChartTooltipSurface,
  subcomponents: { ChartTooltipContent },
  args: {
    title: "2026-12-07 09:00",
    items: [
      { name: "Running sessions", value: "1,284", color: "#FF7A00" },
      { name: "Pending sessions", value: "37", color: "#6d9cfe" },
    ],
  },
  argTypes: {
    title: { control: false },
    items: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ paddingBlock: 24, paddingInline: 32 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ChartTooltipSurface>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A title and two series rows, the layout a recharts point usually needs. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("2026-12-07 09:00")).toBeVisible();
    await expect(canvas.getByText("Running sessions")).toBeVisible();
    await expect(canvas.getByText("1,284")).toBeVisible();
  },
};

/**
 * `ChartTooltipContent` with the props recharts passes: `label` becomes the
 * title and each `payload` entry becomes a row with its colour. `unit` is
 * appended to the value, and `formatValue` replaces that.
 */
export const RechartsContent: Story = {
  render: () => (
    <div
      style={{
        background: "var(--color-background-body)",
        display: "inline-block",
        paddingBlock: 48,
        paddingInline: 96,
      }}
    >
      <ChartTooltipContent
        active
        label="2026-12-07 09:00"
        payload={[
          { dataKey: "running", name: "Running", value: 1284, color: "#FF7A00" },
          { dataKey: "pending", name: "Pending", value: 37, color: "#6d9cfe" },
          {
            dataKey: "quota",
            name: "Quota",
            value: 62.5,
            unit: "%",
            color: "#03a487",
          },
        ]}
      />
      <ChartTooltipContent
        active
        label="Last week"
        formatValue={(value) => `${Number(value).toFixed(1)} GiB`}
        payload={[
          { dataKey: "used", name: "Used storage", value: 42.25 },
          { dataKey: "free", name: "Free storage", value: 17.75 },
        ]}
      />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Running")).toBeVisible();
    await expect(canvas.getByText("1284")).toBeVisible();
    await expect(canvas.getByText("62.5%")).toBeVisible();
    await expect(canvas.getByText("42.3 GiB")).toBeVisible();
  },
};

/**
 * `children` replaces the default layout when the content is not a title and
 * a list of series, e.g. a status with an explanatory line in secondary text.
 */
export const CustomChildren: Story = {
  args: {
    children: (
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <div style={{ fontWeight: 600 }}>Maintenance window</div>
        <div style={{ color: "var(--color-text-secondary)" }}>
          09:00–10:00, no new sessions
        </div>
      </div>
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Maintenance window")).toBeVisible();
    await expect(canvas.getByText("09:00–10:00, no new sessions")).toBeVisible();
  },
};

function BothPages({ theme }: { theme: DefinedTheme }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 320px)" }}>
      {(["light", "dark"] as const).map((mode) => (
        <Theme key={mode} theme={theme} mode={mode}>
          <div
            style={{
              background: "var(--color-background-body)",
              display: "flex",
              justifyContent: "center",
              padding: 24,
            }}
          >
            <ChartTooltipSurface
              title={`${mode} page`}
              items={[
                { name: "Running", value: "1,284", color: "#FF7A00" },
                { name: "Pending", value: "37", color: "#6d9cfe" },
              ]}
            />
          </div>
        </Theme>
      ))}
    </div>
  );
}

/** The surface on a light and a dark page side by side. */
export const LightAndDark: Story = {
  render: (_args, { globals }) => (
    <BothPages theme={globals.themeStyle === "neutral" ? neutralTheme : lablupTheme} />
  ),
  play: async ({ canvasElement }) => {
    const surfaces = [
      ...canvasElement.querySelectorAll<HTMLElement>(".uic-chart-tooltip-surface"),
    ];
    expect(surfaces).toHaveLength(2);
    for (const surface of surfaces) {
      const background = await waitFor(() => getComputedStyle(surface).backgroundColor);
      expect(background).toMatch(/^rgb\(/);
      expect(luminance(background)).toBeLessThan(0.05);
    }
  },
};

const darkTheme = defineTheme({
  name: "chart-tooltip-page-bubble",
  extends: lablupTheme,
  components: {
    tooltip: {
      base: { "--chart-tooltip-background": "light-dark(#000000, #424242)" },
    },
  },
});

/**
 * A theme styles the bubble through the component knob it reads,
 * `--chart-tooltip-background`, set from `components.tooltip` on the
 * `astryx-tooltip` class. The value wins over the inherited default pair, and
 * its `light-dark()` follows the page.
 */
export const ThemedBubble: Story = {
  render: () => <BothPages theme={darkTheme} />,
  play: async ({ canvasElement }) => {
    const backgrounds = await waitFor(() => {
      const surfaces = [
        ...canvasElement.querySelectorAll<HTMLElement>(".uic-chart-tooltip-surface"),
      ];
      expect(surfaces).toHaveLength(2);
      return surfaces.map((surface) => getComputedStyle(surface).backgroundColor);
    });
    expect(backgrounds).toEqual(["rgb(0, 0, 0)", "rgb(66, 66, 66)"]);
  },
};

const gpuData = [
  { hour: "09:00", gpu: 42 },
  { hour: "10:00", gpu: 58 },
  { hour: "11:00", gpu: 71 },
  { hour: "12:00", gpu: 64 },
  { hour: "13:00", gpu: 80 },
];

/**
 * In a lab `ChartTooltip` or `RadialTooltip`, return the surface from
 * `render`: lab's card around it turns transparent, so one dark balloon shows.
 */
export const InsideLabChartTooltip: Story = {
  render: () => (
    <div style={{ width: 480, paddingBottom: 96 }}>
      <Chart data={gpuData} xKey="hour" yKeys={["gpu"]} height={220}>
        <ChartAxis position="bottom" />
        <ChartAxis position="left" />
        <ChartLine dataKey="gpu" color="#FF7A00" />
        <ChartTooltip
          crosshair="xy"
          crosshairLabels
          render={(d) => (
            <ChartTooltipSurface
              title={String(d.hour)}
              items={[
                {
                  name: "GPU utilization",
                  value: `${String(d.gpu)}%`,
                  color: "#FF7A00",
                },
              ]}
            />
          )}
        />
      </Chart>
    </div>
  ),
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
    const surface = await waitFor(() => {
      const found = canvasElement.querySelector<HTMLElement>(
        ".uic-chart-tooltip-surface",
      );
      expect(found).toHaveTextContent("11:00");
      return found!;
    });
    const card = getComputedStyle(surface.parentElement!);
    expect(card.getPropertyValue("--color-background-popover").trim()).toBe(
      "transparent",
    );
    expect(card.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    expect(card.borderTopColor).toBe("rgba(0, 0, 0, 0)");
    expect(card.boxShadow).toBe("none");
    expect(luminance(getComputedStyle(surface).backgroundColor)).toBeLessThan(0.05);
    // The crosshair labels paint with the same token, outside the card.
    const label = canvasElement.querySelector<SVGRectElement>(
      'rect[fill="var(--color-background-popover)"]',
    )!;
    expect(getComputedStyle(label).fill).not.toBe("rgba(0, 0, 0, 0)");
  },
};

/** WCAG relative luminance of an `rgb()` / `rgba()` colour, alpha ignored. */
function luminance(color: string) {
  const [r = 0, g = 0, b = 0] = (color.match(/[\d.]+/g) ?? []).map(Number);
  const channel = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}
