// Copyright (c) Meta Platforms, Inc. and affiliates.
// Modifications copyright (c) Lablup Inc.
//
// Forked from @astryxdesign/core 0.7.36, src/Switch/Switch.tsx
// (MIT; see NOTICE). Provenance and the drift guard: src/forks/provenance.json.

"use client";

/**
 * Switch, ui-common's copy of Astryx's, with one upstream fix applied: a
 * passed `id` lands on the native checkbox, as TextInput's and
 * CheckboxInput's do, instead of being replaced by `useId()` and spread onto
 * the row. Without it a `<label htmlFor>` outside the component, such as
 * `Form.Item`'s, points at nothing. (Its second fix, a passed
 * `aria-describedby` describing the checkbox, is upstream's since 0.7.2.)
 *
 * Since 0.7.36 upstream hands every caller `aria-*` prop to the checkbox, but
 * drops `aria-required` unless `isRequired` is set. `Form.Item` marks a
 * required switch with `aria-required` alone (`isRequired` would draw
 * Astryx's own marker), so the fork keeps the caller's.
 *
 * Everything else is upstream's, line for line. Two things differ in form
 * only: the style namespaces and the scope markers are Astryx's
 * compiled output (src/forks/compiled.ts).
 *
 * One part of upstream is left out: 0.7.7's touch presentation
 * (`useSwitchTouch`: the iOS-style lift, drag-to-flip and spring, and the
 * 44 px target under a coarse pointer with the press check that yields it to
 * a neighbour). It runs on core's private gesture, motion and hit-area
 * modules. Its touch-only CSS is left out with it
 * (`TOUCH_ONLY_ATOMS`, with `touch-action: pan-y` and the press-holds-drag
 * mark), so a coarse pointer gets the mouse presentation, CSS transitions
 * included, plus a 24 px minimum target (`coarseMinTarget`), as in 0.7.3.
 *
 * Delete this fork, and its exports.exclude.json entry, once Astryx ships
 * the fix (CONTRIBUTING, "Forks of Astryx components").
 */

import {
  Fragment,
  useId,
  useOptimistic,
  useTransition,
  useEffect,
  useRef,
  type ChangeEvent,
  type FocusEvent,
  type ReactNode,
} from "react";
import * as stylex from "@stylexjs/stylex";
import { FieldLabel } from "@astryxdesign/core/Field";
import { FieldStatus } from "@astryxdesign/core/FieldStatus";
import type { IconType } from "@astryxdesign/core/Icon";
import type { InputStatus } from "@astryxdesign/core/Field";
import { Spinner } from "@astryxdesign/core/Spinner";
import { useTooltip } from "@astryxdesign/core/Tooltip";
import { mergeProps, rtlStyles } from "@astryxdesign/core/utils";
import type { BaseProps } from "@astryxdesign/core/BaseProps";
import type { SizeValue } from "@astryxdesign/core/utils";
import { themeProps } from "@astryxdesign/core/utils";
import { useAnnounce } from "@astryxdesign/core/hooks";
import { useTranslator } from "@astryxdesign/core/i18n";

import { useMergedRefs } from "@astryxdesign/core/hooks";
import { usePressFeedback } from "@astryxdesign/core/hooks";

import { compiledStyles, type CompiledStyle } from "../compiled";
import * as compiled from "./Switch.styles";

/**
 * ui-common: the atoms of upstream's touch presentation, the rules astryx.css
 * holds only under `@media (pointer: coarse)` (and not for reduced motion).
 * They position the thumb by insets for the JS animator, add the press and
 * colour-fade layers it drives, and grow the input to the 44 px target its
 * press check guards, none of which the fork copies. Without them a coarse pointer gets the mouse
 * presentation: the thumb slides and the track fades on CSS transitions.
 * `Switch.fork.test.tsx` checks the list against astryx.css on every bump.
 */
