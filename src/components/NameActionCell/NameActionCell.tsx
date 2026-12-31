/**
 * NameActionCell
 *
 * A table row's name with the row's actions beside it: icon buttons with
 * tooltips, and a "more" menu for the ones that no longer fit as the cell
 * narrows.
 *
 * - `children` is the name. A link, truncation and a copy button are the
 *   caller's: give a long name its own truncation (`Text maxLines={1}`).
 * - An action has the two handlers of Astryx's `Button`. `onClick` runs at
 *   once; `clickAction` may return a promise, and keeps the button (or, from
 *   the menu, the "more" button) pending until it settles.
 * - Clicks on the actions stay out of the row, which may open on click.
 * - `confirm` asks first, in a `ConfirmPopover` on the button or, from the
 *   menu, in an `AlertModal`. It is for actions that can be undone. One that
 *   cannot opens a `DeleteConfirmModal` from `onClick` instead.
 *
 * @example
 * <NameActionCell
 *   actions={[
 *     { key: "edit", label: "Edit", icon: <Pencil size="1em" />, onClick: openEditor },
 *     {
 *       key: "deactivate",
 *       label: "Deactivate",
 *       icon: <Ban size="1em" />,
 *       tone: "danger",
 *       confirm: { title: "Deactivate this key?", actionLabel: "Deactivate" },
 *       clickAction: () => deactivate(key.id),
 *     },
 *   ]}
 * >
 *   <Text maxLines={1}>{key.name}</Text>
 * </NameActionCell>
 */
import {
  startTransition,
  useLayoutEffect,
  useRef,
  useState,
  useTransition,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { Button } from "@astryxdesign/core/Button";
import {
  DropdownMenu,
  type DropdownMenuItemData,
  type DropdownMenuOption,
} from "@astryxdesign/core/DropdownMenu";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Spinner } from "@astryxdesign/core/Spinner";
import { EllipsisVertical } from "lucide-react";

import { useUicTranslator } from "../../i18n/useUicTranslator";
import { AlertModal } from "../AlertModal/AlertModal";
import { ConfirmPopover } from "../ConfirmPopover/ConfirmPopover";
import { Tooltip } from "../Tooltip/Tooltip";
import { fitActionCount } from "./fitActions";
import "./NameActionCell.css";

export type NameActionTone = "default" | "info" | "danger";

/**
 * The question an action asks before it runs. Only for an action that can be
 * undone: one that cannot belongs in a `DeleteConfirmModal`, which asks the
 * user to type what they are deleting.
 */
export interface NameActionConfirm {
  /** The question. */
  title: string;
  /** Supporting line under the title. */
  description?: string;
  /** Confirm button label. @default the catalog's uic.common.confirm ("Confirm") */
  actionLabel?: string;
  /** Confirm button variant. @default "destructive" for a `danger` action, else "primary" */
  actionVariant?: "primary" | "destructive";
  /** Disable the confirm button. @default false */
  isActionDisabled?: boolean;
  /** Cancel button label. @default the catalog's uic.common.cancel ("Cancel") */
  cancelLabel?: string;
  /** Runs when the user backs out with Cancel. */
  onCancel?: () => void;
}

export interface NameAction {
  key: string;
  /** The button's accessible name and tooltip, and the menu row's label. */
  label: string;
  /** Without an icon the button shows its label. */
  icon?: ReactNode;
  /** Runs at once, outside any transition. */
  onClick?: () => void;
  /**
   * Runs in a transition. A returned promise keeps the button pending until it
   * settles; handle a rejection inside, as with `Button`'s `clickAction`.
   */
  clickAction?: () => void | Promise<void>;
  /** Colour of the button and the menu row's icon. @default "default" */
  tone?: NameActionTone;
  isDisabled?: boolean;
  /** Why it is disabled, shown as the tooltip of the button and the menu row. */
  disabledMessage?: string;
  /** Pending for work the cell does not start itself. */
  isLoading?: boolean;
  /** Keep the action in the "more" menu whatever the width. */
  isMenuOnly?: boolean;
  /**
   * Ask before the handlers run. For actions that can be undone only: use a
   * `DeleteConfirmModal`, opened from `onClick`, for one that cannot.
   */
  confirm?: NameActionConfirm;
  "data-testid"?: string;
}

