/**
 * `astryx docs ui-common`: how @lablup/ui-common relates to Astryx.
 *
 * @type {import('@astryxdesign/cli/authoring').ReferenceDoc}
 */
export const docs = {
  type: "generic",
  name: "ui-common",
  title: "Lablup ui-common",
  description:
    "The Lablup layer over Astryx: the mirrored Astryx surface, the Lablup theme, and ui-common's own components.",
  category: "guide",
  sections: [
    {
      title: "Overview",
      content: [
        {
          type: "prose",
          text: "@lablup/ui-common re-exports Astryx 1:1 and adds the Lablup brand theme and a few components of its own. Products depend on @lablup/ui-common only. Every Astryx subpath exists under the same name: `@astryxdesign/core/Button` is `@lablup/ui-common/Button`, `@astryxdesign/lab` is `@lablup/ui-common/lab`.",
        },
        {
          type: "list",
          style: "do",
          items: [
            "Import Astryx components from @lablup/ui-common, at the root or at the same subpath Astryx uses.",
            "Import StyleX tokens from `@lablup/ui-common/theme/tokens.stylex`. The `.stylex` suffix is what the StyleX compiler looks for.",
            "Wrap the app in `<Theme theme={lablupTheme}>` from `@lablup/ui-common/theme/lablup/built`, which pairs with `theme/lablup/theme.css`.",
          ],
        },
        {
          type: "list",
          style: "dont",
          items: [
            "Import from @astryxdesign/* directly. ui-common owns the Astryx version.",
            "Use Dialog. ui-common hides it; use Modal.",
          ],
        },
      ],
    },
    {
      title: "ui-common components",
      content: [
        {
          type: "prose",
          text: "ui-common's own components are built on Astryx primitives and never share a name with an Astryx export. Each is exported from the package root; Modal, AlertModal and Form also have their own subpaths.",
        },
        {
          type: "prose",
          text: "The exception is a fixed copy of an Astryx component, carrying an upstream fix Astryx has not shipped yet. It keeps Astryx's name, props and import path, and replaces Astryx's in ui-common's exports: `ComplexSelector` (`@lablup/ui-common/ComplexSelector`) adds `hasClear` and `onClear`; `Drawer` (`@lablup/ui-common/Drawer`) stays below ui-common's `Modal` and notification stack, opens a `Modal` inside a scrimmed drawer above it, and passes `aria-modal` through; lab's `Stat` (`@lablup/ui-common/lab`) adds `deltaTooltip`, a tooltip that explains the delta.",
        },
        {
          type: "prose",
          text: "The form controls are the other exception: TextInput, TextArea, NumberInput, Selector, MultiSelector, Typeahead, Tokenizer, DateInput, TimeInput, DateTimeInput, DateRangeInput, Switch, CheckboxInput, CheckboxList, RadioList, SegmentedControl, Slider and FileInput keep Astryx's names and import paths but are ui-common's wrappers for `Form.Item`, as in antd. They take no `label`, `isLabelHidden`, `description`, `labelTooltip`, `labelIcon`, `isRequired`, `isOptional`, `isDisabled` or status message: `Form.Item`'s `label`, `extra`, `tooltip`, `rules` and `help` own those, and `<Form disabled>` disables them. `status` is `'error' | 'warning' | ''` and paints the border only; inside an item it follows the item's validation. `value` may be left out. `Switch` and `CheckboxInput` take `checked` beside `value` and their inline text as `children`. They also do what antd's do where Astryx's differ: fill the field's width, `Selector` opens below, `MultiSelector` shows the selected labels, and `NumberInput` reports `null` when emptied. `TagsInput` is antd's `Select mode=\"tags\"`: `string[]` tags with `tokenSeparators`. `PasswordInput` (`@lablup/ui-common/PasswordInput`) is TextInput for a password, with a show/hide toggle inside its trailing edge (`isRevealed`, `defaultIsRevealed`, `onRevealedChange`); a disabled one is masked.",
        },
        {
          type: "list",
          style: "unordered",
          items: [
            "`Modal` (`@lablup/ui-common/Modal`): the dialog. Takes every Dialog prop; adds nesting, notices above the modal, `title`/`onAction`/`footer` conventions and `unmountOnClose`.",
            "`PageLayout`, `PageHeader`: a page's width clamp, and its title, actions and error banner.",
            "`StatCard`: a dashboard metric on Astryx Card.",
            "`ErrorState`: a full-area error with recovery actions.",
            "`SkeletonCard`, `SkeletonText`, `SkeletonChart`, `SkeletonRow`: loading placeholders drawn with Astryx Skeleton.",
            "`SmoothHeight`, `DigitPopIn`: height and number motion.",
            "`CountBadge`, `DoubleBadge`, `BooleanToken`: a count overlaid on a child, welded Badges, and an on/off Token.",
            "`IconWithTooltip`: a focusable glyph with a Tooltip. `ImageWithFallback`: an image that falls back to a node.",
            "`NotificationStack`: floating notices with task progress, Cancel/Retry and an action; the caller owns the list.",
            "`OverlayScrollbar`: a persistent scroll thumb over a scroll container, in place of its native bar.",
            "`ConfirmPopover`: a one-click confirmation on Popover, for reversible actions.",
            "`PagedSelector`: a searchable selector, single or multiple, over options loaded a page at a time; scrolling near the end calls `onEndReached`. Built on ComplexSelector, drawn like Selector.",
            '`SelectionLabel`: "3 selected" with a button that clears the selection.',
            "`UncontrolledInput`: a text or number field that reports its value on Enter or blur.",
            "`AlertModal`: the alert-dialog pattern on Modal, in its level stack. ui-common hides AlertDialog; use this.",
            "`DeleteConfirmModal`: confirms a deletion on Modal; typed confirmation for irreversible ones.",
            "`StepNumberInput`: a number field that steps along a list of values (1, 2, 4, 8); `NumberStepper` is its stepper column.",
            "`Board`: a dashboard grid of items the user moves and resizes by pointer or keyboard; items persist as spans plus a column offset per column count, as in Cloudscape's board. `BoardItemTitle`: a dashboard panel's sticky title row, with a help tooltip and actions at the end.",
            "`Statistic`: a metric with a caption, a large value and a notched usage bar. `DividedRow`: a wrapping row with dividers between neighbours on a line.",
            '`TokenList`: values inline, the rest behind +N on hover. `TokenRow`: tokens cut off with "and N more".',
            "`NotificationItem`: the title, description, actions and footer of one notice.",
            "`UnitGrid`: groups of unit squares packed on one lattice, each group a tinted plate with a hover card and an optional palette picker; `UnitGridSkeleton` is its loading stand-in.",
            "`ColorPicker`: a hex colour field on the platform colour input, reporting the settled colour.",
            "`DateTimeRangeInput`: Ant Design's RangePicker on Astryx: a start and an end, each a date and (with `showTime`) a time, picked one end at a time over two months, with presets, `max` and a `maxDuration` cap; a range that breaks them is never reported. Astryx's DateRangeInput has dates only. `TimeRangeInput` is its time-only sibling (antd's TimePicker.RangePicker), with a 12-hour clock option.",
            "`Form` (`@lablup/ui-common/Form`): a form engine with antd's form API (Form.Item, Form.List, Form.useForm, Form.useWatch, rules), its messages from the catalog, its item shell on Astryx tokens. `BulkEditFormItem`: a Form.Item that edits one field across many records (keep / edit / clear).",
            "`DataGrid`: Astryx Table with a page bar, client or server sorting, row selection, resizable and pinnable columns, expandable rows, per-user column settings and a CSV export picker; `DataGridSettingsModal` and `DataGridExportModal` are its dialogs.",
            "`BulkErrorModal`: the failed items of a bulk operation in a DataGrid, under an optional error banner.",
            "`NameActionCell`: a table row's name with its actions beside it as icon buttons, folding into a more menu as the cell narrows; `confirm` asks before a reversible action.",
            "`ProgressWithLabel`: a bar carrying its label and value label. `TextHighlighter`: marks a search keyword in a string.",
            "`CountdownBorder`: a border that fills clockwise as a countdown to the next refresh.",
            "`DoubleToken`: welded Tokens for a settled pair. `ListBanner`: a Banner listing items, scrolling past a height.",
          ],
        },
        {
          type: "code",
          lang: "tsx",
          label: "Modal",
          code: 'import { Modal } from "@lablup/ui-common/Modal";\n\n<Modal\n  isOpen={isOpen}\n  onOpenChange={setIsOpen}\n  title="Rename folder"\n  actionLabel="Rename"\n  onAction={async () => {\n    try {\n      await rename(form.getFieldValue("name"));\n      setIsOpen(false);\n    } catch {\n      // Stay open and show the failure, e.g. a notification.\n    }\n  }}\n>\n  <Form form={form} layout="vertical">\n    <Form.Item name="name" label="Name" rules={[{ required: true }]}>\n      <TextInput />\n    </Form.Item>\n  </Form>\n</Modal>',
        },
        {
          type: "prose",
          text: "Moving from `@astryxdesign/core/Dialog`: change the specifier to `@lablup/ui-common/Modal`, `Dialog` to `Modal` and `DialogProps` to `ModalProps`. `DialogHeader`, `DialogPosition`, `DialogPurpose` and `DialogVariant` are re-exported unchanged (also as `ModalHeader`, `ModalPosition`, ...).",
        },
      ],
    },
    {
      title: "Stylesheets and layers",
      content: [
        {
          type: "code",
          lang: "css",
          label: "App entry stylesheet",
          code: '@layer reset, theme, base, astryx-base, astryx-theme, ui-common, components, utilities;\n\n@import "@lablup/ui-common/reset.css";\n@import "@lablup/ui-common/astryx.css";\n@import "@lablup/ui-common/theme/lablup/theme.css";\n@import "@lablup/ui-common/ui-common.css";',
        },
      ],
    },
    {
      title: "Strings",
      content: [
        {
          type: "prose",
          text: "Every built-in string of a ui-common component is a prop, defaulting to ui-common's catalog through Astryx's `InternationalizationProvider`. Without a provider everything is English. `loadUiCommonMessages(locale)` from `@lablup/ui-common/i18n-catalog` loads one locale's catalog on demand and resolves to the provider's `messages` shape; `resolveUiCommonLocale(locale)` names the locale it picks (`ko` → `ko-KR`, English when ui-common has no translation). `uiCommonMessages` holds every locale and bundles all of them.",
        },
        {
          type: "code",
          lang: "tsx",
          label: "One locale, loaded on demand",
          code: 'import { InternationalizationProvider } from "@lablup/ui-common/i18n";\nimport { loadUiCommonMessages, mergeMessages } from "@lablup/ui-common/i18n-catalog";\nimport astryxKo from "@lablup/ui-common/locales/ko-KR.json";\n\nconst uiCommonKo = await loadUiCommonMessages("ko-KR");\n\n<InternationalizationProvider\n  locale="ko-KR"\n  messages={mergeMessages({ "ko-KR": astryxKo }, uiCommonKo)}\n>\n  <App />\n</InternationalizationProvider>;',
        },
      ],
    },
  ],
};

export default docs;