export const TOUCH_ONLY_ATOMS: ReadonlySet<string> = new Set([
  "xhyyqqw",
  "xskqmzm",
  "x1pxz8w1",
  "x6su2wr",
  "xxtl14h",
  "x130uq6a",
  "xrxqdxo",
  "xsmms64",
  "xowtp19",
  "xpxppvc",
  "x15cra4q",
  "x2huugr",
  "x1ccaw7f",
  "xxhzo2e",
  "xgfmi1h",
  "xs8z9ty",
  "x1rekvo3",
  "x15baseh",
  "xq2jpp1",
  "x1ep27e9",
  "x8imsj1",
  "x1s6gw0t",
  "xfmjvo4",
  "x1e8ofxz",
  "x1bjav06",
  "xiz4dsw",
  "xng8syq",
  "x1mhib4p",
  "x1nnvw05",
  "x16m5fjt",
  "xwqqzpe",
  "x177mwkx",
]);

function withoutTouchAtoms<K extends string>(
  namespace: Record<K, CompiledStyle>,
): Record<K, CompiledStyle> {
  const out = {} as Record<K, CompiledStyle>;
  for (const name of Object.keys(namespace) as K[]) {
    const entry: Record<string, string | boolean | null> = {};
    for (const [key, value] of Object.entries(namespace[name])) {
      if (typeof value !== "string") {
        entry[key] = value;
        continue;
      }
      const kept = value.split(" ").filter((atom) => !TOUCH_ONLY_ATOMS.has(atom));
      // null still resets the property, as an empty upstream value would.
      entry[key] = kept.length > 0 ? kept.join(" ") : null;
    }
    out[name] = entry as CompiledStyle;
  }
  return out;
}

/**
 * ui-common: a 24 px minimum target under a coarse pointer (WCAG 2.5.8), as
 * the 0.7.3 fork had, in place of upstream's 44 px one. Both atoms
 * are core's own (`min-width` / `min-height: 24px` under `(pointer: coarse)`)
 * and already in astryx.css.
 */
export const coarseMinTarget = {
  kjFi6P: "xkagaj0",
  kHzOjL: "x80b3aj",
  $$css: true,
} as const;

/**
 * ui-common: the wrapper's classes. Since 0.7.17 the wrapper takes no size
 * of its own, and upstream's compiler folds its `stylex.props` call into two
 * class strings, so dist/Switch/Switch.js has no namespace to copy. This is
 * the string of a switch that takes no drag; an interactive one adds
 * `TOUCH_ACTION_ATOM` (`touch-action: pan-y pinch-zoom`), left out with the
 * touch presentation. `Switch.fork.test.tsx` checks both against dist.
 */
export const SWITCH_WRAPPER_CLASS = "x1n2onr6 x78zum5 x6s0dn4 x2lah0s xc8icb0";
export const TOUCH_ACTION_ATOM = "xge0x1e";

// dist/Switch/Switch.js, dist/Switch/switch.markers.stylex.js and
// dist/utils/interactionOverlay.stylex.js, less the touch-only atoms.
const trackSizeStyles = compiledStyles(withoutTouchAtoms(compiled.trackSizeStyles));
const thumbOffSizeStyles = compiledStyles(
  withoutTouchAtoms(compiled.thumbOffSizeStyles),
);
const thumbOnSizeStyles = compiledStyles(withoutTouchAtoms(compiled.thumbOnSizeStyles));
const labelWrapperSizeStyles = compiledStyles(
  withoutTouchAtoms(compiled.labelWrapperSizeStyles),
);
const styles = compiledStyles(withoutTouchAtoms(compiled.styles));
const coarseMinTargetStyle = coarseMinTarget as unknown as stylex.StyleXStyles;
const dynamicWidthStyles = compiled.dynamicWidthStyles as unknown as {
  width: (width: SizeValue | null) => stylex.StyleXStyles;
};
const switchScope = compiled.switchScope as unknown as stylex.StyleXStyles;
const switchFocusInput = compiled.switchFocusInput as unknown as stylex.StyleXStyles;
const pressOwnerStyles = compiledStyles(withoutTouchAtoms(compiled.pressOwnerStyles));
const interactionOverlayStyles = compiledStyles(compiled.interactionOverlayStyles);