export interface NameActionCellProps extends HTMLAttributes<HTMLDivElement> {
  /** The row's name. It brings its own link, truncation and copy button. */
  children?: ReactNode;
  /** Icon before the name. */
  icon?: ReactNode;
  /** The row's actions, in order. Falsy entries are skipped. */
  actions?: ReadonlyArray<NameAction | false | null | undefined>;
  /**
   * `hover` shows the actions while the pointer or keyboard focus is in the
   * cell; their width is reserved either way. A touch screen always shows them.
   * @default "always"
   */
  actionsVisibility?: "always" | "hover";
  /** Width (px) the name keeps before an action folds into the menu. @default 40 */
  minNameWidth?: number;
  /** Buttons kept however narrow the cell gets. @default 0 */
  minVisibleActions?: number;
  /**
   * Accessible name and tooltip of the "more" button.
   * @default the catalog's uic.NameActionCell.more ("More actions")
   */
  moreLabel?: string;
  /** Class of the group the actions sit in; `className` goes on the cell. */
  actionsClassName?: string;
}

/** The small button's width until one has been laid out. */
const DEFAULT_BUTTON_WIDTH = 28;

const px = (value: string) => Number.parseFloat(value) || 0;

const returnTrue = () => true;

/** Astryx's layer boundary: only React's ancestors miss the event, so document
 * listeners (Escape, light dismiss) still get it. */
const stopInReactTree = (event: SyntheticEvent) => {
  event.isPropagationStopped = returnTrue;
};

/** Keeps a press on an action from also opening, selecting or dragging the row. */
const rowBoundary = {
  onClick: stopInReactTree,
  onDoubleClick: stopInReactTree,
  onMouseDown: stopInReactTree,
  onPointerDown: stopInReactTree,
  onTouchStart: stopInReactTree,
  onKeyDown: (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") stopInReactTree(event);
  },
};

/** A disabled menu row's label. The tooltip is the row's, which takes the focus. */
function DisabledRowLabel({ label, message }: { label: string; message: string }) {
  const rowRef = useRef<HTMLElement | null>(null);
  return (
    <>
      <span
        ref={(node) => {
          rowRef.current = node?.closest<HTMLElement>('[role="menuitem"]') ?? null;
        }}
      >
        {label}
      </span>
      <Tooltip anchorRef={rowRef} content={message} placement="end" />
    </>
  );
}

/** What a button's width depends on: a text button's changes with its label. */
const widthKey = ({ key, icon, label }: NameAction) =>
  JSON.stringify(icon ? [key] : [key, label]);

const cx = (...names: Array<string | false | undefined>) =>
  names.filter(Boolean).join(" ");

