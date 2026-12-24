/**
 * StatusLabel
 *
 * A status in words: Astryx's Badge, with its StatusDot in the icon slot. The
 * dot repeats what the text says, so it is hidden from assistive technology
 * and the status is read once.
 *
 * @example
 * <StatusLabel variant="success" label="Running" />
 */
import { Badge, type BadgeProps, type BadgeVariant } from "@astryxdesign/core/Badge";
import { StatusDot, type StatusDotVariant } from "@astryxdesign/core/StatusDot";

import "./StatusLabel.css";

export interface StatusLabelProps extends Omit<
  BadgeProps,
  "variant" | "label" | "icon"
> {
  /** Colour of the badge. */
  variant: StatusDotVariant;
  /** The status, in words. */
  label: string;
  /** Pulses the dot, for a status that is about to change. @default false */
  isPulsing?: boolean;
  /** Whether the dot shows. @default true */
  hasDot?: boolean;
}

/** A variant a theme adds to StatusDot colours the dot on a neutral badge. */
const BADGE_VARIANT: Partial<Record<StatusDotVariant, BadgeVariant>> = {
  success: "success",
  warning: "warning",
  error: "error",
  accent: "info",
};

export function StatusLabel({
  variant,
  label,
  isPulsing = false,
  hasDot = true,
  ...badgeProps
}: StatusLabelProps) {
  const badgeVariant = BADGE_VARIANT[variant];
  return (
    <Badge
      {...badgeProps}
      variant={badgeVariant ?? "neutral"}
      label={label}
      icon={
        hasDot ? (
          <StatusDot
            variant={variant}
            label={label}
            isPulsing={isPulsing}
            aria-hidden="true"
            className={badgeVariant && "uic-status-label__dot"}
          />
        ) : undefined
      }
    />
  );
}

StatusLabel.displayName = "StatusLabel";