// @astryxdesign/core 0.7.36 src/utils/disabledInteraction.ts, which core does
// not export: a disabled, focusable control hands its element every caller
// prop except the `on*` handlers, focus and blur aside.
function withholdCallerHandlers<P extends object>(props: P, isDisabled: boolean): P {
  if (!isDisabled) {
    return props;
  }
  return Object.fromEntries(
    Object.entries(props).filter(
      ([key]) => !/^on[A-Z]/.test(key) || /^on(Focus|Blur)/.test(key),
    ),
  ) as P;
}

// @astryxdesign/core 0.7.36 src/privateAttributes/grownHitInput.stylex.ts, which
// core does not export: core's touch press check measures a marked input by
// its parent's box, the track the person sees, not by the input's own.
const grownHitInputProps = { "data-astryx-grown-hit-input": "" };

export type SwitchLabelPosition = "start" | "end";

export type SwitchLabelSpacing = "hug" | "spread";

export interface SwitchProps extends Omit<BaseProps, "onChange"> {
  /** Ref forwarded to the native switch input */
  ref?: React.Ref<HTMLInputElement>;
  /**
   * Label text for the switch (always rendered for accessibility).
   */
  label: string;
  /**
   * Whether to visually hide the label (still accessible to screen readers).
   * @default false
   */
  isLabelHidden?: boolean;
  /**
   * Description text displayed below the label.
   */
  description?: string;
  /**
   * Callback fired when the switch state changes.
   */
  onChange?: (checked: boolean, e: ChangeEvent<HTMLInputElement>) => void;
  /**
   * Async action on change. Fires after onChange if not prevented.
   */
  changeAction?: (
    checked: boolean,
    e: ChangeEvent<HTMLInputElement>,
  ) => void | Promise<void>;
  /**
   * Whether the switch is in a loading state.
   * @default false
   */
  isLoading?: boolean;
  /**
   * Whether the switch is on or off.
   */
  value: boolean;
  /**
   * Whether the switch is disabled.
   * @default false
   */
  isDisabled?: boolean;

  /**
   * The HTML name attribute for the underlying checkbox input.
   * Useful for form submissions.
   */
  htmlName?: string;

  /**
   * Explains why the switch is disabled. When set together with `isDisabled`,
   * the switch shows a tooltip with this text on hover and keyboard focus, and
   * the control stays focusable (via `aria-disabled`) so the reason is
   * discoverable by keyboard and assistive technology. Activation stays
   * blocked.
   *
   * Use this instead of wrapping a disabled switch in `Tooltip` — disabled
   * controls don't emit the pointer events an external tooltip needs.
   *
   * @example
   * ```
   * <Switch
   *   label="Enable notifications"
   *   value={enabled}
   *   isDisabled
   *   disabledMessage="Notifications are turned off org-wide"
   * />
   * ```
   */
  disabledMessage?: string;
  /**
   * Whether the field is optional. Mutually exclusive with isRequired.
   * @default false
   */
  isOptional?: boolean;
  /**
   * Whether the switch is required. Mutually exclusive with isOptional.
   * @default false
   */
  isRequired?: boolean;
  /**
   * Callback fired when the switch receives focus.
   */
  onFocus?: (e: FocusEvent<HTMLInputElement>) => void;
  /**
   * Callback fired when the switch loses focus.
   */
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
  /**
   * Icon to display before the label text.
   */
  labelIcon?: ReactNode | IconType;
  /**
   * Width of the field. Numbers are treated as pixels, strings are used as-is
   * (e.g. `'100%'`). Sizes the whole field (label, control, and status) so they
   * stay aligned, unlike setting width via `xstyle`/`className`/`style`.
   */
  width?: SizeValue;
  /**
   * Tooltip text to display in an info icon at the end of the label.
   */
  labelTooltip?: string;
  /**
   * Which side of the switch the label appears on.
   * - 'start': Label appears before the switch
   * - 'end': Label appears after the switch
   * @default 'end'
   */
  labelPosition?: SwitchLabelPosition;
  /**
   * Spacing behavior between label and switch.
   * - 'hug': Label and switch are positioned next to each other
   * - 'spread': Label and switch are pushed to opposite ends
   * @default 'hug'
   */
  labelSpacing?: SwitchLabelSpacing;
  /**
   * Status indicator for the switch.
   * When set with a message, displays a colored message box below the switch.
   */
  status?: InputStatus;
  /**
   * Size variant controlling track and thumb dimensions.
   * - 'sm': 32x20px (matches sm checkbox/radio vertical rhythm)
   * - 'md': 40x24px (default, matches md checkbox/radio vertical rhythm)
   * @default 'md'
   */
  size?: "sm" | "md";
}

