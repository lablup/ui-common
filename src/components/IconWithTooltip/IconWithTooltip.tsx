/**
 * IconWithTooltip
 *
 * A glyph that explains itself on hover and focus: any icon (or a status
 * mark) wrapped in an unstyled, focusable button, so the hint is reachable
 * from the keyboard. The button's accessible name is the tooltip's text.
 *
 * `focusable={false}` renders a plain `<span>` instead (hover only), for use
 * inside another interactive element such as a link or an option, where a
 * nested button is invalid. The span carries no accessible name, so the
 * tooltip's text does not join the enclosing control's name; when the hint
 * matters to assistive technology, the control references the text itself,
 * e.g. with `aria-describedby`.
 *
 * @example
 * <IconWithTooltip icon={<CircleHelp />} content="Counts only running sessions." />
 */
import type { CSSProperties, ReactNode } from "react";
import { Text } from "@astryxdesign/core/Text";
import { Tooltip, type TooltipProps } from "../Tooltip";

import { nodeToAccessibleLabel } from "./accessibleLabel";
import "./IconWithTooltip.css";

export interface IconWithTooltipProps extends Omit<
  TooltipProps,
  "children" | "anchorRef"
> {
  /** The glyph the tooltip is attached to. */
  icon: ReactNode;
  /**
   * `false` renders the trigger as a plain `<span>` (hover only) instead of a
   * focusable `<button>`. The span has no accessible name: the enclosing
   * control keeps its own, and references the hint itself (e.g.
   * `aria-describedby`) when it matters to assistive technology.
   * @default true
   */
  focusable?: boolean;
  /** Extra class names on the trigger. */
  className?: string;
  /** Inline styles on the trigger. */
  style?: CSSProperties;
}

export function IconWithTooltip({
  icon,
  focusable = true,
  style,
  className,
  ...tooltipProps
}: IconWithTooltipProps) {
  const iconNode = (
    <Text color="placeholder" className="uic-icon-with-tooltip__icon">
      {icon}
    </Text>
  );
  const triggerClassName = (base: string) =>
    ["uic-icon-with-tooltip", base, className].filter(Boolean).join(" ");

  return (
    <Tooltip {...tooltipProps}>
      {focusable ? (
        <button
          type="button"
          aria-label={nodeToAccessibleLabel(tooltipProps.content) || undefined}
          className={triggerClassName("uic-icon-with-tooltip--button")}
          style={style}
        >
          {iconNode}
        </button>
      ) : (
        <span className={triggerClassName("")} style={style}>
          {iconNode}
        </span>
      )}
    </Tooltip>
  );
}

IconWithTooltip.displayName = "IconWithTooltip";
