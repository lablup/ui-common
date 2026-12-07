import type { ReactNode } from "react";

import { ChartTooltipSurface } from "./ChartTooltipSurface";

/**
 * The lab `ChartTooltip` / `RadialTooltip` forks' card, private to them: a
 * module of its own, so the export generator leaves it out of the package. A
 * surface inside it paints no box, and it hides itself when its content
 * renders nothing (ChartTooltip.css).
 */
export function ChartTooltipCard({ children }: { children: ReactNode }) {
  return (
    <ChartTooltipSurface className="uic-chart-tooltip-card">
      {children}
    </ChartTooltipSurface>
  );
}