/**
 * A toggle switch component for boolean values.
 *
 * @example
 * ```
 * <Switch
 *   label="Enable notifications"
 *   value={enabled}
 *   onChange={setEnabled}
 * />
 * <Switch
 *   label="Dark mode"
 *   description="Switch to a darker color scheme"
 *   value={darkMode}
 *   onChange={setDarkMode}
 * />
 * ```
 */
export function Switch({
  label,
  isLabelHidden = false,
  description,
  onChange,
  changeAction,
  isLoading = false,
  value,
  isDisabled = false,
  htmlName,
  disabledMessage,
  isOptional = false,
  isRequired = false,
  onFocus,
  onBlur,
  labelIcon,
  labelTooltip,
  labelPosition = "end",
  labelSpacing = "hug",
  status,
  size = "md",
  width,
  xstyle,
  className,
  style,
  ref,
  "aria-describedby": ariaDescribedByProp,
  id: idProp,
  "aria-labelledby": ariaLabelledByProp,
  ...rest
}: SwitchProps) {
  const t = useTranslator();
  // ui-common fix: honour a passed `id`, as TextInput does.
  const generatedID = useId();
  const id = idProp ?? generatedID;
  // Caller ARIA names and describes the switch, so it reaches the input. The
  // native checked state owns `aria-checked`, so a caller's is dropped. The
  // other passthrough props reach the field root.
  const inputAriaProps: Record<string, unknown> = {};
  const fieldProps: Record<string, unknown> = {};
  for (const [key, propValue] of Object.entries(rest)) {
    if (key === "aria-checked") {
      continue;
    }
    if (key.startsWith("aria-")) {
      inputAriaProps[key] = propValue;
    } else {
      fieldProps[key] = propValue;
    }
  }
  // The row is the pressable: the input, the track and the label all sit
  // inside it, and the pressed arms above read the row's scope marker.
  const pressable = usePressFeedback();
  const descriptionID = useId();
  const statusMessageID = useId();

  const [, startTransition] = useTransition();
  const [optimisticValue, setOptimisticValue] = useOptimistic(value);
  const isBusy = isLoading || optimisticValue !== value;

  const announce = useAnnounce();
  // One announcement per busy start. The ref outlives StrictMode's effect
  // replay and rerenders, so only a new busy start (busy again after settling)
  // speaks again.
  const announcedBusyRef = useRef(false);
  useEffect(() => {
    if (!isBusy) {
      announcedBusyRef.current = false;
      return;
    }
    if (announcedBusyRef.current) {
      return;
    }
    announcedBusyRef.current = true;
    announce(t("@astryx.switch.loading"));
  }, [announce, isBusy, t]);

  const isOn = optimisticValue === true;

  // Disabled-reason tooltip. Disabled controls swallow pointer events, so the
  // tooltip listeners attach to the switch row (which already exists) and the
  // native checkbox stays perceivable via aria-disabled instead of the disabled
  // attribute. Toggling is blocked by the isDisabled guard in onChange.
  const showsDisabledMessage = isDisabled && !!disabledMessage;
  const disabledMessageTooltip = useTooltip({
    placement: "above",
    // The container row is not naturally focusable; focusin bubbles up from the
    // native input, so always attach focus listeners.
    focusTrigger: "always",
    isEnabled: showsDisabledMessage,
  });

  // Build aria-describedby from description and status message
  // Only include descriptionID when the element actually renders.
  // FieldLabel renders the description (with descriptionID) even when the
  // label is visually hidden — it's sr-only, so keep it linked.
  // A consumer's own `aria-describedby` describes the control, so it comes
  // first here rather than landing on the field wrapper via `...rest`.
  const describedByParts: string[] = [];
  if (ariaDescribedByProp) {
    describedByParts.push(ariaDescribedByProp);
  }
  if (description) {
    describedByParts.push(descriptionID);
  }
  if (status?.message) {
    describedByParts.push(statusMessageID);
  }
  if (showsDisabledMessage && disabledMessageTooltip.describedBy) {
    describedByParts.push(disabledMessageTooltip.describedBy);
  }
  const ariaDescribedBy =
    describedByParts.length > 0 ? describedByParts.join(" ") : undefined;

  // ui-common: upstream's touch presentation (useSwitchTouch, the hit area)
  // is not copied, and neither are its touch-only atoms
  // (TOUCH_ONLY_ATOMS), so its refs are gone too.
  // The track in a state: its theme target and fill. The other state's, for
  // the fade layer's colour (switchFill.ts).
  const trackPropsFor = (on: boolean) =>
    mergeProps(
      themeProps("switch", {
        checked: on ? "checked" : null,
        disabled: isDisabled ? "disabled" : null,
        size,
      }),
      stylex.props(
        styles.track,
        trackSizeStyles[size],
        on ? styles.trackOn : styles.trackOff,
        styles.trackFocus,
        isDisabled && styles.trackDisabled,
        isDisabled && !on && styles.trackDisabledOff,
      ),
    );
  const switchElement = (
    <div className={SWITCH_WRAPPER_CLASS}>
      <input
        ref={useMergedRefs(ref, disabledMessageTooltip.positionRef)}
        id={id}
        type="checkbox"
        role="switch"
        {...grownHitInputProps}
        // Before the owned ARIA below, so a caller cannot replace the
        // switch's own state.
        {...inputAriaProps}
        // Withhold the name while disabled: the input stays focusable (not
        // natively disabled), and a disabled control must not submit.
        name={isDisabled ? undefined : htmlName}
        checked={isOn}
        // Focusable but detached from the form while disabled.
        aria-disabled={isDisabled ? "true" : undefined}
        form={isDisabled ? "" : undefined}
        required={isRequired}
        // A form's required default sets nothing here: an off switch is an answer.
        // ui-common: a caller's own `aria-required` (Form.Item's) stays, where
        // upstream's `undefined` would drop it.
        aria-required={isRequired ? "true" : rest["aria-required"]}
        onChange={(e) => {
          if (isDisabled || isBusy) {
            return;
          }
          const checked = e.target.checked;
          onChange?.(checked, e);
          if (changeAction && !e.defaultPrevented) {
            startTransition(async () => {
              setOptimisticValue(checked);
              await changeAction(checked, e);
            });
          }
        }}
        onFocus={onFocus}
        onBlur={onBlur}
        // A caller's `aria-labelledby` names the control (a visible title
        // elsewhere in the row, for example), so it reaches the input rather
        // than the field wrapper via `...rest`.
        aria-labelledby={ariaLabelledByProp}
        aria-describedby={ariaDescribedBy}
        // Chromium reports an unchecked native-required checkbox invalid before
        // any interaction; the invalid state follows status instead.
        aria-invalid={status?.type === "error" ? true : isRequired ? false : undefined}
        aria-busy={isBusy || undefined}
        {...stylex.props(
          styles.input,
          rtlStyles.centerInline("-50%"),
          styles.inputCoarse,
          coarseMinTargetStyle,
          isDisabled && styles.inputDisabled,
          isBusy && styles.inputBusy,
          switchFocusInput,
        )}
      />
      <div aria-hidden="true" {...trackPropsFor(isOn)}>
        <div
          {...mergeProps(
            themeProps("switch-thumb", {
              checked: isOn ? "checked" : null,
              size,
            }),
            stylex.props(
              styles.thumb,
              isOn ? thumbOnSizeStyles[size] : thumbOffSizeStyles[size],
              isOn ? styles.thumbOn : styles.thumbOff,
            ),
          )}
        >
          {isBusy && <Spinner size="sm" />}
        </div>
      </div>
    </div>
  );

  const labelElement = (
    <div {...stylex.props(styles.labelWrapper, labelWrapperSizeStyles[size])}>
      <FieldLabel
        // See CheckboxInput: the control names its own label target rather
        // than the label guessing at its placement.
        {...themeProps("switch-label")}
        label={label}
        inputID={id}
        isLabelHidden={isLabelHidden}
        isDisabled={isDisabled}
        isOptional={isOptional}
        isRequired={isRequired}
        labelIcon={labelIcon}
        labelTooltip={labelTooltip}
        description={description}
        descriptionID={descriptionID}
      />
    </div>
  );

  return (
    <div
      {...mergeProps(
        themeProps("switch-field", {
          labelPosition: labelPosition !== "end" ? labelPosition : undefined,
          labelSpacing: labelSpacing !== "hug" ? labelSpacing : undefined,
        }),
        stylex.props(width != null && dynamicWidthStyles.width(width), xstyle),
        className,
        style,
      )}
      // Native `disabled` ran no caller handler. The switch stays focusable
      // instead, so a disabled switch drops the caller's handlers here,
      // except focus and blur.
      {...withholdCallerHandlers(fieldProps, isDisabled)}
    >
      <div
        ref={(el) => {
          // Interaction (hover/focus) listeners for the disabled-message
          // tooltip attach to the whole row for a larger trigger target;
          // positioning anchors on the switch itself (above) so the tooltip
          // appears next to the control, not the far edge of the row.
          // Handlers are gated internally by isEnabled, so attaching
          // unconditionally is safe.
          disabledMessageTooltip.interactionRef(el);
        }}
        {...(isDisabled ? undefined : pressable)}
        {...stylex.props(
          styles.container,
          isLabelHidden && styles.containerLabelHidden,
          labelSpacing === "spread" && styles.containerSpread,
          !isDisabled && switchScope,
          // The touch press's strength and release live on the row the
          // controller writes to; the track and thumb inherit and paint it.
          !isDisabled && interactionOverlayStyles.pressedAlpha,
          !isDisabled && pressOwnerStyles.pressedAlphaLayered,
        )}
      >
        {" "}
        {/* Keyed, so a labelPosition change moves the nodes instead of
            rebuilding them: the touch controller stays on the input, track
            and thumb it attached to. */}
        {labelPosition === "start"
          ? [
              <Fragment key="label">{labelElement}</Fragment>,
              <Fragment key="switch">{switchElement}</Fragment>,
            ]
          : [
              <Fragment key="switch">{switchElement}</Fragment>,
              <Fragment key="label">{labelElement}</Fragment>,
            ]}
      </div>
      {status?.message && (
        <FieldStatus
          type={status.type}
          message={status.message}
          id={statusMessageID}
          variant="detached"
          xstyle={styles.statusGap}
        />
      )}
      {showsDisabledMessage && disabledMessageTooltip.renderTooltip(disabledMessage)}
    </div>
  );
}

Switch.displayName = "Switch";