export function NameActionCell({
  children,
  icon,
  actions,
  actionsVisibility = "always",
  minNameWidth = 40,
  minVisibleActions = 0,
  moreLabel,
  className,
  actionsClassName,
  ...divProps
}: NameActionCellProps) {
  const t = useUicTranslator();
  const cellRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const iconButtonWidthRef = useRef(DEFAULT_BUTTON_WIDTH);
  // As the observer reports it. `clientWidth` rounds and counts padding, and two
  // measures that disagree about what fits would fold and unfold for ever.
  const cellWidthRef = useRef<number | null>(null);
  // By `widthKey`, kept while the action is folded away.
  const buttonWidthsRef = useRef(new Map<string, number>());

  const list = (actions ?? []).filter((action): action is NameAction => !!action);
  const foldable = list.filter((action) => !action.isMenuOnly);
  const menuOnly = list.filter((action) => action.isMenuOnly);
  const foldableCount = foldable.length;
  const hasMenuOnly = menuOnly.length > 0;
  const isLastIconOnly = !!foldable[foldableCount - 1]?.icon;
  const foldableKeys = JSON.stringify(foldable.map(widthKey));
  const hasIcon = !!icon;

  const [shownCount, setShownCount] = useState(foldableCount);
  const buttons = foldable.slice(0, shownCount);
  const folded = foldable.slice(shownCount);

  const [, startMenuTransition] = useTransition();
  // The actions in progress. Known to the cell, so one that folds into the
  // menu while it runs cannot be started again from there.
  const [running, setRunning] = useState<ReadonlySet<string>>(new Set());
  // The open question. It lives here, not on the button or the menu row, so it
  // outlasts a refresh of the table and a change in what fits.
  const [asking, setAsking] = useState<{ key: string; from: "button" | "menu" } | null>(
    null,
  );

  const askingAction = asking && list.find((action) => action.key === asking.key);
  if (asking && !askingAction?.confirm) setAsking(null);

  useLayoutEffect(() => {
    const cell = cellRef.current;
    if (!cell || foldableCount === 0) return;
    const measure = (cellWidth: number) => {
      const iconButton = actionsRef.current?.querySelector(
        ".uic-name-action-cell__icon-button",
      );
      iconButtonWidthRef.current =
        iconButton?.getBoundingClientRect().width || iconButtonWidthRef.current;
      const widths = buttonWidthsRef.current;
      actionsRef.current
        ?.querySelectorAll<HTMLElement>("[data-width-key]")
        .forEach((button) => {
          const { width } = button.getBoundingClientRect();
          if (width) widths.set(button.dataset.widthKey ?? "", width);
        });
      const cellGap = px(getComputedStyle(cell).columnGap);
      const nameGap = nameRef.current
        ? px(getComputedStyle(nameRef.current).columnGap)
        : 0;
      const gap = actionsRef.current
        ? px(getComputedStyle(actionsRef.current).columnGap)
        : 0;
      setShownCount(
        fitActionCount({
          widths: (JSON.parse(foldableKeys) as string[]).map(
            (key) => widths.get(key) ?? iconButtonWidthRef.current,
          ),
          available:
            cellWidth -
            cellGap -
            (iconRef.current?.clientWidth ?? 0) -
            nameGap -
            minNameWidth,
          moreWidth: iconButtonWidthRef.current,
          gap,
          minVisible: minVisibleActions,
          hasMenuOnly,
          isLastIconOnly,
        }),
      );
    };
    measure(cellWidthRef.current ?? cell.clientWidth);

    let frame = 0;
    const observer = new ResizeObserver((entries) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        cellWidthRef.current = entries[0]?.contentRect.width ?? cell.clientWidth;
        measure(cellWidthRef.current);
      });
    });
    observer.observe(cell);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // `shownCount`: a button that has just appeared has a width to learn.
  }, [
    foldableCount,
    foldableKeys,
    hasIcon,
    hasMenuOnly,
    isLastIconOnly,
    minNameWidth,
    minVisibleActions,
    shownCount,
  ]);

  const stopAsking = (key: string) =>
    setAsking((current) => (current?.key === key ? null : current));

  /**
   * Runs `clickAction`, after `onClick` when the user has confirmed, and marks
   * the action as running. Rejects as `clickAction` does.
   */
  const run = async (action: NameAction, isConfirmed = false) => {
    // Leaves the caller's transition, which would hold the updates below back
    // until the action has ended.
    await null;
    setRunning((keys) => new Set(keys).add(action.key));
    try {
      if (isConfirmed) action.onClick?.();
      await new Promise<void>((resolve, reject) => {
        startTransition(async () => {
          try {
            await action.clickAction?.();
            resolve();
          } catch (error) {
            reject(error);
          }
        });
      });
    } finally {
      const clear = () =>
        setRunning((keys) => new Set([...keys].filter((key) => key !== action.key)));
      // In a transition the action stays pending until what it opened has
      // rendered. A question must be answerable again at once.
      if (isConfirmed) clear();
      else startTransition(clear);
    }
  };

  const confirmVariant = (action: NameAction) =>
    action.confirm?.actionVariant ??
    (action.tone === "danger" ? "destructive" : "primary");

  const renderButton = (action: NameAction) => {
    const { confirm, tone = "default" } = action;
    const isAsking = asking?.key === action.key && asking.from === "button";
    // An open question stays when a refresh disables the action; its confirm
    // button is disabled instead.
    const asks = !!confirm && (!action.isDisabled || isAsking);
    const shared = {
      label: action.label,
      tooltip: (action.isDisabled && action.disabledMessage) || action.label,
      variant: "ghost",
      size: "sm",
      isDisabled: action.isDisabled,
      // While the question is open, its confirm button shows the progress.
      isLoading: action.isLoading || (running.has(action.key) && !isAsking),
      className: cx(
        action.isDisabled
          ? "uic-name-action-cell__button--disabled"
          : tone !== "default" && `uic-name-action-cell__button--${tone}`,
        !!action.icon && "uic-name-action-cell__icon-button",
      ),
      "data-testid": action["data-testid"],
      "data-width-key": widthKey(action),
      ...(asks
        ? undefined
        : {
            onClick: action.onClick && (() => action.onClick?.()),
            clickAction: action.clickAction && (() => run(action)),
          }),
    } as const;
    const button = action.icon ? (
      <IconButton key={action.key} {...shared} icon={action.icon} />
    ) : (
      <Button key={action.key} {...shared} />
    );
    if (!asks) return button;

    return (
      <ConfirmPopover
        key={action.key}
        label={typeof confirm.title === "string" ? confirm.title : action.label}
        title={confirm.title}
        description={confirm.description}
        actionLabel={confirm.actionLabel}
        actionVariant={confirmVariant(action)}
        isActionDisabled={confirm.isActionDisabled || action.isDisabled}
        cancelLabel={confirm.cancelLabel}
        onCancel={() => confirm.onCancel?.()}
        onAction={() => run(action, true)}
        isOpen={isAsking}
        onOpenChange={(isOpen) =>
          isOpen
            ? setAsking({ key: action.key, from: "button" })
            : stopAsking(action.key)
        }
      >
        {button}
      </ConfirmPopover>
    );
  };

  const toMenuItem = (action: NameAction): DropdownMenuItemData => {
    const isBusy = action.isLoading || running.has(action.key);
    return {
      id: action.key,
      label:
        action.isDisabled && action.disabledMessage ? (
          <DisabledRowLabel label={action.label} message={action.disabledMessage} />
        ) : (
          action.label
        ),
      variant: action.tone === "danger" ? "destructive" : "default",
      icon: isBusy ? (
        <Spinner size="sm" />
      ) : action.icon ? (
        <span
          className={cx(
            "uic-name-action-cell__menu-icon",
            action.tone === "info" && "uic-name-action-cell__menu-icon--info",
          )}
        >
          {action.icon}
        </span>
      ) : undefined,
      isDisabled: action.isDisabled || isBusy,
      onClick: () => {
        if (action.confirm) {
          setAsking({ key: action.key, from: "menu" });
          return;
        }
        action.onClick?.();
        if (action.clickAction) {
          startMenuTransition(() => run(action));
        }
      },
    };
  };

  const menuItems: DropdownMenuOption[] = [
    ...folded.map(toMenuItem),
    ...(folded.length > 0 && hasMenuOnly ? [{ type: "divider" as const }] : []),
    ...menuOnly.map(toMenuItem),
  ];
  const moreText = moreLabel ?? t("uic.NameActionCell.more");

  // Asked from the menu, or from a button that has folded away since.
  const modalAction =
    askingAction?.confirm &&
    (asking?.from === "menu" || !buttons.includes(askingAction))
      ? { ...askingAction, confirm: askingAction.confirm }
      : null;

  return (
    <div
      {...divProps}
      ref={cellRef}
      className={cx(
        "uic-name-action-cell",
        actionsVisibility === "hover" && "uic-name-action-cell--reveal",
        className,
      )}
    >
      <div ref={nameRef} className="uic-name-action-cell__name">
        {icon ? (
          <span ref={iconRef} className="uic-name-action-cell__icon">
            {icon}
          </span>
        ) : null}
        {children}
      </div>
      {list.length > 0 ? (
        <div
          {...rowBoundary}
          ref={actionsRef}
          className={cx("uic-name-action-cell__actions", actionsClassName)}
        >
          {buttons.map(renderButton)}
          {menuItems.length > 0 ? (
            <DropdownMenu
              items={menuItems}
              hasChevron={false}
              button={{
                variant: "ghost",
                size: "sm",
                isIconOnly: true,
                icon: <EllipsisVertical size="1em" />,
                label: moreText,
                tooltip: moreText,
                isLoading: [...folded, ...menuOnly].some(
                  (action) => running.has(action.key) && asking?.key !== action.key,
                ),
                className: "uic-name-action-cell__icon-button",
              }}
            />
          ) : null}
        </div>
      ) : null}
      {modalAction ? (
        // The modal is portalled, but React still bubbles its events through
        // the row.
        <span className="uic-name-action-cell__modal" {...rowBoundary}>
          <AlertModal
            isOpen
            onOpenChange={(isOpen) => {
              if (isOpen) return;
              modalAction.confirm.onCancel?.();
              stopAsking(modalAction.key);
            }}
            title={modalAction.confirm.title}
            description={modalAction.confirm.description ?? ""}
            actionLabel={modalAction.confirm.actionLabel ?? t("uic.common.confirm")}
            actionVariant={confirmVariant(modalAction)}
            isActionDisabled={
              modalAction.confirm.isActionDisabled || modalAction.isDisabled
            }
            isActionLoading={running.has(modalAction.key)}
            cancelLabel={modalAction.confirm.cancelLabel}
            onAction={async () => {
              try {
                await run(modalAction, true);
                stopAsking(modalAction.key);
              } catch (error) {
                // As ConfirmPopover: the question stays open, and the
                // rejection is left unhandled.
                void Promise.reject(error);
              }
            }}
          />
        </span>
      ) : null}
    </div>
  );
}

NameActionCell.displayName = "NameActionCell";
