/**
 * TabView
 *
 * A tab strip together with the panels it switches. Astryx's TabList draws the
 * strip and owns the keyboard; TabView adds the panels, the ids that tie each
 * tab to its panel, an uncontrolled mode and a segmented look.
 *
 * Only the selected item's content is mounted. The other panels stay in the
 * document empty and hidden, so every tab's `aria-controls` has a target.
 *
 * @example
 * <TabView
 *   aria-label="Model details"
 *   items={[
 *     { value: "files", label: "Files", content: <Files /> },
 *     { value: "card", label: "Model card", content: <ModelCard /> },
 *   ]}
 * />
 */
import { useId, useState, type HTMLAttributes, type ReactNode } from "react";
import { Tab, TabList, type TabListProps } from "@astryxdesign/core/TabList";

import "./TabView.css";

export type TabViewVariant = "underlined" | "segmented";

export interface TabViewItem {
  /** Identifies the tab. Unique within the view. */
  value: string;
  label: string;
  /** Before the label. */
  icon?: ReactNode;
  /** After the label: a count, a badge. */
  endContent?: ReactNode;
  /** The panel, mounted while the tab is selected. */
  content?: ReactNode;
  /** With `hasPanel={false}`: the id of the panel the caller renders for this tab. */
  panelId?: string;
}

export interface TabViewProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "defaultValue" | "onChange"
> {
  /** Accessible name of the tab strip. */
  "aria-label"?: string;
  /** Id of the element that names the tab strip, instead of `aria-label`. */
  "aria-labelledby"?: string;
  items: ReadonlyArray<TabViewItem>;
  /** The selected tab. Leave it out to let the view keep its own. */
  value?: string;
  /** The tab selected first while `value` is not set. @default the first item */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** @default "underlined" */
  variant?: TabViewVariant;
  /** Size of the tabs. */
  size?: TabListProps["size"];
  /** `fill` shares the strip's width among the tabs. @default "hug" */
  layout?: TabListProps["layout"];
  /** `false` renders the strip alone: the caller renders the panels and gives each item its `panelId`. @default true */
  hasPanel?: boolean;
  /** Fills the container's height, the panel scrolling in what the strip leaves. @default false */
  isFullHeight?: boolean;
  /** After the strip, on its line: a menu of every tab, an action. */
  stripEndContent?: ReactNode;
  /** Class of the strip. */
  stripClassName?: string;
  /** Class of the selected panel. */
  panelClassName?: string;
}

const join = (...names: Array<string | false | undefined>) =>
  names.filter(Boolean).join(" ");

export function TabView({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  items,
  value,
  defaultValue,
  onChange,
  variant = "underlined",
  size,
  layout = "hug",
  hasPanel = true,
  isFullHeight = false,
  stripEndContent,
  stripClassName,
  panelClassName,
  className,
  ...divProps
}: TabViewProps) {
  const baseId = useId();
  const [ownValue, setOwnValue] = useState(defaultValue);
  // An uncontrolled item can leave while it is selected; the first stands in.
  const selected =
    value ??
    (items.some((item) => item.value === ownValue) ? ownValue : items[0]?.value);

  if (items.length === 0) return null;

  const select = (next: string) => {
    if (value === undefined) setOwnValue(next);
    if (next !== selected) onChange?.(next);
  };

  const tabId = (index: number) => `${baseId}-tab-${index}`;
  const panelId = (item: TabViewItem, index: number) =>
    hasPanel ? `${baseId}-panel-${index}` : item.panelId;

  const strip = (
    <TabList
      role="tablist"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      value={selected ?? ""}
      onChange={select}
      size={size}
      layout={layout}
      className={join(
        "uic-tab-view__strip",
        `uic-tab-view__strip--${variant}`,
        stripClassName,
      )}
    >
      {items.map((item, index) => (
        <Tab
          key={item.value}
          id={tabId(index)}
          value={item.value}
          label={item.label}
          icon={item.icon}
          endContent={item.endContent}
          panelId={panelId(item, index)}
          className="uic-tab-view__tab"
        />
      ))}
    </TabList>
  );

  return (
    <div
      {...divProps}
      className={join(
        "uic-tab-view",
        isFullHeight && "uic-tab-view--full-height",
        className,
      )}
    >
      {stripEndContent == null ? (
        strip
      ) : (
        <div className="uic-tab-view__bar">
          {strip}
          {stripEndContent}
        </div>
      )}
      {hasPanel
        ? items.map((item, index) => {
            const isSelected = item.value === selected;
            return (
              <div
                key={item.value}
                id={panelId(item, index)}
                role="tabpanel"
                aria-labelledby={tabId(index)}
                hidden={!isSelected}
                tabIndex={isSelected ? 0 : undefined}
                className={join("uic-tab-view__panel", isSelected && panelClassName)}
              >
                {isSelected ? item.content : null}
              </div>
            );
          })
        : null}
    </div>
  );
}

TabView.displayName = "TabView";
