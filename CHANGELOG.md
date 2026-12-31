# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning follows the policy in [CONTRIBUTING.md](CONTRIBUTING.md#versioning).

## [Unreleased]

## [0.4.0] - 2026-12-31 (Astryx 0.7.36)

Astryx 0.7.26 → 0.7.36 (`@astryxdesign/lab` 0.7.36-canary.g0be4555). Astryx's own release notes: https://github.com/facebook/astryx/releases/tag/v0.7.27 through https://github.com/facebook/astryx/releases/tag/v0.7.36. Astryx ships no codemod for this span; `ui-common upgrade` across it moves the lab pin and its core override. **Breaking:** lab's `DiffViewer` is gone (core's `CodeDiff` replaces it), rendering and accessibility markup change (see Changed), and consumers set the `@astryxdesign/lab` core override to `0.7.36`. No name leaves the root entry or a core subpath.

### Added

- **`NameActionCell`** (#167): a table row's name with its actions beside it.
  Icon buttons with tooltips, always shown or on hover, that fold into a "more"
  menu as the cell narrows. An action takes `onClick` and `clickAction`, as
  `Button` does, a `tone`, a reason when it is disabled, and `confirm` for a
  question before a reversible action: a `ConfirmPopover` on the button, an
  `AlertModal` from the menu. The name is `children`, so its link, truncation
  and copy button stay the caller's. Moved from backend.ai-ui's
  `BAINameActionCell` and Quill's `NameActionCell`.
- **`CodeDiff`** (`@lablup/ui-common/CodeDiff` and the root entry, with `splitUnifiedDiff` and their types), Astryx's diff view, which moved from lab.
- New Astryx exports on the root entry: `tableAccessibilityGrid` (keyboard grid for `Table`'s new `accessibility` prop), `SelectableCardIndicatorState`, and the types beside them, `FileInputSize`, `SelectorRenderTriggerProps`, `TooltipClickTrigger` and `TooltipTriggerProps`. `internal/scrollbarPresentation.stylex` is mirrored; the new `internal/characters`, `internal/component-translator`, `internal/outside-press` and `internal/text-direction` entries are not (`exports.exclude.json`). New in `@lablup/ui-common/lab`: `Rating`, `RubyAnnotation` and `segmentsToText`.
- **Form controls take Astryx's new props:** `NumberInput` `isLoading` and `changeAction` (which gets `null` when the field is emptied, as `onChange` does), `RadioList` `isClearable` (clearing reports `null`), `Selector` `renderTrigger`, `FileInput` `size`. `Tooltip` and `useTooltip` take `maxWidth` (default 300 px), and `useTooltip` `clickTrigger` and returns `triggerProps`.

### Changed

- **Astryx 0.7.27 to 0.7.36** (see the heading above for the notes). What a consumer can see:
  - the selected `Item`, `List`, `TreeList` and `CommandPalette` row, the current `Pagination` page and selected `Calendar` dates draw semibold; the selected `SideNav` item draws semibold and unselected `SegmentedControl` labels regular;
  - the Lablup theme takes Neutral's own chart (data) palette and inverted error background; token names stay the same;
  - the Lablup theme's stylesheet sets `color-scheme: light dark` on `:root`, in the `reset` layer, and its `:hover` rules apply only where the primary input can hover;
  - a `Table` or `DataGrid` that hides columns sideways fades its hidden edge, with a mouse too;
  - a `ModalHeader` or `DialogHeader` placed by hand in a `Modal` sits 16 px closer to its edges (a `Modal` with a `title` does not change);
  - `DropdownMenu` checkbox and radio rows are as tall as action rows (28, 32 and 36 px for `sm`, `md` and `lg`), with a 20 px indicator at every size;
  - `SelectableCard` draws a radio or checkbox at its start (`renderIndicator={() => null}` for the old look);
  - `FileInput` and `ToggleButton` without a `size` follow the nearest size provider (`SizeProvider`, `Toolbar`, `ButtonGroup`, …);
  - a horizontal `Slider` in a container that sizes to its content takes a text field's width;
  - a ghost or secondary `Selector`, `MultiSelector` or `ComplexSelector` trigger no longer shrinks when pressed;
  - `DataGrid`'s page-size list opens over its trigger, selected row on the trigger, as every other `Selector` without a `placement` does, and slides to stay inside the viewport. It opened below the trigger or flipped above it.
- **Markup that a test or a selector can meet:**
  - `Skeleton` renders a `span`, not a `div`;
  - a labelled `Spinner` has `role="progressbar"` on its outer element;
  - a disabled `RadioList` option carries `aria-disabled`, not native `disabled`;
  - a `StatusDot` with a tooltip is a focus stop outside another control;
  - a caller's `aria-*` on `Switch` goes to the switch input, not the element around it;
  - `DropdownMenu` and `MoreMenu` triggers carry `aria-controls` only while the menu is open.
- **Astryx formats its strings with its own ICU formatter,** not `intl-messageformat`. An override without values now reads apostrophes as ICU does too, as one with values did: `Don''t save` shows "Don't save".
- **Fewer pnpm `allowBuilds` entries:** `@astryxdesign/core` and `@astryxdesign/cli` have no install script since 0.7.35, so on the pinned Astryx only `esbuild`, which the CLI brings, still needs a decision. `ui-common adopt` and `upgrade` still write all three, since a project can keep an older Astryx CLI; the extra entries are harmless.
- The `ComplexSelector`, `Drawer`, `Switch`, `FileInput` and `Stat` forks follow Astryx 0.7.36 and keep their fixes; upstream has not taken any of them. The `Switch` fork also keeps a caller's `aria-required` on the switch, so a required `Form.Item` is announced on the control itself; Astryx drops it.

### Removed

- From `@lablup/ui-common/lab`, because Astryx replaced them with core's `CodeDiff`: `DiffViewer`, `createDiffFile`, `parseUnifiedDiff` and their types (`CreateDiffFileOptions`, `DiffViewerProps` and the other `DiffViewer*` types). There is no codemod: `file={createDiffFile({ oldValue, newValue, path })}` becomes `source={{ before, after, path }}` on `CodeDiff`, a patch goes in `source={{ patch }}`, and `splitUnifiedDiff` splits a multi-file one. Their strings move from `@astryx.diffViewer.*` to `@astryx.codeDiff.*`.

### Fixed

- **`NumberInput` with `isIntegerOnly` rounds a typed decimal as Astryx read it:** in the locale's format, on Enter as well as on blur, only when someone typed, and only to a whole number between `min` and `max`. In a locale that groups digits with a full stop, `1.234` was committed as 1234 and then overwritten with 1. The field now shows the rounded number; it kept the typed decimal with an "Invalid number" error.
- **`Form.Item`: a message no longer flickers when a field in its `dependencies`
  changes (#164).** That change re-validates the item: its errors and warnings
  are emptied, and the rules run a frame later, so a message that stayed the
  same disappeared and came back. The item now shows the messages it had until
  that validation settles, each source on its own (a `noStyle` child included).
  Editing the item itself, submitting, `validateFields`, `resetFields` and
  `setFieldsValue` still clear them at once, and `setFields` replaces at once
  the lists it is given. `getFieldError()`, `getFieldWarning()`, the item's
  status and submitting are unchanged.

## [0.3.2] - 2026-12-25 (Astryx 0.7.26)

### Added

- **`TabView`**: `stripEndContent`, a slot on the strip's line for a menu of
  every tab (`MoreMenu`) or an action.
- **`DataGrid`**: `isResizable` on a column fixes that column's border while the
  others resize, and `columnSettings.hasButton: false` keeps the overrides and
  resized widths without the settings button.

## [0.3.1] - 2026-12-24 (Astryx 0.7.26)

### Added

- **`TabView`** (#216): a tab strip with its panels, for code moving from 0.1's
  `Tabs`. Built on `TabList` and `Tab`: it adds the panels and their ids, an
  uncontrolled mode, a `segmented` look and `hasPanel={false}`. Arrow keys move
  focus and Enter or Space selects, as in `TabList`; 0.1 selected on arrow.
- **`StatusLabel`** (#216): a `Badge` with a `StatusDot`, for code moving from
  0.1's `StatusTag`. The status is read once.
- **`DataGrid`** (#216): `onRowClick`, `getIsRowClickable` and
  `getRowClickLabel` open a row (0.1's `DataTable` `onRowClick` and
  `isRowClickable`). Keyboard and screen readers get a visually hidden button
  in the first cell, so the row keeps its table semantics.

## [0.3.0] - 2026-12-16 (Astryx 0.7.26)

Astryx 0.7.17 → 0.7.26 (`@astryxdesign/lab` 0.7.26-canary.g7dfb1fb), taken inside its first day ahead of the repository's release-age quarantine (`pnpm-workspace.yaml` exempts the four exact versions). Astryx's own release notes: https://github.com/facebook/astryx/releases/tag/v0.7.18 through https://github.com/facebook/astryx/releases/tag/v0.7.26. `ui-common upgrade` across this version runs Astryx's one codemod for the span, `migrate-tablist-full-bleed-to-edge` (0.7.23), and moves the lab pin and its core override. **Breaking:** lab drops names that moved to core or were removed, lab's `Tour` has a new API, rendering defaults change (see Changed), and consumers set the `@astryxdesign/lab` core override to `0.7.26`.

### Added

- New mirrored subpaths for the components Astryx moved from lab to core: `CommentPin`, `ListInput`, `SelectableCardGroup` and `TransferList` (with `TransferListSelector` and `transferListVars`), also on the root entry with their types (`CommentPinProps`, `CommentUser`, `ListInput*`, `SelectableCardGroupProps`, `SelectableCardMemberProps`, `TransferList*`), plus `TabListEdge`, `ReorderHandleOptions` and `DateRangeInputPresentation`. `internal/reorderHandle.stylex` is mirrored; the new `internal/tour` and `internal/module-loader` entries are not (`exports.exclude.json`). New in `@lablup/ui-common/lab`: `IconNext`, the Topoicon set (`defineTopoiconSet`, `topoiconGlyphs`, `topoiconMonoSet`, `topoiconStandardSet`, `topoiconStarterGlyphs`, `isTopoiconGlyph`, `withTopoiconAxis`), the table data hooks (`useTableServerPagination`, `useTablePrefetch`, `useTableTreeDataSource`, `useTableRowExpansionDataSource`, `useTableInfinityVirtualization`, `useTableInfinityMeasuredRows`) and their types.

- **`CodeEditor` (`@lablup/ui-common/lab`) edits like a code editor (#208).**
  ui-common's own `CodeEditor` now stands in for lab's, at the same import
  path and with lab's props, so callers need no change. Moved from
  backend.ai-ui's `BAICodeEditor`:
  - its own undo and redo (Cmd/Ctrl+Z, Shift+Cmd/Ctrl+Z, Ctrl+Y, and the
    browser's Edit menu), which also covers the Tab, Enter and auto-closed
    brackets lab writes past the browser's undo stack. A step holds the text
    it changed, not a copy of the document; a `value` the editor did not
    produce starts a new history;
  - an editable editor shows the empty line after a final newline, so the
    caret can reach it; `onChange` never carries that extra newline. The
    gutter no longer numbers a line the browser does not draw;
  - Enter keeps the line's indentation, a typed closing bracket or quote
    moves over the one already there, keys during IME composition are left
    to the browser, and the first Escape stays in the editor, so Escape then
    Tab leaves it without closing the modal around it;
  - the caller's `onKeyDownCapture` and `onKeyDown` run first, and a key the
    caller prevents in the capture phase goes no further;
  - with no `tokenizer`, the languages Astryx ships as values (TOML, GraphQL,
    Dockerfile, Java, Lua, Objective-C, PowerShell, Ruby, Thrift) highlight
    by `language` name, in text under 2,000 characters (from there lab
    tokenizes by name only and ignores `tokenizer`);
  - `isWrapped` wraps long lines (and hides the line numbers, which cannot
    follow a wrapped line), and the text box fills a height the editor is
    given, so a click below the last line lands in it;
  - `escapeHint` defaults to the catalog's `uic.CodeEditor.escapeHint`
    (English, Korean and Japanese).

### Changed

- **Astryx 0.7.18 to 0.7.26** (see the heading above for the notes). What a consumer can see: text fields, checkboxes and radios draw their edge in the new `--color-border-control` role (the Lablup theme sets it); controls grow with enlarged text; single-line `Text` and `Heading` truncation breaks at words (`wordBreak="break-all"` for the old behaviour); `DateRangeInput` opens a bottom sheet under a coarse pointer (`presentation="popover"` keeps the popover); field labels draw in the medium weight and, when enabled, the secondary text colour; `TabList` draws focus rings inside the tab, takes `edge` (`isFullBleed` is now `edge="bleed"`), and in a theme that pads tabs its selected line spans the label; an `InputGroup` around a `DateInput`, `TimeInput` or `NumberInput` shows a rejected entry as an error message below the group; `Toast` loads its viewport with the first toast.
- **Tooltips mount their layer on first show.** Until then the trigger's `aria-describedby` names a hidden copy of the text beside it, and no `role="tooltip"` element is in the document. This holds for ui-common's `Tooltip`, `IconWithTooltip`, `Form.Item`'s `tooltip`, the selectors' ellipsis and disabled-reason tooltips, and the forks. A test that queried the closed bubble by role reads the described element instead, or hovers first.
- **lab `Tour` is upstream's again** (`@lablup/ui-common/lab`). Lab 0.7.26 rewrote it around a data-driven `steps` prop (`TourStep` is now a type, there is no `useTour`) and checks the popover state before `showPopover()`, which is the fix ui-common's fork carried, so the fork is removed. `TourStepProps`, `TourDismissSource` and `UseTourReturn` are gone; port a tour to `steps`.
- The forks follow Astryx 0.7.26 and lab 0.7.26-canary.g7dfb1fb (re-taken by `scripts/sync-forks.mjs`). The `Drawer` fork leaves out upstream's close-time check for a stranded focus (`trackLayerFocus`, which reads core's shared open-layer records), so a closing drawer returns focus to its opener as before.
- **Dependencies.** Runtime: `lucide-react` ^1.70.0 to ^1.91.0 (it redraws `CircleHelp`, the `Form.Item` tooltip glyph, and `Inbox`) and `intl-messageformat` ^11.2.15 to ^12.2.1 (ui-common's declarations do not reference its types). Development only: Storybook 11.0.5 (`storybook`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/react-vite`, `eslint-plugin-storybook`; `@vueless/storybook-dark-mode` declares Storybook 10 and is allowed 11 in `peerDependencyRules`; the docs' prop tables now come from Storybook's server-side docgen, which reads a component's own props where `react-docgen-typescript` listed some wrong ones, such as `Form`'s instance methods), `playwright` 1.66.0 with the matching CI image and new visual baselines, `jsdom` 31 and `@types/node` 26. The repository's CI runs every job that executes Node on Node 26. `engines` are unchanged.
- **Dependency refresh (development tooling, #210).** It moved no runtime dependency, peer range or Astryx pin, and left the built CSS and type declarations as 0.2.2's (declarations differ only in import quote style). `@stylexjs/stylex` 0.19.2 is the version the library is built and tested against. The repository uses pnpm 12.29.0 (`packageManager`). Development only: `typescript` 6.0, `eslint` and `@eslint/js` 10, `eslint-plugin-react-hooks` 7.1 (with the same two rules as before; its React Compiler rules are not turned on), `vite-plugin-dts` 5, `@testing-library/jest-dom` 8, `vite` 8.4, `vitest` 5.1.2, `typescript-eslint` 8.76, `prettier` 3.10, `sass`, `globals`, `@vitejs/plugin-react` and `@types/react`; for `@lablup/ui-common-cli`, `jscodeshift`, `postcss` and `postcss-selector-parser` within their ranges. Held back: `typescript` 7 (`typescript-eslint` supports below 6.1).

### Fixed

- **`Modal` / `DeleteConfirmModal`: no close while the primary action is
  pending (#202).** While the action's promise is in flight, or
  `isActionLoading` is set, Escape, a
  backdrop click, the header close button and the generated Cancel button no
  longer call `onOpenChange(false)`, and Cancel renders disabled. The header
  close button stays as it is and does nothing while pending.
  `actionButtonProps.isLoading` still only shows the spinner, so a caller
  that lets the user walk away from a long action shows it that way, as
  backend.ai-ui's `BAIModal` does with `okButtonProps.loading`.
  `AlertModal`, which draws its own buttons, does the same while
  `isActionLoading` is set: Escape does nothing and Cancel is disabled.
  Another `clickAction` pending elsewhere in the app keeps the modal blocked
  until that one ends too (React ends entangled transitions together; #204,
  accepted as a known limitation). The fix merged after 0.2.2 was tagged, so
  it ships here, not in 0.2.2.

### Removed

- From `@lablup/ui-common/lab`, because Astryx moved them to core: `InfoTip` (and `InfoTipProps`, `InfoTipSize`), `CommentPin` (`CommentPinParticipant` is now `CommentUser`), `ListInput` and its types, `SelectableCardGroup` (`SelectableCardGroupItem` is gone: a `SelectableCard` with a `value` joins the group, typed `SelectableCardMemberProps`), and `TransferList`, `TransferListSelector`, `transferListVars` and their types. Import them from the root entry or their new subpaths.
- From `@lablup/ui-common/lab`, because lab removed them: the weighted icon family (`SVGIcon`, `WeightedSVGIcon`, `WeightedIconSprite`, `buildWeightedIcon`, `ICON_WEIGHTS`, `iconVars`, `opticalSize`, `variations`, `parseSVGPaths`, `registerWeightProbe`, `weightedIconSymbolId`, the starter icons `starterIcons` and `weightedStarterIcons` with every `*Icon` and `*WeightedIcon`, and their types). Lab's successor is `IconNext` with the Topoicon set; Lucide icons through `@lablup/ui-common` are unaffected.
- `TourStepProps`, `TourDismissSource` and `UseTourReturn` (see the lab `Tour` entry under Changed).

## [0.2.2] - 2026-12-08 (Astryx 0.7.17)

### Fixed

- **A `ChartTooltipSurface` returned from a lab `ChartTooltip` or
  `RadialTooltip` `render` is the only balloon (#199).** Lab's card around it
  (a light popover box) turns transparent, so the tooltip is the dark surface
  alone. The card redefines `--color-background-popover`, `--color-border` and
  `--shadow-med` only when its direct child is a surface; the crosshair labels
  and the surface's content keep the page's values.

## [0.2.1] - 2026-12-07 (Astryx 0.7.17)

### Added

- `ChartTooltipSurface` and `ChartTooltipContent`, from the root entry: the
  dark balloon a chart draws on hover, as a plain box with the same
  background pair, radius, font, padding and secondary text as `Tooltip`, its
  content in the dark media context. `ChartTooltipSurface` takes `title` and
  `items` (or `children`) and knows no chart library; `ChartTooltipContent`
  is a recharts `Tooltip` content element drawn on it, with no recharts
  dependency (#195).

### Changed

- Canaries and PR previews are cut from the last release tag reachable from
  the commit, not from `package.json`: after 0.2.0 they are
  `0.2.1-canary-<UTC time>-<sha>` and `0.2.1-pr-<n>-…`, which sort after 0.2.0
  and before the next release (#189).
- `ui-common upgrade` to a canary or PR preview of that form runs every
  upgrade step its CLI registers above `--from`, including steps keyed to the
  release that will carry them, which the build sorts below (#189). A project
  on such a build runs those steps again when it upgrades past it; the steps
  leave code they already rewrote as it is.

### Fixed

- **`Tooltip`: the bubble is always a dark surface, and its content reads
  on it (#184).** Astryx inverts the bubble with the page (dark on a light
  page, light on a dark one) and leaves the tokens inside it on the page's
  side, so content that reads a token itself came out dark on the dark bubble
  of a light page: a `Code` box on `--color-background-muted`, an `Icon`, a
  ghost `Button`, a `Link` or a `Text`. `@lablup/ui-common/Tooltip` is now a
  same-API wrapper:
  - The bubble is dark on every page. ui-common's default is
    `light-dark(var(--color-background-inverted), var(--color-background-surface))`:
    the inverted surface's light-page value on a light page (as before), and
    on a dark page the surface, a step above the page body (`#211a16` on
    `#180f08` in the Lablup theme, `#262626` on `#1b1b1b` in neutral). It is
    set as the token the bubble reads, not as its `background-color`, and
    the bubble keeps the page's colour scheme, so a theme's
    `components.tooltip` background still wins and its `light-dark()`
    follows the page (`light-dark(rgba(0, 0, 0, 0.85), #424242)` paints
    `#424242` on a dark page). The content gets the page's tokens back.
    The build keeps `light-dark()` as is, as Astryx does.
  - `Tooltip` and `useTooltip().renderTooltip` render the content in
    `MediaTheme mode="dark"`, as Astryx's `Toast` does for its card, open or
    closed, with no measurement: every `light-dark()` token takes its dark
    side, plain text is `--color-on-dark`, and a theme styles tooltip
    content (a code box's `--color-background-muted`, `--color-border`)
    through `onDark`.

  On a dark page the bubble changes from light to dark (in the Lablup theme
  `#fffbf8` to `#211a16`, in neutral `#ffffff` to `#262626`). Plain text in
  it is `--color-on-dark` (`#ffffff` in the Lablup theme, where the bubble's
  own text colour was `#fffbf8`).
  Position, size and the API are unchanged, so no codemod is needed.
  `IconWithTooltip`, `Statistic`, `Form.Item`'s `tooltip`, `Stat`'s
  `deltaTooltip`, a disabled option's reason and the `Selector` /
  `MultiSelector` trigger tooltips use the wrapper. Tooltips Astryx's own
  components open (`IconButton`'s `tooltip`, a truncated label, a disabled
  control's `disabledMessage`, also in the `Switch`, `FileInput` and
  `ComplexSelector` forks) keep Astryx's own bubble.

- **`Modal` / `DeleteConfirmModal`: a rejected `onAction` clears the action
  button's pending state and keeps the modal open.** A promise returned from
  `onAction` already held the button pending until it settled. A rejection
  used to escape the button's transition into React's render, which left the
  button pending and could unmount the subtree. The button now leaves its
  pending state and the rejection is handed back outside the transition as an
  `unhandledrejection`, as antd's `Modal.confirm` does; a caller catches it in
  `onAction` to show the failure. Tests cover the pending state on resolve
  and reject on both components, `isActionLoading`, and the repeated-click
  dedupe (#192).
- **`ConfirmPopover`: a rejected `onAction` is handled the same way.** It
  used to escape the confirm button's transition like `Modal`'s did; now the
  button leaves its pending state, the popover stays open, and the rejection
  surfaces as an `unhandledrejection`, as antd's `Popconfirm` does (#192).

## [0.2.0] - 2026-12-03 (Astryx 0.7.17)

The first plain release of the 0.2 line, and the end of the `0.2.0-alpha.N`
prereleases: from here on a breaking change bumps the minor version and
everything else the patch ([Versioning](CONTRIBUTING.md#versioning)). It is
what was prepared as 0.2.0-alpha.22, which was never published, plus the
changes merged after it (#186, #188). Upgrading from 0.2.0-alpha.21 is
`ui-common upgrade --from 0.2.0-alpha.21`.

Astryx 0.7.11 → 0.7.17 (`@astryxdesign/lab` 0.7.17-canary.g4493a3c). Astryx's
own release notes:
https://github.com/facebook/astryx/releases/tag/v0.7.12,
https://github.com/facebook/astryx/releases/tag/v0.7.13,
https://github.com/facebook/astryx/releases/tag/v0.7.14,
https://github.com/facebook/astryx/releases/tag/v0.7.15,
https://github.com/facebook/astryx/releases/tag/v0.7.16,
https://github.com/facebook/astryx/releases/tag/v0.7.17
(`Theme` keeps a runtime theme's CSS while any `Theme` uses it, disabled
`Button`s keep their Tab stop, `Item` / `ListItem` swipe actions through
`createSwipe`, palette seeds for `defineTheme`, row and column windowing and
infinite loading for `Table`, `entryErrorBehavior` on the date, time and
number inputs, chat corners that follow the container radius, text inside a
`Theme` on the theme's body size and leading, semibold field labels).
`ui-common upgrade --from 0.2.0-alpha.21` runs Astryx's two codemods for the
span, `migrate-item-swipe-actions-to-swipe` and `preserve-chat-radius` (both
0.7.17), and moves the lab pin and its core override. No export or subpath is
removed. **Breaking:** rendering and behaviour defaults change (see Changed),
and consumers set the `@astryxdesign/lab` core override to `0.7.17`.

### Added

- New root names: `createSwipe`, `Swipe`, `SwipeAction`,
  `CreateSwipeOptions`, `createReorderable`, `Reorderable`,
  `ReorderableOptions`, `ReorderMove`, `useTableRowsVirtualization`,
  `useTableColumnsVirtualization`, `useTableInfiniteScroll` and their
  `Use…Config` types, `TableVirtualizationCapability`,
  `TablePluginRenderState`, `TableRenderContext`, `TableRowContext`,
  `StyleBlock`, `EntryErrorBehavior`, `DateInputEntryError`,
  `NumberInputEntryError`, `TimeInputEntryError`, `BaseTypeaheadMenu`,
  `BaseTypeaheadHandle`, `BaseTypeaheadDialogMenuInfo` and
  `BaseTypeaheadListboxMenuInfo`. New mirrored subpaths: `Swipe` and
  `palette` (`themePalette` and the tonal palette generator, for
  `defineTheme({ palette })`). The eight `internal/*` subpaths core adds
  (`internal/{reorder,scroll-anchoring,page-scroller,line-clamp,virtualization,committed-ref,clipboard-copy,shared-context}`)
  are not mirrored (`exports.exclude.json`), as `internal/touch` is not:
  Astryx reserves them for its own packages, outside its public API. New in
  `@lablup/ui-common/lab`: `MediaPlayer`,
  `MediaPlayerElement`, `AudioPlayer`, `VideoPlayer`, the media controls
  (`MediaPlayButton`, `MediaSeekButton`, `MediaTimeSlider`, `MediaTime`,
  `MediaVolume`, `MediaPlaybackRate`, `MediaCaptionsButton`,
  `MediaFullscreenButton`), `useMediaPlayer`, `useMediaPlaybackTime`,
  `ChatVirtualizer`, `DialogHeroHeader`, `LineClamp`, `TabBar`, `TabBarItem`,
  `TabBarMoreList`, the weighted icons (`WeightedSVGIcon`,
  `WeightedIconSprite`, `buildWeightedIcon`, `ICON_WEIGHTS` and the starter
  icons) and their types. No subpath was removed.
- **`PasswordInput`** (`@lablup/ui-common/PasswordInput`): a password
  field with a show/hide toggle, for `Form.Item`.
  It takes `TextInput`'s props, minus `type`, `hasSpellCheck`,
  `hasAutoCorrect` and `autoCapitalize`, which it owns. A ghost icon button
  sits inside the field's trailing edge, in the secondary text colour, with
  no seam: the field keeps Astryx's border, focus and status styling, and
  reserves the toggle's room so a long password never runs under it. It
  works on its own, in a `Form.Item` (a `hasFeedback` icon moves to the
  toggle's start), in an Astryx `InputGroup`, at every size, and shrinks in a
  flex row. Pressing it switches between masked and plain text without
  taking focus from the field (the touch keyboard stays up), and Enter on it
  (keydown, keypress or keyup) does not reach the surrounding form. Its name
  is "Show password" / "Hide password"
  (`uic.PasswordInput.showPassword` / `hidePassword`, translated in every
  locale; `showPasswordLabel` / `hidePasswordLabel` override them).
  Spellcheck, autocorrect and autocapitalize are off, Edge's own reveal
  button is hidden, and the password is kept out of the input's `value`
  attribute. The reveal state is uncontrolled (`defaultIsRevealed`) or
  controlled (`isRevealed`, `onRevealedChange`). The password is masked
  again, and `onRevealedChange(false)` reports it, when the field is
  disabled (a form that disables its fields while it submits hides it),
  when its form submits, and when the page comes back from the
  back/forward cache. A field disabled when it mounts starts masked, and
  an uncontrolled one stays masked once enabled again.
- **`MultiSelector`: `showSelectedOptionsTooltip` lists the selection on the trigger
  (#159).** Selections past what the trigger shows collapse into `+N`, and
  long labels are cut off, so the user had to open the listbox to see what is
  selected. With `showSelectedOptionsTooltip`, hovering or focusing the trigger shows every
  selected label, comma-separated, in a `Tooltip`. Labels come from
  `options`, sections included, and a value with no option shows as itself;
  controlled and uncontrolled values both work. The tooltip stays shut while
  the listbox is open (`onOpenChange` is still called), and there is none
  while nothing is selected, while the control is disabled (its
  `disabledMessage` keeps the trigger) or with `renderTrigger`. A `ref` still
  reaches the trigger. Off by default, so existing call sites render as
  before. `showSelectedOptionsTooltip={{ content: (items) => … }}` renders `content(items)`
  instead of the joined labels, where `items` is the selection as
  `formatValue` receives it (`MultiSelectorSelectedItem[]`: `{ value, label }`,
  in selection order), so options that share a label ("Sessions" in two
  sections) can read apart in the tooltip as they do on the trigger.
  `content` is never called while nothing is selected or the trigger is
  disabled.
- **`Selector`: `showTooltipOnEllipsis` reads a truncated value on the
  trigger (#174).** The single-select trigger cuts a long label off with an
  ellipsis, with no way to read it whole. With `showTooltipOnEllipsis`,
  hovering or focusing the trigger shows the selected option's whole label in
  a `Tooltip`, from `options` (sections included), and only while the trigger
  actually clips it: a label that fits adds no tooltip. There is none while
  nothing is selected, while the control is disabled (its `disabledMessage`
  keeps the trigger), while the listbox is open, or with `renderValue`, whose
  content the caller draws, as `MultiSelector` drops it under `renderTrigger`;
  `onOpenChange` is still called. The tooltip's id joins the trigger's `aria-describedby` beside
  the caller's. Off by default, so existing call sites render as before. The
  tooltip follows the trigger's own disabled and open state exactly as
  `MultiSelector`'s `showSelectedOptionsTooltip` does, through one shared
  implementation.
- **`DataGrid`: `selection.isSelectAllHidden` hides the header select-all
  checkbox.** The selection column's header cell then has no checkbox but
  keeps a visually hidden accessible name ("Selection",
  `uic.DataGrid.selectionColumn`, overridable with `selectionColumnLabel`);
  the column keeps its width, so the rows stay aligned, and the row
  checkboxes are unchanged. Off by default, so existing call sites render as
  before.

- `LazyDataGridSettingsModal`, `LazyDataGridExportModal`,
  `useDataGridSettingsModal()`, `useDataGridExportModal()`,
  `preloadDataGridSettingsModal()` and `preloadDataGridExportModal()` in
  `@lablup/ui-common/components/DataGrid` and the root, with the types
  `DataGridModalTrigger` and `DataGridModalTriggerProps`: DataGrid's dialogs,
  loaded on first open, for a trigger outside the grid (#188). Each `Lazy*`
  dialog takes exactly its eager dialog's props, renders nothing until first
  opened and stays mounted after that. A failed load calls
  `onOpenChange(false)` once and the next open (`isOpen` false, then true)
  loads again, also when the load failed with no dialog mounted (a prefetch,
  or a dialog that unmounted while it loaded); a parent that keeps `isOpen`
  true does not retry in a loop. Errors other than a failed load reach the
  consumer's boundary. The hook returns `isOpen`, `open()` (never toggles),
  `close()`, `triggerProps` (`isLoading`, `onClick`, `onPointerEnter`,
  `onFocus` for `Button` / `IconButton`; hover and focus only prefetch) and
  `modalProps` (`isOpen`, `onOpenChange`). They share the one load
  DataGrid's own triggers use, and the module that holds them imports neither
  dialog statically. A dialog whose module is already loaded (prefetched on
  hover or focus, or opened before) renders directly in the click's render,
  without suspending, so React's Suspense reveal delay (~300 ms) no longer
  applies; DataGrid's own triggers get the same.

- `loadUiCommonMessages(locale)` and `resolveUiCommonLocale(locale)` in
  `@lablup/ui-common/i18n-catalog` (#186). The loader imports one locale's
  catalog on demand, each translation being a module of its own, and resolves
  to the `MessagesByLocale` Astryx's `InternationalizationProvider` takes,
  keyed by the requested locale and by the one it resolved to. A locale is
  matched ignoring case and `_`, then by its parents, then by language and
  script (`ko` → `ko-KR`, `pt` → `pt-BR`, `zh-Hant` → `zh-TW`); a locale
  ui-common does not translate resolves to English. `uiCommonMessages` still
  holds every locale and still bundles all of them: an application that shows
  one locale at a time ships about a twentieth of it with the loader.

### Changed

- **Astryx 0.7.12 to 0.7.17** (see the heading above for the notes). What a
  consumer can see:
  - **A disabled `Button` or `IconButton` keeps its Tab stop** (0.7.12): it
    no longer renders the native `disabled` attribute, exposes
    `aria-disabled="true"`, and ignores clicks, Enter and Space.
    `toBeDisabled()` on one becomes `toHaveAttribute('aria-disabled', 'true')`.
    The buttons of `AlertModal`, `ConfirmPopover`, `DeleteConfirmModal`,
    `PasswordInput`'s toggle and the `DateTimeRangeInput` / `TimeRangeInput`
    confirm and preset buttons follow. `Modal`'s first focus never lands on
    such a disabled control, where Enter and Space do nothing; Tab still
    reaches it. When the `[data-autofocus]` control is disabled, the dialog
    surface takes focus, not another control, which could be the
    destructive one. Without a `[data-autofocus]` control, a disabled
    control is skipped for the next enabled one, as Astryx's `Popover`
    does, and with no enabled control at all the surface takes focus too,
    where a modal with no control left focus on the page. The surface is
    focusable only until focus leaves it, and draws Astryx's focus ring for
    keyboard focus, as Astryx's own dialog does. An `AlertModal` opened
    with `isCancelDisabled` therefore focuses its surface, where it focused
    the action, and so does one with `isActionLoading` as well, where it
    focused the busy action.
  - **Text inside a `Theme` that sets no size or line height takes the
    theme's body size and leading** (`--text-body-size`, 14px by default, and
    `--text-body-leading`), not the browser's 16px and the reset's 1.5
    (0.7.17). Core parts that set a text role's size set its leading too, so
    table rows, for one, are shorter. To keep the old text, set a
    `font-size` / `line-height` on your container inside the `Theme`, or the
    two tokens in your theme.
  - **Field labels use the semibold weight**, `CheckboxInput` and `Switch`
    labels too (0.7.17). A font with no medium face (Arial, Helvetica,
    Liberation Sans) draws them bold.
  - **Chat corners follow the container radius:** `--radius-chat` defaults to
    `var(--radius-container)`, not 28px (0.7.17). The neutral theme, and so
    the Lablup theme, still set 28px. `preserve-chat-radius` adds
    `--radius-chat: 28px` to a consumer's own `defineTheme` call, so its chat
    corners stay as they were.
  - **`Item` and `ListItem` take swipe actions from one prop, `swipe`**, made
    by `createSwipe({ leading, trailing, swipeBehavior })` (root or
    `@lablup/ui-common/Swipe`); each action has an `id`, and `onActivate`
    receives `{ id, itemKey }` (0.7.17). `swipeActions` and `swipeBehavior`
    are deprecated: `migrate-item-swipe-actions-to-swipe` rewrites them.
  - A data-driven `Table`'s column headings follow its `textOverflow`: under
    the default `wrap`, a long heading wraps instead of ending in an ellipsis
    (0.7.17).
  - `Dialog` (so `Modal`), `Popover` and `DropdownMenu` move focus as they
    close only when the close would strand it, and then along a fallback
    chain (the opener, the trigger, …, the page's `main`) instead of to the
    page body; a `DropdownMenu` no longer focuses its trigger at close when
    focus never entered the menu (0.7.17).
  - A `Theme` in `system` mode follows the page root's `color-scheme`, and
    Astryx's stylesheet and built themes set no scheme on the page root: the
    Lablup theme's `theme.css` no longer writes
    `:root { color-scheme: light dark; }`. An app that loads `reset.css`
    follows the device as before; one that does not, and names no scheme,
    stays light (0.7.17).
- **pnpm 11 consumers decide `esbuild`'s build:** `@astryxdesign/cli` 0.7.17,
  which `@lablup/ui-common-cli` depends on, brings `esbuild`, whose
  postinstall pnpm 11 stops the install for (`ERR_PNPM_IGNORED_BUILDS`) until
  `allowBuilds` allows or declines it. It checks that the binary from
  esbuild's platform package is in place, and fetches the binary itself only
  when that optional package was not installed, so `esbuild: false` is
  enough unless the project installs without optional dependencies; a
  project that already allows it needs nothing. `ui-common adopt` and the
  0.1 → 0.2 step of `ui-common upgrade` decline it with the Astryx packages
  when the project does not decide it yet; an upgrade from an earlier 0.2
  prerelease does not add it. The README's `allowBuilds` blocks and the
  install fixture list it.
- The forks follow Astryx 0.7.17 and lab 0.7.17-canary.g4493a3c (re-taken by
  a three-way merge, `sync-forks --accept`): `ComplexSelector` takes
  `disabledMessage`, a tooltip with the reason a disabled selector is
  disabled, which also describes its trigger (0.7.14), and throws in
  development when `children` is not a function; `Drawer` returns focus to its
  opener when it is removed while open (0.7.12); `FileInput`'s dropzone
  defaults `statusVariant` to `detached`; `Switch`'s wrapper has no size of
  its own; lab `Tour`'s callout is a non-modal layer anchored to the
  highlight, not a `Popover`, so its target can be any element; without a
  backdrop, a press on the page or the target leaves the tour running, where
  it ended the tour with `onDismiss("close")`, and Escape ends it with
  `onDismiss("escape")`, where it reported `"close"`;
  `Stat` is lab's file unchanged. `Drawer` and `Tour` return focus through
  `src/forks/focusReturn.ts`, upstream's `prepareFocusReturnOnRemoval`
  without its focus-ring rule, which reads core's private
  interaction-modality state: the returned focus takes the browser's own
  ring.
- The `ui-common` agent skill (`ui-common init --user`) carries Astryx's
  reworded workflow step, with its prop naming (`label`, `is` / `has`
  booleans, `value` and `onChange`), and says that the form controls take
  `disabled`, not `isDisabled`.

- `DataGrid` imports `DataGridSettingsModal` and `DataGridExportModal` on
  first open, not with the grid (#186). The settings dialog is the only user
  of dnd-kit, so a grid that is never configured or exported no longer ships
  either dialog or dnd-kit. Each trigger starts the load on pointer-enter and
  focus; a dialog stays mounted once opened, so closing and reopening behave
  as before; a dialog whose module fails to load closes again and loads anew
  on the next open. A click that waits for the module longer than 150 ms
  puts its trigger in `IconButton`'s `isLoading` state (spinner, `aria-busy`,
  further clicks ignored) until the dialog opens or the load fails; hover and
  focus prefetch never do. Both dialogs are still exported from
  `@lablup/ui-common/components/DataGrid` and the root; importing them there
  still loads them eagerly. No prop changes.
- The translation modules the JS imports (`uiCommonMessages`, and now
  `loadUiCommonMessages`) leave out each entry's translator `description`,
  which nothing reads at run time: one locale's module drops from 19.7 to
  9.1 KB (#186). The sources and the shipped
  `ui-common-locales/<locale>.json` files keep it.

### Fixed

- **`Theme` keeps a runtime theme's CSS while any `Theme` still uses it**
  (Astryx 0.7.12, facebook/astryx#10178). `@lablup/ui-common/theme`
  re-exports Astryx's `Theme`. On 0.7.11 the first `<Theme>` that used a
  runtime (not built) theme injected its `<style>` tags and removed them when
  its `theme` prop changed or it unmounted, even while other `<Theme>`s still
  used that theme name, which then lost their component overrides and prose
  defaults. A built theme, which imports its CSS as a file, was not affected.
- `ui-common sync-astryx --lab` records the lab canary the bump moved from in
  `upstream.json`; it read the pin after moving it, so `from` and `to` were
  the same. `gen:exports` accepts one Astryx name dropped by two excluded
  subpaths whose replacements re-export it unchanged (`DateInputEntryError`,
  from `DateInput` and `DateTimeInput`): the root barrel exports it once.
- **`BoardItemTitle`: a long title no longer overflows a narrow row.** The
  title group did not shrink (`flex-shrink: 0`), so it stayed as wide as its
  text: a title wider than the item spilled past its edge and was clipped,
  and a heading's `maxLines` never got to ellipsize. The title group now
  shrinks to the row, so the title wraps at word boundaries (or ellipsizes
  with `maxLines`); the end-content group keeps its width.
- **`DateTimeRangeInput`: the hour and minute columns fill the calendar's
  height.** They were fixed at 224px (antd's column height), shorter than the
  two-month calendar beside them, so they cut the list short and needed
  scrolling with room to spare. They now stretch to the height of the
  calendar row, 224px at the least, and scroll only past that.
  `TimeRangeInput`, with no calendar, keeps its 224px columns.
- **`DateTimeRangeInput`: the popover is no longer cut off on a narrow
  screen.** The panel ran past the viewport's edge. The popover is now no
  wider than the viewport. The panel keeps its minimum width (its
  content's), so on a narrower screen it scrolls sideways inside the
  popover instead of being cut off. The popover stays as tall as the panel
  and never scrolls down.
- **`DataGrid`'s bottom bar wraps in a narrow container** (#129). The range
  text, the pager and the settings / export buttons sat on one row that never
  wrapped, so in a narrow card that clips its content the page buttons and the
  page-size selector were cut off. The bar now wraps, end-aligned as before:
  the range text takes its own line first, and the pager's own row (page-size
  selector, page buttons) wraps next. The pager gets the
  `uic-data-grid__pagination` class, merged with a `pagination.className`.

## [0.2.0-alpha.21]

Astryx 0.7.3 → 0.7.11 (`@astryxdesign/lab` 0.7.11-canary.d810271). Astryx's
own release notes:
https://github.com/facebook/astryx/releases/tag/v0.7.4,
https://github.com/facebook/astryx/releases/tag/v0.7.5,
https://github.com/facebook/astryx/releases/tag/v0.7.6,
https://github.com/facebook/astryx/releases/tag/v0.7.7,
https://github.com/facebook/astryx/releases/tag/v0.7.8,
https://github.com/facebook/astryx/releases/tag/v0.7.9,
https://github.com/facebook/astryx/releases/tag/v0.7.10,
https://github.com/facebook/astryx/releases/tag/v0.7.11
(`InfoTip` promoted to core, `CodeBlock` languages, stacking bottom sheets,
`Popover` `presentation`, touch presentations for `Switch` and
`SegmentedControl`, no backdrop blur behind modals, derived status colour
roles; touch sheets for `Tokenizer` and `PowerSearch`, `usePanGesture`,
`useSnapPaging`). `ui-common upgrade --from 0.2.0-alpha.20` runs Astryx's two
codemods for the span, `migrate-codeblock-tokenizer-to-language` (0.7.5) and
`promote-tokenizer-presentation` (0.7.8), and moves the lab pin and its core
override. **Breaking:** Astryx 0.7.8 removes the lab `MobileTokenizer` and
`MobilePowerSearch` (see Removed), and consumers set the `@astryxdesign/lab`
core override to `0.7.11`.

### Added

- New root names: `InfoTip`, `InfoTipProps`, `InfoTipSize`,
  `AnimatedLayout`, `useAnimatedLayout`, `UseAnimatedLayoutOptions`,
  `createCodeLanguage`, `CodeLanguage`, `CodeLanguageToken`,
  `CodeLanguageTokenize`, `CreateCodeLanguageOptions`, `compactDefinition`,
  `CompactDefinition`, `DEFAULT_COMPACT_DEFINITION`, `AutoCapitalize`,
  `EnterKeyHint`, `InputMode`, `FieldStatusPlacement`, `IconEntry`,
  `IconRequest`, `IconVariant`, `IconVariantMap`, `MotionCharacter`,
  `ThemeMotionConfig`, `ThemeMotionKnobs`, `PopoverPresentation`,
  `SearchContext` and `UseAnnounceOptions`. New mirrored subpaths: `InfoTip`
  and `CodeBlock/languages/{dockerfile,graphql,java,lua,objective-c,powershell,ruby,thrift,toml}`.
  From Astryx 0.7.8 to 0.7.11, new root names `createAnimator`,
  `useAnimator`, `Animator`, `AnimatorAnimateOptions`, `AnimatorChannel`,
  `AnimatorDecayVelocity`, `AnimatorHandle`, `AnimatorSnapshot`,
  `AnimatorValues`, `createPanGesture`, `usePanGesture`, `PanGesture`,
  `PanGestureEvent`, `PanGestureOptions`, `PanGestureState`,
  `createDragToSnapPoints`, `useDragToSnapPoints`, `DragToSnapPoints`,
  `DragToSnapPointsOptions`, `UseDragToSnapPointsResult`, `useSnapPaging`,
  `SnapPaging`, `SnapPagingOptions`, `CalendarSystem`, `ComponentIconMap`,
  `ComponentIconRequest`, `ComponentIconSlotMap`, `ComponentIconSlotName`,
  `ComponentIconStaticMap`, `ComponentIconValue`, `PowerSearchPresentation`
  and `TokenizerPresentation`, and the subpath `SnapPaging`. New in
  `@lablup/ui-common/lab`: `CircleCheckIndicator`, `NavigationScreen`,
  `NavigationStack`, `PageControl`, `SelectableCardGroup`,
  `SelectableCardGroupItem`, `useNavigationStack`, `useRefreshControl`,
  `REFRESH_REVEAL_VAR` and their props types. `lab`'s `InfoTip` is now Astryx's deprecated
  re-export of core's and leaves lab in Astryx's next minor: import it from
  `@lablup/ui-common/InfoTip` or the root.
- `SegmentedControl` / `SegmentedControlItem` are Astryx's again under
  ui-common's `Form.Item` wrapper: the fork that merged a caller's
  `aria-describedby` is deleted, since Astryx keeps it since 0.7.5.

- **An option can say why it is disabled** (#106). `Selector` and
  `MultiSelector` option data take `disabled: boolean | { reason: string }`,
  `PagedSelectorOption` takes `isDisabled: boolean | { reason: string }`. The
  object form disables the option, and hovering anywhere on its row, padding
  and check mark included, shows the reason in a tooltip (#122), as does a tap
  on touch. The reason is part of the option's accessible name, and
  the row draws nothing extra: a caller's `renderOption` is kept as is. The
  `SelectorOptionData` / `MultiSelectorOptionData` types (and their section
  and option-type unions) are widened to match; `renderOption` and
  `renderValue` still receive a boolean `disabled`.
- **`Board` draws an item's title row and description.** `BoardItem` takes `title`
  and `description`, each a string or a node: a string title renders as a
  level-5 heading, a string description as text, a node (a `BoardItemTitle`
  with a tooltip and actions, say) as is. The drag handle sits in the inline
  padding on the title row's first line, where it stays when the title wraps
  or grows; without a title there is no header row and the description takes
  the whole item. `itemPadding` sets every item's padding, a number (px) or
  a CSS length for every side or one per side (default `--spacing-5` top
  and bottom, `--spacing-8` left and right); the CSS knobs behind it are
  `--board-item-padding-top` / `-right` / `-bottom` / `-left`.
- **Lab `Stat` explains its delta** (#110). `deltaTooltip` takes a node,
  shown in a tooltip anchored to the delta on hover, keyboard focus and tap;
  the delta becomes focusable and is described by it, and `media` stays
  outside it, so a sparkline keeps its own tooltip. A consumer no longer
  wraps the whole `Stat` in a `Tooltip`. `@lablup/ui-common/lab` now exports
  ui-common's copy of `Stat` (a fork, `src/forks/Stat`) in place of lab's,
  with the same names; without `deltaTooltip` it renders lab's markup.
- **A `BoardItemTitle` inside an untitled `Board` item's description renders
  in the item's header row** (#108), with the same layout and drag-handle
  alignment as a `title` node, so content that draws its own title row needs
  no `title` and no placeholder. Only the first one moves; `inline` keeps a
  `BoardItemTitle` in the body (a second section title, say). An item with
  neither a `title` nor such a title still has no header row. The row stays
  in its item when the item moves or resizes, and the board does not put it
  in the items it reports.
- **`useIsInBoardItem()`**, true inside a `Board` item's description, so
  content can drop its own inset when the board pads it.

- **`Selector`**: `onOpenChange(isOpen)`, as `MultiSelector` takes it, called
  whenever the panel opens or closes, however it happened (the trigger, the
  keyboard, a light dismiss, Escape, choosing an option). Astryx's `Selector`
  has no such prop; the `Form.Item` wrapper follows the trigger's
  `aria-expanded`, so no fork of Astryx's component is needed.
- **`DateTimeRangeInput`**: a start and an end, each a date and (with
  `showTime`) a time to the minute, modeled on Ant Design's `RangePicker`.
  Astryx's `DateRangeInput` picks dates only and `DateTimeInput` one date and
  time. The value is `{ start, end } | null` of local `YYYY-MM-DDTHH:MM`
  strings (Astryx's `ISODateTimeString`). The box holds one part per end
  (`2026-11-05 09:00 → 2026-11-06 14:00`); clicking a part opens the popover
  on that end and underlines it. The popover holds optional `presets`,
  Astryx's range `Calendar` over two months and, with `showTime`, hour and
  minute columns and a confirm button: a day click sets the end being edited
  (the start at 00:00, the end at 23:59 or now on today), confirm moves from
  the start to the end and then commits both; without `showTime` the second
  day click commits. As in antd, the parts show the draft while the popover
  is open, the time columns are fixed-height and scroll on their own with the
  selected value at the top, and hours and minutes the bounds rule out are
  greyed and cannot be picked (a new hour moves the minute to the nearest
  allowed one). With `showTime` a picked start stays a single day until
  confirm (no hover preview yet), an end that still fits a moved start is
  kept, and an end's time can be picked before its day (on the start's day).
  Days after `max`, before the start and beyond
  `maxDuration` (milliseconds) from it are disabled, and a draft that is not
  after its start, ends after `max` or is too long keeps confirm disabled, so
  `onChange` never reports it. A preset commits at once and is passed to
  `onChange`; one longer than `maxDuration` is disabled (`min` / `max` are
  not checked, as a relative preset ends at its own now); one marked
  `isRelative` shows its label in an `isCompactLabel`
  box. Sizes `sm` and `md`. It sits in a `Form.Item` like the form-control
  wrappers (value, id, `disabled`, border status, label), or stands alone
  named by `aria-label`. Exported from the root and
  `@lablup/ui-common/components/DateTimeRangeInput`, with
  `DateTimeRangeInputProps`, `DateTimeRangeInputValue`,
  `DateTimeRangeInputPreset` and `DateTimeRangeInputSize`.
- **`TimeRangeInput`**: `DateTimeRangeInput`'s time-only sibling, modeled on
  Ant Design's `TimePicker.RangePicker`. The value is `{ start, end } | null`
  of local `HH:MM` strings (Astryx's `ISOTimeString`); the same box with one
  part per end (`09:00 → 18:00`), hour and minute columns and a confirm
  button that moves from the start to the end, then commits both. The end
  must be after the start: earlier times are greyed while it is edited.
  `hourFormat="12h"` shows `9:00 AM` and adds an AM / PM column (antd's
  `use12Hours`). As in antd, the panel sits under the end part while the end
  is edited. Same `Form.Item` contract, sizes and clear button. Exported
  from the root, with
  `TimeRangeInputProps`, `TimeRangeInputValue` and `TimeRangeInputSize`.
- Catalog keys `uic.DateTimeRangeInput.startPlaceholder`, `.endPlaceholder`,
  `.dialogLabel`, `.presets`, `.startTime`, `.endTime`, `.hour` and
  `.minute`, and `uic.TimeRangeInput.dialogLabel` and `.period`, translated
  in every shipped locale.

### Changed

- **`ComplexSelector`'s trigger is a `combobox`, not a `button`** (Astryx
  0.7.6), so `PagedSelector`'s is too. Tests that find it with
  `getByRole('button')` should use `getByRole('combobox')`; inside an open
  `PagedSelector` the search input is a combobox as well.
- **A disabled `TextInput`, `TextArea` or `NumberInput` keeps its Tab stop**
  (Astryx 0.7.5): it is `aria-disabled="true"`, not natively disabled, as the
  other controls became in 0.2.0-alpha.20. `toBeDisabled()` on one becomes
  `toHaveAttribute('aria-disabled', 'true')` (so does `UncontrolledInput`'s).
- **Status colours:** Astryx 0.7.5 derives the text, icon and border roles of
  each status (`--color-text-success`, `--color-icon-error`,
  `--color-border-warning`, …) from the theme's status fills, and the Lablup
  theme, rebuilt, now declares them. Status text, icons and borders take the
  derived shades.
- `Dialog` (so `Modal`), the `Drawer` scrim and `CommandPalette` no longer
  blur the page behind them, and close on a backdrop press only when the press
  starts and ends on the backdrop (Astryx 0.7.7).
- The forks follow Astryx 0.7.7 (re-taken by a three-way merge,
  `sync-forks --accept`): `ComplexSelector` (status info-tip with
  `statusVariant="tooltip"`, the combobox trigger), `Drawer` (`overflow: clip`,
  the backdrop-press rule, no blur), `FileInput` (all rejected files in one
  message, `FormLayout` required default, busy announcement), `Switch`,
  `Tour` and `Stat`. What they leave out of upstream, because it runs on
  core's private modules, is written in each fork's header: `Switch` leaves
  out 0.7.7's touch presentation (the iOS-style lift, drag-to-flip and the
  44 px hit area) and its touch-only CSS with it, so under a coarse pointer it
  slides on CSS transitions as under a mouse, leaves horizontal pans to the
  page, and keeps a 24 × 24 px minimum target, as in 0.2.0-alpha.20; a modal
  `Drawer` does not host Astryx's toast viewport or speak `useAnnounce` from
  inside itself; a busy `ComplexSelector` / `FileInput` announces through the
  page's live region, which a native modal `<dialog>` inerts.
- **A press inside a `Drawer` no longer bubbles to React handlers around
  where the drawer is written** (Astryx 0.7.7's layer click boundary). Its
  `<dialog>` stops the React propagation of 21 mouse, pointer and touch
  events (`onClick`, `onPointerDown`, `onMouseDown`, `onTouchStart`, …) after
  the drawer's own handlers ran; native `document` / `window` listeners still
  receive them. A parent's React `onClick` / `onPointerDown` that relied on
  portal bubbling (a click-outside dismisser, an analytics handler, dnd-kit
  listeners on an ancestor) stops firing for presses in the drawer: listen on
  the drawer's content, or natively on `document`.
- **Astryx's live regions stay reachable while a ui-common `Modal` is open.**
  The modal stack no longer inerts `[data-astryx-live-region]`, so
  `useAnnounce` messages (a busy field's "Loading" among them) made inside a
  `Modal` are spoken.
- **`PagedSelector` announces a load once.** While `isLoading`, its own
  polite region stays quiet: the field's busy announcement says "Loading".
- **A disabled field commits nothing and is not validated.** Disabled text
  fields keep their Tab stop since Astryx 0.7.5, so they blur:
  `UncontrolledInput` no longer calls `onCommit` from a disabled field,
  `Form.Item`'s `validateTrigger` (`onBlur`) skips a disabled control (its own
  `disabled` or `<Form disabled>`), and a `PagedSelector` panel left open
  after the field is disabled commits nothing, as Astryx's `ComplexSelector`
  guards its commit helper (0.7.6).
- The `internal/touch` and `internal/touch-sheet` subpaths Astryx core 0.7.7
  exports for its own packages are not mirrored (`exports.exclude.json`):
  Astryx keeps them outside its public API.

- **`BoardItemTitle` is a `Board` item's `title` node**, no longer a
  self-padded, sticky row: the board pads and places it.
- **`CommandPalette` sits at a fixed offset from the top of the viewport**
  (15dvh) instead of centred, so its input no longer moves while the result
  list shrinks or grows as the user types; the surface grows and shrinks
  downward only. Its `maxHeight` (Astryx's default 480px, or the one passed)
  is capped by the viewport left below the offset. `@lablup/ui-common/CommandPalette`
  and the root barrel now export ui-common's wrapper in place of Astryx's
  `CommandPalette`, with the same API and names; the inline preview
  (`isInline`) is unchanged. This changes where an open palette renders.
- **The component and template docs pass Astryx's integration doc checks**
  (#90). Astryx 0.7.2+ warned on 39 of them and turns the warnings into
  failures in its next minor. Each component doc's `category` is now one of
  Astryx's (`Form Controls`, `Content`, `Feedback & Status`, `Table & List`,
  `Container`, `Data Visualization`, `Overlay`, …) instead of ui-common's own
  `Inputs`, `Input`, `Data Display`, `Feedback` and `Media`, so
  `ui-common component <Name> --json` reports the new value. Page templates
  drop `componentsUsed`, a block-only field: `ui-common build` and `search`
  read a page's components from its source instead (same ranking). Block
  templates set `aspectRatio`. `pnpm run check:integration` (and `verify`)
  now fails on any Astryx doc warning, not only on errors.

- **`Board` keeps adding columns past 6 on very wide boards.**
  `DEFAULT_BOARD_COLUMN_BREAKPOINTS` stopped at 6 columns from 2100px, so a
  wider board only stretched its cells. It now adds two columns for every
  600px, so a cell stays about 300px wide: 8 columns from 2400px, 10 from
  3000px and 12 from 3600px. Boards narrower than 2400px render as before.
  **Breaking for a board 2400px or wider:** it lays out on more
  columns. Items without a `columnOffset` for the new count are packed in
  order, and one that moves there gets an offset for it in `onItemsChange`.
  Pass `columnBreakpoints` to keep 6 as the limit.

- **Astryx 0.7.8 to 0.7.11** (see the heading above for the notes). What a
  consumer can see:
  - `Tokenizer` and `PowerSearch` take `presentation` (`'popover'`,
    `'bottom-sheet'` or `'adaptive'`, the default `'adaptive'`), stable and
    typed `TokenizerPresentation` and `PowerSearchPresentation`. On a compact
    coarse-pointer screen (a phone) the default now opens a bottom sheet
    where it opened the popover; pass `presentation="popover"` to keep that.
    The 0.7.7 spelling `experimental={{ presentation }}` on `Tokenizer` is no
    longer read: `ui-common upgrade` rewrites it (`promote-tokenizer-presentation`)
    and leaves a `TODO(ui-common-upgrade)` where it cannot prove the rewrite,
    for example a Tokenizer that spreads props.
  - `Calendar` weekday headers show abbreviated names where all seven fit in
    four characters: English reads `Sun Mon Tue`, not `Su Mo Tu` (and the
    date popovers that render `Calendar` follow). A test that reads the
    headers needs the new text.
  - `Banner` puts `role="alert"` on its title and description, not on the
    whole banner, so `NotificationStack` marks an error or warning notice
    there; other roles stay on the banner. A test that finds the alert as the
    notice's direct child looks one level down.
  - `CheckboxInput` and `Switch` no longer announce a required state from a
    form default (`FormLayout defaultOptionality="required"`): an unchecked box
    or an off switch is an answer. Only their own `isRequired` sets
    `aria-required`, and with it the native `required`. A `Form.Item` with a
    required rule around a `CheckboxInput` therefore no longer carries
    `aria-required` on the control; set `isRequired` on it where the
    announcement matters.
  - A labelled `Icon` is exposed as an image with its `label`; drop the label
    when a parent already names the icon. A press's release fades on the
    theme's exit motion tokens, and a finger gets larger hit areas for
    buttons, checkboxes, radios, switches and list rows.
  - The forks follow: `ComplexSelector` returns focus to its trigger only when
    it would otherwise be lost and puts a status icon where the chevron was,
    `FileInput` shows the no-drop cursor while disabled, `Drawer`'s backdrop
    press leaves a menu open above it to that menu, `Stat` and `Tour` are
    upstream's files unchanged. The `Drawer` fork leaves out upstream's touch
    entrance input hold (module state in core's `inputHold`), so a tap during
    the slide-in reaches the drawer as before.
- **Dependency refresh (development tooling and patch levels).** No
  React or StyleX peer range moved, and the `@astryxdesign/lab` peer is the
  exact canary `0.7.11-canary.d810271`. Runtime
  dependencies: `lucide-react` ^1.18.0 to ^1.70.0 and `intl-messageformat`
  ^11.2.9 to ^11.2.15 (still 11.x). `@stylexjs/stylex` 0.19.1 is the version
  the library is built and tested against. Development only: `vitest` 5,
  `globals` 17, Storybook 10.6.6, `vite` 8.3, `typescript-eslint` 8.72,
  `prettier` 3.9, `sass`, `react` and `react-dom` 19.3.1 and the matching
  `@types`. The development tooling needs Node 22 or later (`vitest` 5);
  the published packages still run on Node 20. Held back: `typescript` 7, `eslint` 10,
  `jsdom` 31, `vite-plugin-dts` 5, `@testing-library/jest-dom` 7,
  `@types/node` 26 and `intl-messageformat` 12 (it needs TypeScript 5.4 in
  the consumer).

### Removed

- **`MobileTokenizer`, `MobileTokenizerProps`, `MobileTokenizerChange`,
  `MobilePowerSearch` and `MobilePowerSearchProps` from
  `@lablup/ui-common/lab`**, because Astryx 0.7.8 removes them from
  `@astryxdesign/lab`. Their touch flows are core's `Tokenizer` and
  `PowerSearch` `presentation` sheets (`'adaptive'` by default); import those
  from the root. `ui-common upgrade` does not rewrite these imports.
- **`Board`'s `renderItem`**, with `BoardItemActions`, `removeItem`,
  `removedItem`, `liveAnnouncementItemRemoved` and the `uic.Board.itemRemoved`
  catalog key. An item is its `title` and `description`; removing one is the
  consumer's, by passing `items` without it. The `dashboard-board` template
  passes each panel's `BoardItemTitle` as its `title` and its content as its
  `description`.

### Fixed

- **`Board` no longer gets stuck in a move or resize whose pointer release it
  missed** (#128). A pointer drag ended only on the handle's own `pointerup` or
  `pointercancel`, so a release the handle never saw left the item active, the
  other items in their preview places (overlapping) and the drop placeholders
  on screen, even after `isMovable` / `isResizable` went off. A drag now also
  ends when its handle loses pointer capture or when the release reaches the
  window, a press whose release was missed is dropped, and turning a handle off
  discards its operation.
- **`Form.useWatch` no longer freezes at its first render** when the component
  calling it is wrapped in `memo()` or `forwardRef()` on React 19.2 (#121).
  The watcher ran in a `useEffectEvent` callback, and React 19.2 keeps the
  first render's closure for those components (facebook/react#34818, fixed in
  19.3), so a field going A → B → A stayed at B, a dynamic path or an inline
  selector kept its first form, and a `form` passed after mount was never
  watched. The watcher now reads its path, selector, form and last value
  through refs instead of the effect-event closure, and an unchanged value
  queues no render.

- **`DoubleBadge` draws its own divider** (#117). The run left the seam to
  each Badge's outline, and Astryx's Badge has a fill and no border, so two
  badges of one variant read as one pill under the default theme, and a
  theme outline close to the fill lost the seam too. Every badge but the
  first now draws a `--border-width` divider, `--double-badge-divider` (else `--color-border-emphasized`; the Lablup theme sets a lighter one) between two
  neutral badges and, next to a coloured badge, the border of that badge's hue
  (the preceding badge's first)
  (`--color-border-green` for `success`, `-blue` for `info`, `-yellow` for
  `warning`, `-red` for `error`), on the column it overlaps its neighbour by, so a theme that outlines
  badges still gets one line, not two. A theme override added only to show
  the seam can be removed.

- **`DataGrid`'s page-size list flips above its trigger near the viewport
  bottom** (#114). Astryx's `Pagination` gives its page-size `Selector` no
  placement, so the list was laid over the trigger by a negative
  `margin-block-start`, which keeps the browser from flipping it: a grid at
  the bottom of the page opened the list downward, clipped. `DataGrid.css`
  now zeroes that margin on the pager's own list, so it opens flush below the
  trigger and above it when there is no room below. A consumer override of
  the same margin can be removed.

- **`Board`: a click on a move or resize handle no longer leaves the item in
  keyboard mode** (#102). A click without a drag activates the handle for
  arrow keys and direction buttons; that activation now ends, committed as on
  Enter or blur, when the next press lands anywhere but that handle and its
  direction buttons, inside the board or not. Focus stays where the press put
  it. Before, a press elsewhere in the board did not always move focus off the
  handle, so the item stayed active and kept moving or resizing on the arrow
  keys until Enter or Escape.

- **`Board`'s Title With Actions story no longer nests its title row on every
  move or resize** (#104). The story wrapped each title in a
  `BoardItemTitle` at render and stored the items `onItemsChange` returned,
  wrapped titles included, so each move or resize added another tooltip and
  Remove button until they overflowed the item. It now keeps each item's own
  title and wraps it only at render. `Board` itself is unchanged: it returns
  the items it was given, so a consumer stores plain data or builds its title
  nodes once, as the `dashboard-board` template does. The Long Title, No
  Title and Padding stories now keep the items `onItemsChange` reports, as
  the Editable story does; before, `Board` being controlled, every move
  there snapped back to where it started.

- **`uic.Form.*` strings no longer render as raw keys in English** (#99).
  Every messages module imported `defineMessages` from the catalog, which
  spreads those same modules, so when the Form engine was reached first the
  catalog was built without the Form strings: an optional field's suffix
  read `uic.Form.optional` and rules without a `message` showed their key.
  `defineMessages` now lives in its own module (`src/i18n/defineMessages.ts`,
  still re-exported from the catalog), and a test loads each messages module
  before the catalog.

- **`UncontrolledInput` applies `className` and `style`** (#92). It passed
  them to Astryx's `TextInput` / `NumberInput`, which are Field-composed
  since Astryx 0.7.0 and ignore root styling, so
  `<UncontrolledInput style={{ maxWidth: 150 }} />` rendered at full width
  with no type error. They now style the field box (label, control and
  status), as Astryx's `containerClassName` / `containerStyle`. New props:
  `width`, and `controlClassName` / `controlStyle` for the bordered control
  box. A field that passed `style` or `className` now takes it, which is a
  visible change where a caller's styles had been inert.
- **Form controls take antd's width inside a `Form.Item`, and Astryx's
  outside one.** Since 0.2.0-alpha.20 `TextInput`, `TextArea`,
  `NumberInput`, `Selector`, `MultiSelector` and `Tokenizer` defaulted to
  `width="100%"` everywhere, so a control outside a form (a header selector,
  a toolbar filter) stretched across its container where Astryx's control had
  kept its own width. Outside an item `width` is now left to Astryx's
  default. Inside one each wrapper defaults to what its antd 5 counterpart
  renders there: `"100%"` for `TextInput`, `TextArea`, `Selector`,
  `MultiSelector`, `Tokenizer` (and `TagsInput`), `Typeahead` and a
  `FileInput` dropzone; `90` for `NumberInput` (antd's InputNumber
  `controlWidth`); `"fit-content"` for `DateInput`, `TimeInput`,
  `DateTimeInput`, `DateRangeInput`, `FileInput`, `Switch`,
  `CheckboxInput`, `CheckboxList` and `RadioList`, which used to fill the
  item; `Slider` and `SegmentedControl` are unchanged. A `noStyle` item
  sizes like a styled one only inside one, and a `Modal`, `Drawer`,
  `Popover` or nested `Form` resets it. An explicit `width` still wins. No
  codemod: pass `width` where a control should keep the old size.
- **`ui-common upgrade --from 0.2.0-alpha.19` now handles the form controls'
  field chrome** (#91), the 0.2.0-alpha.20 break it used to say nothing about
  (#72). On elements of a control imported from ui-common it rewrites what
  keeps its meaning: `label={x} isLabelHidden` → `aria-label={x}`,
  `isDisabled` → `disabled`, `status={{ type: "error" | "warning" }}` →
  `status="error" | "warning"`, and a `CheckboxInput` / `Switch` `label` →
  children. The rest (an element with a spread, a visible label on any other
  control, a status object with a message or from an expression,
  `description`, `labelTooltip`, `labelIcon`, `isRequired`, `isOptional`,
  `statusVariant`) is left as written and listed in the report under "Form
  controls: the field chrome moved to Form.Item", with where each one goes on
  `Form.Item`. `adopt` and the upgrade share the form-control scan
  (`codemods/lib/form-controls.mjs`).
- **A form control no longer drops a caller's field chrome silently.** In
  development each wrapper warns once when its props carry `label`,
  `isLabelHidden`, `description`, `labelTooltip`, `labelIcon`, `isRequired`,
  `isOptional`, `statusVariant`, `isDisabled` or an Astryx status object
  (through a spread or plain JavaScript, past the types). `isDisabled` still
  disables the control when `disabled` is not set, and a status object's
  `type` still paints the border, so a disabled field never turns editable.
- **`@lablup/ui-common/Slider` exports the wrapper's props types.**
  `SliderSingleProps`, `SliderRangeProps` and `SliderBaseProps` were
  Astryx's, with `label` and the object `status`, next to a `Slider` that
  rejects both; they are now the wrapper's (no field chrome, `status` the
  border only, `value` optional beside `defaultValue`), as `SliderProps`
  already was.

## [0.2.0-alpha.20]

Astryx 0.7.0 → 0.7.3 (`@astryxdesign/lab` 0.7.3-canary.cac3d8d). Astryx's
own release notes:
https://github.com/facebook/astryx/releases/tag/v0.7.1,
https://github.com/facebook/astryx/releases/tag/v0.7.2,
https://github.com/facebook/astryx/releases/tag/v0.7.3
(Drawer promoted to core, disabled controls stay focusable, `List` `edge`,
global mode and the computer-level agent guide in the CLI).

### Added

- New root names: `Drawer`, `DrawerHeader`, `DrawerProps`,
  `DrawerHeaderProps` and `ListEdge`. New mirrored subpath: `Drawer`. New in
  `@lablup/ui-common/lab`: `Comments`, `CommentThread`, `CommentComposer`,
  `CommentPin`, `DiffViewer` (with `parseUnifiedDiff`, `createDiffFile`),
  `EmojiPicker` and their types. No subpath was removed; `lab` lost `Drawer`
  and `DrawerHeader` (below).
- **`ui-common init --user`: the ui-common skill for every agent on the
  computer**, ui-common's counterpart of the Astryx skill `astryx init
--user` writes since Astryx 0.7.2. It installs
  `~/.agents/skills/ui-common/SKILL.md` (shipped in `@lablup/ui-common-cli`
  as `skill/ui-common/SKILL.md`) and links it into `~/.claude/skills/` and
  the skill folders of the other agents Astryx reaches (Kiro, Windsurf,
  Letta, Xcode, `~/.config/agents`; a managed copy for Continue) when they are
  installed. The text is short and version-free like Astryx's: in a project
  that depends on `@lablup/ui-common`, use `ui-common search`, `build`,
  `template`, `component` and `docs`, import from `@lablup/ui-common`, and
  never run `astryx` or import `@astryxdesign/*`. Before this,
  `ui-common init --user` passed through to Astryx and left only Astryx's
  skill, which steers agents to `@astryxdesign/core`. A file you edited, or
  one ui-common did not write, is never changed; `--remove-agents` removes
  what it wrote. When Astryx's skill is installed too, the command says how
  to remove it (`ui-common astryx init --user --remove-agents`) and leaves it.
- **`ui-common adopt --from astryx`**: moves an app that imports Astryx
  directly (`@astryxdesign/core`, `/lab`, `/theme-neutral`) onto ui-common in
  one pass. It rewrites every module specifier in scripts (imports,
  `export … from`, `import()`, `require()`, `typeof import()`, `vi.mock()`) and
  stylesheets to the ui-common mirror, renames `Dialog` / `AlertDialog` to
  `Modal` / `AlertModal`, adds `ui-common` to the cascade-layer order (and the
  statement to an entry stylesheet or `index.html` without one), edits
  `package.json` in every workspace member (`@lablup/ui-common` and the CLI at
  the CLI's version, core kept only at ui-common's pin, theme-neutral and an
  unused lab dropped, the lab override, pnpm `allowBuilds`), runs Astryx's own
  codemods for the versions an app moves across to reach ui-common's pin, and
  writes `ui-common-adopt-report.md` in the upgrade report's format: form
  controls passing the field chrome `Form.Item` now owns, local Astryx patches
  (which a ui-common fork covers, and which are keyed to a version ui-common
  no longer pins), `Modal` refs, body overlays, global shortcuts, Escape
  handlers, ASTRYX agent blocks and tools anchored on them, `astryx` CLI
  calls, and i18n wiring. `--dry-run`, `--check` (exit 1
  while anything is left, for CI), `--ignore`; `upgrade --from astryx` is an
  alias.
- **`ui-common doctor [--json] [--verbose]`**: read-only checks with a fix and a doc
  section each, exit 1 on a failure: one `@astryxdesign/core` (lockfile and
  disk, pnpm and npm) with lab on it, lab at the canary ui-common peers on,
  the lab override, no direct Astryx
  import, the layer order (present, first, with `ui-common`, identical in every
  copy), the Vite pre-bundle fix under `@stylexjs/unplugin`, Vitest inlining
  ui-common, i18n wiring, the agent block, matching ui-common / ui-common-cli
  versions, and Node for the CLI. It covers every member of a workspace, and
  run from a member it reads the workspace root. `doctor <subcommand>` still
  reaches Astryx's doctor.
- **The `ui-common-adopt` agent skill**, shipped in `@lablup/ui-common-cli`
  and installed with `ui-common agents --skill [--dir <dir>]`: the adopt,
  doctor and verification sequence, with the decisions only a person makes.
  The agent block names it once it is installed in the project.
- [docs/adopting-from-astryx.md](docs/adopting-from-astryx.md): the guide for
  direct-Astryx apps, with each doctor check explained and a prompt for a
  coding agent.
- **`TagsInput`** (`@lablup/ui-common/TagsInput`), antd's
  `Select mode="tags"` on ui-common's `Tokenizer`: `string[]` tags,
  deduplicated, `tokenSeparators` on the keystroke and on paste, text left
  in the input committed on blur, and a translated create row
  (`uic.TagsInput.create`).
- **`SegmentedControl` for `Form.Item`**: a wrapper like the other form
  controls, named by the item's label. It renders a fork that merges the
  item's `aria-describedby` instead of overwriting it; import
  `SegmentedControlItem` from `@lablup/ui-common/SegmentedControl` too.
- **ui-common's own templates** (#70): `list-page`, `tabbed-page`,
  `settings-page` and `dashboard-board` pages, and `list-toolbar`,
  `create-modal`, `detail-drawer` and `info-modal` blocks, written against
  `@lablup/ui-common` and lucide-react. The refresh button in `list-page` and
  `list-toolbar` is `IconButton` inside `CountdownBorder`. The package exports
  them as source at `@lablup/ui-common/astryx/templates/<name>`, which the
  Astryx CLI requires of an integration's templates.
- **`ui-common template`** is the CLI's own command: it lists, prints and
  writes ui-common's templates and names the packages a written template
  needs (`lucide-react`, `@astryxdesign/lab`).
- Component docs for `PageLayout`, `StatCard`, `ErrorState`, `DigitPopIn`,
  `SmoothHeight`, the Skeleton composites and the lab `Tour`, so `search` and
  `build` find them (the `Drawer` is described by Astryx's own core doc,
  with ui-common's note). `search "data table"` now ranks `DataGrid`
  above `Table`, and `"delete confirm"` finds `DeleteConfirmModal`.

### Changed

- **Breaking: `Drawer` and `DrawerHeader` moved from `@lablup/ui-common/lab`
  to `@lablup/ui-common/Drawer`** (and the root), because Astryx 0.7.2
  promoted them from lab to core. `@lablup/ui-common/lab` no longer exports
  either. ui-common's `Drawer` fork is re-taken from core's and keeps its
  changes (a scrimless drawer stays below `Modal` and the notification stack,
  a `Modal` inside a scrimmed drawer opens above it, `aria-modal` passes
  through); `DrawerHeader` is Astryx's, re-exported unchanged. A project that
  used lab only for the Drawer no longer needs `@astryxdesign/lab`, its core
  override or `lab.css`. `pnpm exec ui-common upgrade --from
0.2.0-alpha.19` moves the imports and re-exports, and lists namespace
  imports and module mocks of the lab mirror it cannot prove safe.
- **Breaking: `Drawer`'s `isFullWidthOnMobile` is now
  `experimental={{ isFullWidthOnMobile }}`**, following core's Drawer. A
  top-level `isFullWidthOnMobile` no longer type-checks and is ignored at
  runtime (the drawer keeps the 56px page reveal on mobile). The same
  upgrade step rewrites the prop on `Drawer` elements and lists the uses it
  cannot rewrite (a props object or spread, or an element that already has
  `experimental`).
- **Disabled form controls stay focusable (Astryx 0.7.3).** A disabled
  `CheckboxInput`, `CheckboxList` item, `Switch`, `Slider`, `FileInput`,
  `Selector`, `MultiSelector`, `ComplexSelector` (and `PagedSelector`), the
  date and time inputs, `Link`, `ClickableCard` and a `Token`'s buttons now
  expose `aria-disabled="true"` and keep their Tab stop instead of the native
  `disabled` attribute; activation stays blocked and the value is still left
  out of form submission. Tests that query them with `toBeDisabled()` or
  `:disabled` check `aria-disabled="true"` instead (DataGrid's selection
  checkboxes and the settings and export modals included).
- `pnpm exec ui-common upgrade --from 0.2.0-alpha.19` also runs Astryx's
  0.7.2 codemod (`migrate-list-edge-compensation-to-edge`: `List`
  `edgeCompensation="inline"` → `edge="outset"`), moves the lab canary to
  `0.7.3-canary.cac3d8d` and its core override to `0.7.3`, and bumps the
  `@lablup/ui-common` / `@lablup/ui-common-cli` pins. `adopt --from astryx`
  moves a direct-Astryx app's lab `Drawer` to `@lablup/ui-common/Drawer` too.
- The `CheckboxInput` fork is gone: Astryx 0.7.2 passes a caller's `id` to
  the native checkbox, so the `Form.Item` wrapper renders Astryx's own
  `CheckboxInput`. The `Switch` fork keeps its `id` fix; its
  `aria-describedby` fix is upstream's since 0.7.2. The `ComplexSelector`,
  `Switch`, `FileInput`, `SegmentedControl` and `Tour` forks are re-taken
  from 0.7.3.
- The `detail-drawer` template imports `Drawer` from `@lablup/ui-common`
  and needs no `@astryxdesign/lab`.
- Clearable inputs' clear-button tooltip reads "Clear" (Astryx's
  `@astryx.inputClearButton.tooltip`); the button's accessible name still
  names the field.
- The CLI rewrites the release-pinned runner Astryx 0.7.2 prints when no
  project CLI answers (`npx @astryxdesign/cli@0.7.3 …`) to the ui-common
  invocation, so the agent block keeps `CLI: run every command as
\`npx ui-common <cmd>\``.
- The Lablup theme was rebuilt with `astryx theme build` 0.7.3.

- **Breaking: the form controls take no field chrome; `Form.Item` owns it, as
  in antd (#69).** `TextInput`, `TextArea`, `NumberInput`, `Selector`, `MultiSelector`, `Typeahead`, `Tokenizer`, `DateInput`, `TimeInput`, `DateTimeInput`, `DateRangeInput`, `Switch`, `CheckboxInput`, `CheckboxList`, `RadioList`, `SegmentedControl`, `Slider` and `FileInput` are now ui-common's wrappers at Astryx's names
  and import paths. They drop `label`, `isLabelHidden`, `description`,
  `labelTooltip`, `labelIcon`, `isRequired`, `isOptional`, `isDisabled`,
  `statusVariant` and the status message. Inside a `Form.Item` they read the
  item's status and paint their border (the item shows the one message),
  take the item's `id` so its label names them, are disabled by
  `<Form disabled>`, and announce `required` from its rules. `status` is
  antd's `'error' | 'warning' | ''`. `value` and `onChange` are optional, so
  `?? ''` is no longer needed, and `MultiSelector` no longer throws on a
  missing value. Without `value` a control is uncontrolled, as in antd, from
  `defaultValue` (`defaultChecked` for `Switch` and `CheckboxInput`). On its
  own a control is named by `aria-label`, which also names its parts ("Clear
  Search"); in an item they are named after the item's label. A `Modal`, the
  `Drawer`, a `Popover` or a nested `Form` inside an item no longer takes its
  status or label: `@lablup/ui-common/Popover` is now ui-common's, with
  Astryx's API. `Switch` and `CheckboxInput` take `checked` beside `value`
  (`valuePropName="checked"` works) and their inline text as `children`.
  Move each control's `label`/`description` to the enclosing `Form.Item`
  (`label`/`extra`) and drop `isLabelHidden`.
- **The form controls do what a host app's adapter used to add**, as
  antd's controls do. `TextInput`, `TextArea`, `NumberInput`, `Selector`,
  `MultiSelector` and `Tokenizer` default to `width="100%"`; `Selector` to
  `placement="below"`, so its panel no longer covers the item's label;
  `MultiSelector` to `triggerDisplay="labels"`. `NumberInput` defaults to
  `hasClear` (an emptied field reports `null`; pass `hasClear={false}` to
  keep the last number), takes a numeric string as `value`, and rounds a
  decimal typed into an `isIntegerOnly` field on blur instead of dropping
  it. Its `onChange` is `(value: number | null) => void`. An inline
  `onChange={(v) => …}` is typed again on `Selector` (from `hasClear`, as on
  Astryx's) and on `Slider` (a single value unless the value is a range,
  which Astryx's leaves untyped), instead of an implicit `any`.
- The CLI no longer offers Astryx's templates, which import
  `@astryxdesign/*` and Heroicons directly: `template` refuses them,
  `search` leaves them out, and `build` recommends ui-common's templates
  instead. `ui-common astryx template …` still runs Astryx's command.
- The ui-common agent block lists the templates.
- `@lablup/ui-common` declares an optional `@astryxdesign/cli` peer
  (`>=0.6.7`): an Astryx CLI before 0.6.6 does not know a template's
  `keywords` and would drop the templates, and one before 0.6.7 does not let
  a component doc replace Astryx's. A project without the CLI is not
  affected.
- **`ui-common component` describes the Form.Item wrappers (#75).**
  `TextInput`, `Selector`, `Switch` and the other wrapped controls showed
  Astryx's page, with `label`, `isDisabled` and `status: {type, message}`.
  Their docs now replace Astryx's: no field chrome, `disabled`, `status`,
  `defaultValue`, naming by `aria-label`, the wrappers' defaults, and
  `Form.Item` examples. `TagsInput` has a page of its own.

### Fixed

- **NOTICE credits Cloudscape's board-components.** `@cloudscape-design/board-components` (Apache-2.0), whose
  layout model and engine the Board's `layout.ts` and `engine.ts` adapt, and
  carries its NOTICE; both files name it and its copyright in their headers.
  `check:pack` asserts the packed NOTICE keeps it.

- **`upgrade --from 0.1` writes `Selector` for the Form.Item wrapper.** The
  0.1 `Select` → `Selector` step still produced Astryx's own props, which the
  wrapper no longer takes: it set `isLabelHidden` and `label` from
  `aria-label`, renamed `disabled` to `isDisabled`, and turned `invalid` into
  `status={{ type: "error" }}`. It now keeps `aria-label` and `disabled`,
  writes `status="error"`, and moves a 0.1 `label` to `aria-label` with a
  TODO to put it on the enclosing `Form.Item`.
- **`Switch` and `CheckboxInput` honour the item's `id`.** Astryx 0.7.0
  replaces it with `useId()`, so `Form.Item`'s `<label htmlFor>` pointed at
  nothing. The wrappers render fixed copies (src/forks) that put the `id` on
  the native checkbox, as TextInput does.
- **`Form.Item`'s message and extra describe `Switch` and `FileInput`.**
  Astryx 0.7.0 spreads the item's `aria-describedby` onto Switch's row and
  FileInput's hidden native input. The Switch fork merges it into the
  switch's own; a new FileInput fork hands the `aria-*` props and the focus
  handlers to its trigger button, so a blur validates it, its required state
  is announced, and `focusField` lands on the trigger.
- **`CheckboxList` fills a field that has no initial value**, and `Tokenizer`
  keeps an in-flight search through a parent re-render while empty: list
  wrappers pass one shared empty array instead of a new one per render.
- **An empty `status` falls back to the item's**, as antd's
  `getMergedStatus` does, instead of clearing the item's error border.
- **`UnitGrid` draws full-size cells again under Astryx 0.7.0.** Cell, gap
  and radius sizes came from `parseFloat()` on the raw `--spacing-4`,
  `--spacing-0-5` and `--radius-element` values, which are rem since 0.7.0,
  so a `1rem` cell drew 1px wide. The tokens are now resolved to px through
  probe elements; a token that cannot be resolved keeps the 16px / 2px / 4px
  default.
- **`DataGrid`'s column boundaries stay in the header while it has no rows.**
  Astryx's resize plugin runs every handle down the whole table, so hovering
  the header of an empty grid drew the boundaries through the empty state. An
  empty grid's body now carries `uic-data-grid__body--empty`, which caps each
  handle at its header cell.

## [0.2.0-alpha.19]

Astryx 0.6.5 → 0.7.0 (`@astryxdesign/lab` 0.7.0-canary.97a0d31). Astryx's
own release notes: https://github.com/facebook/astryx/releases/tag/v0.7.0
(rem spacing, 16px phone typography, Field-composed input styling parts,
Banner live regions, data-color tokens in StyleX).

### Changed

- **Astryx 0.7.0, which is breaking for Field-composed inputs.**
  `TextInput`, `Selector`, `ComplexSelector`, the date and time inputs,
  `Typeahead`, `Tokenizer`, `CheckboxList`, `RadioList` and `Slider` no
  longer take a root `xstyle` / `className` / `style`: style the Field box
  with `containerXstyle` / `containerClassName` / `containerStyle` and the
  control box with `controlXstyle` / `controlClassName` / `controlStyle`.
  `pnpm exec ui-common upgrade --from 0.2.0-alpha.18` runs Astryx's 0.6.7
  and 0.7.0 codemods (`migrate-field-input-styling`,
  `rename-empty-search-results-text`, `preserve-bottom-sheet-content-padding`,
  `migrate-deprecated-theme-surface`, `validate-data-token-ownership`), moves
  the lab canary to `0.7.0-canary.97a0d31` and its core override to `0.7.0`,
  and bumps the `@lablup/ui-common` / `@lablup/ui-common-cli` pins.
- **`PagedSelector` follows the same contract**: `xstyle` / `className` /
  `style` are replaced by the `container*` and `control*` props it passes to
  `ComplexSelector`.
- `Banner` no longer derives `role="status"` / `role="alert"` from `status`
  (Astryx #6630). `NotificationStack` sets the role it had explicitly
  (`alert` for an error or warning, `status` otherwise), so notices are
  still announced. A `Banner` or `ListBanner` placed by a consumer is now
  silent unless it passes a `role` or announces with `useAnnounce`.
- Core spacing tokens are rem, and phone typography starts at 16px in the
  Neutral theme; the Lablup theme was rebuilt with `astryx theme build`.
- The `ComplexSelector`, `Drawer` and `Tour` forks are re-taken from 0.7.0.
  `ComplexSelector` gains Astryx's `renderTrigger` (and the exported
  `ComplexSelectorRenderTriggerProps`); `Drawer` takes lab's `padding` prop
  and container inset. Both keep their fixes (`hasClear` / `onClear`; the
  z-index host, `aria-modal` passthrough and the `Modal` portal host).

### Added

- **`Form.Item` / `FormItemVisual` take `labelExtra`** for actions that belong
  to a field's label row, such as a filter or sort toggle. The slot
  (`.uic-form-item__label-extra`) renders outside the `<label>`, so its
  buttons stay out of the control's accessible name and never trigger label
  activation. Vertical layout puts it at the far end of the row, and the label
  column stops clipping so its focus ring stays whole. Horizontal and inline
  layout put it right after the label, and the colon moves to the end of the
  slot. Ignored without a `label`.

- New mirrored subpaths: `theme/dataTokens.stylex`, `theme/neutral/fonts.css`,
  `Markdown/plugin-renderer`, and the StyleX helper modules Astryx now
  exports (`DateInput/tokens.stylex`, `Icon/IconSize.stylex`,
  `Indicator/indicator.markers.stylex`, `Layer/layerAnimations.stylex`,
  `Layer/layerTextReset.stylex`, `Layer/layerViewportInset.stylex`,
  `Layout/container.stylex`, `Layout/edgeCompensation.stylex`,
  `Layout/padding.stylex`, `NavItem/navItemStyles.stylex`,
  `Selector/selectorPresentation.stylex`, `Stack/stack.stylex`,
  `Stack/stackItem.stylex`, `Text/text.stylex`, `utils/focusOutline.stylex`,
  `utils/interactionOverlay.stylex`). New root names include the
  `*MenuGroup` components. No subpath was removed.

## [0.2.0-alpha.18]

### Added

- **`Board`**, a dashboard grid of items the user moves and resizes. A
  handle dragged by pointer moves or resizes live, the item following the
  pointer and a resized one taking the pointer's size, and snaps to the grid
  on release; a handle clicked, or given Enter or Space, is activated
  instead: direction buttons appear around it and they or the arrow keys step
  one cell at a time, Enter, Space or leaving the handle commits, Escape
  discards, each step announced in a live region. It stands in for
  `@cloudscape-design/board-components` and keeps its data model: an item is
  its spans plus a `columnOffset` per column count, the column count follows
  the board's width (1, 2, 4 or 6 columns by default, `columnBreakpoints`
  overrides), and `onItemsChange` reports the whole board in its new order
  with spans and offsets updated, so a layout a product stored from that
  board renders the same and persists the same. Astryx-shaped props
  (`isMovable`, `isResizable`, `variant="bordered"`, `renderItem`,
  `emptyContent`); the strings and announcements are `uic.Board.*` keys,
  translated in every locale. The other items make room the way they did
  there: a scored search over the four directions settles each overlap,
  swapping with the item the user pushes against when it can, and the rest
  float up; an item the move cannot settle is a conflict and the step does
  not commit.
  CSS knobs: `--board-row-height`, `--board-gap`, `--board-item-radius`,
  `--board-transition-duration`, `--board-handle-z`. A pointer drag follows
  the pointer through an ancestor's scrolling and scrolls the nearest scroll
  container when held near its edge. No new dependency: the drag and resize
  handling is the component's own, the handle glyphs are inline SVG.

## [0.2.0-alpha.17]

### Fixed

- **A scrimless `Drawer` (`@lablup/ui-common/lab`) no longer paints over
  ui-common's own overlays.** 0.2.0-alpha.16 took lab 0.6.5's manual-popover
  host, which put the drawer in the browser top layer: a `Modal` (the
  app-shim confirm included) or a notification opened while it was up
  rendered behind it, and the modal stack inerted the drawer covering it. The
  fork opens a scrimless drawer with `show()` and a z-index again (base
  1000, later drawers above), as before alpha.16, and a `Modal` inside it
  stays in the body portal, above it. A scrimmed drawer is unchanged.
- `ui-common upgrade` leaves `catalog:` specifiers alone instead of
  replacing them with a version; the version lives in the pnpm catalog.

## [0.2.0-alpha.16]

Astryx 0.6.2 → 0.6.5 (`@astryxdesign/lab` 0.6.5-canary.8701623). Astryx's
own release notes: `node_modules/@astryxdesign/core/CHANGELOG.md`, 0.6.3 to
0.6.5 (Timer, Popover `padding`, DialogHeader theme targets, `presentation`
on the date and time inputs, many fixes).

### Changed

- **Astryx 0.6.5.** New mirrored subpaths: `@lablup/ui-common/Timer`,
  `Markdown/parser`, `Markdown/plugins`, `Markdown/remark`, and
  `locales/<locale>.generated.js`, Astryx's compact locale string maps (the
  JSON catalogs stay). `@lablup/ui-common/lab` gains `DrawerHeader`.
  A consumer that pins `@astryxdesign/lab` moves it to
  `0.6.5-canary.8701623` and its `@astryxdesign/lab>@astryxdesign/core`
  override to `0.6.5`; `pnpm exec ui-common upgrade --from 0.2.0-alpha.15`
  does both, and bumps the `@lablup/ui-common` / `@lablup/ui-common-cli`
  pins, before running Astryx's codemods.
- **`Drawer` (`@lablup/ui-common/lab`) follows lab's 0.6.5 contract, which
  is breaking.** It renders no close button of its own any more and
  `hasCloseButton` is gone: compose `DrawerHeader` with the same
  `onOpenChange` for a visible close action, as `DialogHeader` does for
  `Modal`. New `purpose` prop (`'info'` default, `'form'`, `'required'`)
  decides whether Escape and a scrim click close it, as on `Dialog`; a modal
  `required` drawer is an `alertdialog`. A scrimless drawer now opens as a
  manual popover (`showPopover()`) in the browser top layer instead of
  `show()` plus a z-index, and a modal drawer traps Tab focus. Escape routing
  through core's layer-dismissal stack is now lab's own, so the fork keeps
  only `aria-modal` passthrough and the `Modal` portal host. (Superseded in
  0.2.0-alpha.17: a scrimless drawer stays out of the top layer.)
- `ui-common upgrade` runs Astryx's 0.6.4 codemods for a consumer crossing
  this version: `migrate-native-picker-to-presentation` (`nativePicker` →
  `presentation` on DateInput, DateTimeInput and TimeInput) and the
  integration theme descriptor. An upstream (Astryx-bump) step now also
  edits `package.json`: the ui-common and CLI pins, and the lab canary plus
  its core override when the project declares `@astryxdesign/lab`
  (`sync-astryx --lab` records the canary in `upstream.json`).
- `PagedSelector`'s borrowed search-input classes follow Astryx's rename of
  the coarse-pointer font floor (now iOS-only, as in `Selector`).
- `ui-common upgrade --from 0.1` adds the `@astryxdesign/lab` canary this
  version peers on (`0.6.5-canary.8701623`), not the one 0.2.0-alpha.0
  shipped with; `sync-astryx --lab` moves that requirement with the pin.

- 0.1 is maintained on the `release/0.1` branch. Its patch releases publish
  under the `release-0.1` dist-tag and never move `next` or `latest`; the
  publish workflow picks the tag by comparing the version with `main`'s
  (`scripts/dist-tag.mjs`). README's Install now names `@next`, since
  `latest` is still 0.1 until 0.2.0.

## [0.2.0-alpha.15]

Hardening for the apps moving off 0.1: ui-common's styles now sit in their
cascade layer in every bundle, the CLI ships as its own package,
`@lablup/ui-common-cli`, React 19.2 is the floor, and the upgrade tool and
several components get the fixes a pre-merge review found.

### Changed

- **The `ui-common` CLI is its own package, `@lablup/ui-common-cli`**, in
  this repository under `packages/cli` and released in lockstep with the
  library, the way Astryx ships `@astryxdesign/cli` beside
  `@astryxdesign/core`. `@lablup/ui-common` no longer has a `bin` and no
  longer depends on `@astryxdesign/cli`, `jscodeshift` or `postcss`: a
  production install of an app on the library alone drops from 196 MB (132
  packages) to 31 MB (25). Run the 0.1 upgrade with
  `pnpm dlx @lablup/ui-common-cli@next upgrade --from 0.1` (`@next` until
  0.2.0 is published: npm points a new package's `latest` at its first
  prerelease); after it,
  `@lablup/ui-common-cli` is a devDependency and `pnpm exec ui-common` works
  as before. The CLI needs Node 22.13 or later, as `@astryxdesign/cli` does.
- Prereleases publish under the `next` dist-tag; only a plain version moves
  `latest`. The 0.1 line's `alpha` tag stays where it is. The registry sets
  a new package's `latest` on its first publish regardless, so until 0.2.0
  `@lablup/ui-common-cli`'s `latest` is its first alpha: name `@next`.
- `ui-common upgrade --from 0.1`:
  - migrates elements a project imports through its own barrels (relative
    imports and tsconfig `paths`), and lists local wrapper components around
    a 0.1 component for review instead of rewriting their call sites;
  - drops a local re-export of a removed type together with its import (it
    used to refuse to write such a file);
  - wires the 0.2 stylesheets into the app entry when the project never
    imported `styles/base.css`, and places that import before any
    `@lablup/ui-common` import;
  - adds `<Theme theme={lablupTheme}>` at a single clear root render and
    reports 0.1 theme switches (`data-theme="orange-*"`, `[data-theme]`
    selectors);
  - searches the whole project for manual-review findings (tests, e2e,
    scripts), not only `src/`; `--scan <path>` narrows it;
  - narrows a library's `react` / `react-dom` peers to the React ui-common's
    own peer starts at, alternative by alternative (`>=18 <21 || ^22` →
    `>=19.2.0 <21 || ^22`), and reports a range with no such React;
  - adds `allowBuilds` for `@astryxdesign/core` and `@astryxdesign/cli` to a
    pnpm project's `pnpm-workspace.yaml`;
  - adds `@lablup/ui-common-cli` as a devDependency;
  - lists class names the project also defines and uses itself as lower
    confidence.

### Fixed

- **`ui-common` was the lowest cascade layer in consumer bundles.** Each
  component module imports its own stylesheet, and each opened
  `@layer ui-common{…}`. A product imports ui-common's modules before its
  entry stylesheet, where the order statement lives, and a layer's position is
  fixed by first appearance, so the bundle ranked `ui-common` below `reset`
  and Astryx's `astryx-base` and `astryx-theme`: Astryx's rules beat
  ui-common's composites (`StatCard`'s `overflow: hidden` lost to `Card`'s
  `overflow: clip`). Every stylesheet the package ships (component sheets,
  `ui-common.css`, `legacy-tokens.css`, `styles/`, the Lablup `theme.css` and
  the Astryx `@import` mirrors) now opens with
  `@layer reset, theme, base, astryx-base, astryx-theme, ui-common, components, utilities;`,
  defined once in `scripts/layer-order.mjs` and prepended by the build.
  Keep declaring it in the app's entry stylesheet too; repeating it is a
  no-op. `check:pack` fails on a packed stylesheet without it, and CI's
  fixture check fails when the consumer bundle establishes any other order.
- **The `react` and `react-dom` peers are `^19.2.0`.** `Modal`,
  `NotificationStack`, `UnitGrid` and `Form` import `useEffectEvent`, stable
  since React 19.2; `^19.0.0` let 19.0 and 19.1 install and then fail.
- A `Modal` opened inside a scrimmed `Drawer` from `@lablup/ui-common/lab`
  opens above it. It rendered behind the drawer's modal `<dialog>`, inert:
  it could not be clicked, focused or typed into.
- `NotificationStack` unmounts a closed notice once its exit has played. With
  `maxVisible`, or a new `notifications` array during the exit, it stayed
  mounted for good, buttons still tabbable. Its countdown stays paused while
  either hover or focus holds it, not until the first of them leaves.
- `DataGrid`'s settings dialog can re-show a column `defaultOverrides` hides
  and restore the natural order over a default order; both came back.
- `ImageWithFallback`'s fallback keeps the image's semantics: an `img` named
  by `alt`, or hidden when `alt` is empty.
- `DoubleBadge` and `DoubleToken` take string and object values mixed in one
  `values` list, as documented.
- `ui-common upgrade` keeps JSX text whitespace: Badge children moved into
  `label` (`{n} items`), and text next to an element given a TODO, lost their
  leading spaces. For a library it adds the StyleX (and lab) peer even when
  a devDependency already names the package.

### Added

- In development, a warning when a second copy of `@lablup/ui-common` is
  loaded, naming each copy and saying whether they also run on separate
  copies of `@astryxdesign/core`. Each copy registers under
  `globalThis[Symbol.for("@lablup/ui-common/instance")]` on first use of its
  string translator or modal stack; production builds drop it.

### Documentation

- README: `allowBuilds` for Astryx's postinstall scripts under pnpm 10 and
  later (pnpm 11 fails with `ERR_PNPM_IGNORED_BUILDS` without it), the
  shipped layer statement, why `<Theme theme={lablupTheme}>` is required and
  how dark mode works (`<Theme mode>`; 0.1's `data-theme="orange-dark"`
  toggles no longer work), and Vitest's `server.deps.inline` for jsdom tests.
- The Astryx integration's agent docs and doc page name
  `@lablup/ui-common/theme/lablup/built`, the theme that pairs with
  `theme.css`, instead of the source theme.

## Upgrading from 0.1

The 0.2 alphas below add up to these changes for a 0.1 consumer. Run
`pnpm dlx @lablup/ui-common-cli@next upgrade --from 0.1 --dry-run` (plain
`@lablup/ui-common-cli` once 0.2.0 is published) for the
mechanical part;
[`packages/cli/migration/0.1-to-0.2.json`](packages/cli/migration/0.1-to-0.2.json) lists every import,
prop, class and stylesheet change it reads.

- **Dependencies.** Astryx (`@astryxdesign/core`, `theme-neutral`) is an
  exact-pinned dependency (the CLI moved to `@lablup/ui-common-cli`); import it only through `@lablup/ui-common`.
  `@stylexjs/stylex` ^0.19 is a new peer, `@astryxdesign/lab` an optional
  exact peer (with an `overrides` entry for its core), and React 19.2 or
  later is required. (0.2.0-alpha.0; 19.2 since the release after
  0.2.0-alpha.14)
- **The root barrel is Astryx's**, and `@lablup/ui-common/hooks` is Astryx's
  hooks; `usePrefersReducedMotion` moved to the root. (0.2.0-alpha.0,
  0.2.0-alpha.2)
- **Removed components, each replaced by Astryx:** `Badge`, `BaseCard`,
  `Button`, `DataTable`, `Drawer` (lab), `EmptyState`, `ProgressBar`,
  `Select` (`Selector`), `Skeleton`, `StatusTag` (`StatusDot`), `Tabs`
  (`TabList`) and `Tooltip`, with their props renamed to Astryx's
  (`children` → `label`, `disabled` → `isDisabled`, …). (0.2.0-alpha.1)
- **Kept components keep their props** but render Astryx, style in
  `@layer ui-common` and take `uic-` class names (`page-header` →
  `uic-page-header`). CSS, tests and DOM queries on the old names need
  updating. (0.2.0-alpha.1)
- **Dialogs:** Astryx `Dialog` and `AlertDialog` are hidden; use `Modal` and
  `AlertModal`. An open `Modal` makes the rest of the page `inert`; an
  overlay of the app's own that must stay usable over it needs
  `data-uic-modal-live`. (0.2.0-alpha.1, 0.2.0-alpha.5, 0.2.0-alpha.7)
- **Stylesheets and theme:** `styles/base.css` becomes the layer statement
  plus `reset.css`, `astryx.css`, `theme/lablup/theme.css`, `ui-common.css`
  (and `legacy-tokens.css` while `--token-*` names are still read); drop
  `styles/themes/*.css`. Wrap the app in `<Theme theme={lablupTheme}>` from
  `theme/lablup/built`. `--token-*`, `styles/base.css` and
  `styles/themes/*.css` are deprecated and go in 0.3. (0.2.0-alpha.0)
- **Strings** resolve through Astryx's `InternationalizationProvider`; pass
  `uiCommonMessages` from `@lablup/ui-common/i18n-catalog`. Shared keys are
  `uic.common.*`. (0.2.0-alpha.0, 0.2.0-alpha.3)
- **Custom properties** follow Astryx's naming: the theme's info hue is
  `--color-info`, component knobs are `--<component>-<property>`
  (DigitPopIn's are their 0.1 names again), and no `--uic-*` name remains.
  (0.2.0-alpha.12)

## [0.2.0-alpha.14]

A paged selector moves in from a product, and `Drawer` hands Escape to the
layer on top.

### Added

- `PagedSelector`: a searchable selector, single or multiple
  (`isMultiple`), over options loaded a page at a time. Scrolling the panel
  within `endReachedThreshold` px (30) of its end calls `onEndReached` once
  per arrival; `onSearchChange` reports each keystroke; `totalCount` and
  `isLoadingMore` fill the foot. `value` holds option values (`string |
null`, or `string[]`), `onChange` also hands over each chosen value's
  `{ value, label }`, and a selected value missing from `options` is named
  from `labels`. Built on `ComplexSelector`, with Astryx's own panel search
  row and Selector-shaped option rows. Strings are `uic.PagedSelector.*`,
  translated in every shipped locale.

### Changed

- `Drawer` from `@lablup/ui-common/lab` routes Escape through Astryx core's
  layer-dismissal stack, as core's `Dialog` does, instead of handling it on
  its own element. An Escape in a popover, selector or modal opened inside
  the drawer now closes that layer only, and a second Escape closes the
  drawer; a drawer opened inside another closes first. **Behaviour change:**
  a scrimless drawer closes on Escape wherever focus is, as the top-most
  layer, not only while focus is inside it. The native `cancel` closes it
  only while it is on top and no IME composition runs.

## [0.2.0-alpha.13]

Astryx fixes a product used to carry as pnpm patches now ship in ui-common,
so its consumers get them without patching. `DataGrid` and `DoubleToken`
take two fixes from the same product.

### Added

- `ComplexSelector` (`@lablup/ui-common/ComplexSelector` and the root) is
  ui-common's own copy of Astryx's, same API, adding `hasClear` and
  `onClear`: a clear button between the spinner and the chevron while
  `triggerLabel` is set, as `Selector` has. `onClear` runs, or
  `onChange(undefined)` without it. Upstream: facebook/astryx#6362.
- `DoubleToken`: a value's `endContent` renders in place of its visible
  label (a copy control around the text, say). The label stays the
  accessible name; `highlightKeyword` does not reach into it.
- `exports.exclude.json` can hide single names of a subpath (`exports`), and
  `@lablup/ui-common/lab` is now written as named re-exports. Same names as
  before.

### Fixed

- `Drawer` from `@lablup/ui-common/lab` is ui-common's own copy of lab's,
  same API. An Escape from a layer opened inside the drawer (a modal
  portalled out of it) no longer reaches the drawer, so the layer closes and
  the drawer stays; an Escape that ends an IME composition no longer closes
  it; and a consumer's `aria-modal` passes through on a scrimless drawer.
- `Tour`, `TourStep` and `useTour` from `@lablup/ui-common/lab` are
  ui-common's own copies of lab's, same API. A step's highlight is promoted
  into the top layer once and never hidden and re-shown, so under React
  StrictMode the spotlight dim no longer paints over the callout.
- `DoubleToken` squares inner end corners with `:not(:last-of-type)`, so an
  element trailing the tokens (a copy control's tooltip) no longer squares
  the last token's outer corners.
- `DataGrid`'s root (`.uic-data-grid`) is `min-width: 0; max-width: 100%`,
  so a wide grid inside a flex or grid parent scrolls itself instead of
  stretching the parent.

## [0.2.0-alpha.12]

Custom properties take Astryx's naming as is: no `--uic-` prefix.

### Changed

- **Breaking for alpha consumers: every `--uic-*` custom property is
  renamed or gone.** `uic-` class names and `data-uic-*` attributes are
  unchanged. The rule is in CONTRIBUTING ("Styling") and
  `componentStyles.test.ts` enforces it, including that no name collides
  with one Astryx core, lab or the neutral theme declares or reads.
  - The Lablup theme's info hue is `--color-info` (was `--uic-color-info`),
    the name the Backend.AI WebUI theme uses, declared in the theme's
    `tokens`. `LABLUP_INFO_TOKEN` carries the new name. `StatCard`'s info
    tone and the legacy `--token-colorInfo` read it.
  - Hooks that only carried a theme value are gone; the component reads the
    theme token, with an Astryx fallback:
    - `--uic-form-item-description-color` -> `--color-text-description`
      (fallback `--color-text-secondary`).
    - `--uic-text-highlighter-background` -> `--color-warning-border-hover`
      (fallback `--color-warning-muted`).
    - `--uic-progress-with-label-color` -> removed; the `color` prop paints
      the fill directly (default `--color-success`).
    - `--uic-stat-card-tone`, `--uic-stat-card-tone-muted`,
      `--uic-error-state-tone`, `--uic-error-state-tone-muted` and
      `--uic-progress-with-label-font-size` -> removed; the variant rules
      read the tokens.
  - Component knobs drop the prefix and follow Astryx's component-variable
    form, `--<component>-<property>`:
    - `--board-item-title-z`, `--count-badge-offset-x`/`-y`,
      `--data-grid-scroll-width`, `--data-grid-max-height`,
      `--data-grid-dialog-list-height`, `--digit-pop-in-duration`/
      `-distance`/`-stagger`/`-blur`/`-ease`/`-index` (their 0.1 names
      again), `--divided-row-column-gap`, `--form-item-margin-bottom`,
      `--form-item-gap`, `--form-item-line-height`,
      `--list-banner-max-height`, `--modal-z`, `--modal-level`,
      `--modal-dir-x`/`-y`, `--notification-stack-z`,
      `--notification-stack-inset-top`, `--overlay-scrollbar-z`,
      `--progress-with-label-radius`, `--unit-grid-group-1`..`-7`,
      `--unit-grid-ink-dark`, `--unit-grid-ink-light`,
      `--unit-grid-cell-stroke`, `--unit-grid-cell-empty`,
      `--unit-grid-popover-z`: the old name without `uic-`.
    - `--uic-notification-body-max-height` ->
      `--notification-stack-body-max-height`.

## [0.2.0-alpha.11]

Review fixes for the table cluster, and translation fixes.

### Fixed

- `DataGrid` select-all honours `selection.getIsItemEnabled`: it adds and
  removes enabled rows only, a disabled row keeps its state, and the header's
  checked and indeterminate states count enabled rows only.
- `DataGrid` passes a column's `getCellProps(item, index)` the row's index on
  the page; it always received 0.
- `DataGridSettingsModal` drag handles are named (`uic.DataGrid.reorderColumn`,
  "Reorder {column}") instead of focusable but `aria-hidden`, move through the
  list by keyboard (Space, arrow keys, Space; Escape cancels), and announce
  pick-up, moves, drop and cancel with the column's label and position.
  Five more catalog keys (`uic.DataGrid.reorderInstructions`,
  `reorderPickedUp`, `reorderMoved`, `reorderDropped`, `reorderCancelled`),
  all six translated in every shipped locale.
- `uic.common.cancel` and `uic.common.delete` read as button labels, not
  infinitives or the wrong word, in de, el, fi, id, it, ja, mn, ms, pl,
  pt-PT, tr and vi; `uic.common.apply` in ms and th.
- `uic.common.ok`, `uic.common.retry` and the Card, Row and Text skeletons'
  "Loading" are translated in the 18 locales that lacked them (Mongolian
  OK excepted).
- NOTICE carries the MIT licence text of Ant Design Icons, whose path data
  the form feedback glyphs use, and `check:pack` asserts it is packed.

## [0.2.0-alpha.10]

backend.ai-ui's table cluster (DataGrid, its dialogs, BulkErrorModal) and
five single components, the moves its theme shim had held back.

### Added

- **Components moved from backend.ai-ui**, with Astryx-shaped props and
  their tests, exported from the root and from
  `@lablup/ui-common/components/<Name>`:
  - `DataGrid`: Astryx `Table` with a page bar and range line, client
    (`compare`) or server (`sort`/`onSortChange`) sorting, row selection by
    key, resizable and pinnable columns, expandable rows, per-user column
    settings in one overrides record (`hidden`, `order`, `width`) and a CSV
    export picker. Rows are paged unless `pagination.totalItems` says they
    already are one page; a page past the last shows a way back to page 1.
    `DataGridSettingsModal` (visibility and drag-to-reorder) and
    `DataGridExportModal` (columns that export the same keys toggle
    together) are its dialogs, exported on their own; both start fresh on
    every open. Helpers `dataGridColumnLabel` and `isDataGridColumnVisible`.
  - `BulkErrorModal`: the failed items of a bulk operation in a `DataGrid`
    (compact, column rules, ten rows a page, no page bar on one page) under
    an optional error banner; no footer.
  - `ProgressWithLabel`: a bar carrying its label and value label over a
    fill of `value` percent. `--uic-progress-with-label-color` (default
    `--color-success`) and `--uic-progress-with-label-radius` (default
    `--radius-inner`).
  - `TextHighlighter`: marks every case-insensitive occurrence of a keyword.
    `--uic-text-highlighter-background` (default `--color-warning-muted`).
  - `CountdownBorder`: a border that fills clockwise over `durationMs`, a
    countdown to the next refresh; `rx` resolves the theme's
    `--radius-inner`.
  - `DoubleToken`: welded Tokens for a settled pair, the Token counterpart
    of `DoubleBadge`, with keyword highlighting.
  - `ListBanner`: a `Banner` whose description is a keyboard-scrollable
    list, capped at `maxHeight`.
- Dependencies `@dnd-kit/core` 6.3.1, `@dnd-kit/sortable` 10.0.0,
  `@dnd-kit/modifiers` 9.0.0 and `@dnd-kit/utilities` 3.2.2, exact-pinned,
  for the column reorder in `DataGridSettingsModal`.
- Catalog keys `uic.common.apply`, `uic.DataGrid.*` (11) and
  `uic.BulkErrorModal.*` (2), translated in every shipped locale from
  backend.ai-ui's locale files. The Mongolian range line
  (`uic.DataGrid.range`) lost its stray braces on the way.

## [0.2.0-alpha.9]

A form engine with antd's form API, and the bulk-edit form item, from
backend.ai-ui.

### Added

- `@lablup/ui-common/Form` (also at the root): `Form` with `Form.Item`,
  `Form.List`, `Form.ErrorList`, `Form.Provider`, `Form.useForm`,
  `Form.useWatch`, `Form.useFormInstance` and `Form.Item.useStatus`;
  `FormItem`, `FormList`, `ErrorList`, `FormProvider`, `useForm`,
  `useWatch`, `useFormInstance`; `FormItemVisual` (the item shell);
  `FormConfigProvider`, `FormConfigContext`, `useFormValidateMessages`;
  `FormItemInputContext`, `NoStyleItemContext`; `FormStore`,
  `defaultValidateMessages`; and the types `FormInstance`, `FormProps`,
  `FormRef`, `FormItemProps`, `FormListProps`, `ListField`,
  `ListOperations`, `ErrorListProps`, `WatchOptions`, `FieldData`,
  `FieldError`, `Meta`, `NamePath`, `InternalNamePath`, `Rule`,
  `RuleObject`, `RuleRender`, `RuleType`, `Store`, `StoreValue`,
  `ValidateErrorEntity`, `ValidateMessages`, `ValidatorRule`,
  `FormConfig`, `FormItemStatusContextValue`, `RequiredMark` and
  `FormItemVisualProps`. It keeps antd's form API on purpose (a form-state
  API, not a component vocabulary); see README, "Form". Its tests,
  including the acceptance suite, came with it.
- `BulkEditFormItem`: a `Form.Item` that edits one field across many
  records: "Keep as is", edit, and with `hasClear` a "Clear" that sets
  `null`. `keepValueLabel`, `clearValueLabel`, `clearLabel` and
  `undoLabel` override its strings.
- Catalog keys `uic.Form.*` (the 21 validation message templates and the
  `(optional)` suffix) and `uic.BulkEditFormItem.*` (3), translated for all
  20 locales from backend.ai-ui. Four Malay templates (`stringMin`,
  `stringMax`, `numberMin`, `numberMax`) gained the field name they had
  dropped, and a Mongolian one (`arrayMin`) its `{min}` placeholder, which
  had been translated into a name that never resolved.
- `lucide-react` (^1.18.0, the range `@astryxdesign/theme-neutral` already
  requires) is a dependency, for the form item's help glyph.

## [0.2.0-alpha.8]

One `Modal` focus fix.

### Fixed

- `Modal` returned focus to `<body>` instead of the opener when its content
  took focus as it mounted: the first open of a `DeleteConfirmModal` with a
  confirm field (or any autofocusing input), and every open with
  `unmountOnClose`. The opener was read after the content's autofocus had
  already run, so the modal recorded its own field as the opener. It is now
  read before the content commits, and focus returns to it on close by
  Escape, Cancel, the action or the backdrop, nested modals included.

## [0.2.0-alpha.7]

Review fixes: `Modal` now makes the page behind it inert, and the upgrade
tool stops overwriting files, capturing names and hiding lab's second core.

### Changed

- **`Modal` makes the page behind it inert** while it is open, and the
  topmost dialog is `aria-modal="true"`, as `showModal()` would make them.
  Every other child of `document.body` goes `inert` (and, where a kept
  element is nested, every sibling on the way down to it), except modal
  roots claimed through `useModalLevel` (a drawer portal's too) and elements
  marked `data-uic-modal-live`. Closing the last modal removes only the
  `inert` it set. Nested modals behave as before: only the topmost is
  interactive. **Breaking:** an overlay of the app's own that must stay
  usable over a modal (a toaster, a chat widget) needs `data-uic-modal-live`,
  and `refreshModalBackground()` if it mounts while a modal is open.
- `NotificationStack` marks its root `data-uic-modal-live`, so notices stay
  readable and dismissible over a modal.
- New exports from the root and `@lablup/ui-common/Modal`:
  `MODAL_LIVE_ATTRIBUTE` and `refreshModalBackground`.
- `ui-common upgrade --dry-run` writes nothing: it prints the report after
  the summary, and writes it only to a path given with `--report`.
- `ui-common upgrade` points `@astryxdesign/lab`'s core peer at ui-common's
  core whenever it adds lab: an `overrides` entry in the nearest
  `pnpm-workspace.yaml` (created when missing) for pnpm, in package.json for
  npm, and a report note with both recipes otherwise. README's install
  section documents the same recipes, and `ui-common sync-astryx` moves them
  with the core pin.

### Fixed

- The lab canary (`0.6.2-canary.c9fb1ad`) peers on exactly the core canary
  it was cut from, so a consumer got a second `@astryxdesign/core` and
  `@lablup/ui-common/lab` ran on it. The documented overrides resolve it to
  ui-common's core (verified with pnpm 11 and 12, and npm 11); a test fails
  when lab's peer differs from the core pin and README's recipes are missing
  or stale.
- Codemods: the Drawer `onClose` → `onOpenChange` wrapper named its
  parameter `isOpen`, capturing a handler's own `isOpen`
  (`() => { if (isOpen) close(); }` never ran). The parameter now takes a
  name the file does not use.
- Codemods: a component rename (`BaseCard` → `Card`, `Tabs` → `TabList`)
  checked only module-level names, so a function-local `const Card` captured
  the import, and locals or parameters shadowing a 0.1 name were migrated.
  The import now takes a free `Uic`-prefixed alias when any scope uses the
  new name, and only references that resolve to the import are rewritten.
- `ui-common upgrade` overwrote an existing `ui-common-entry.css` outside
  the scanned paths. A file this run did not read is never written: an
  identical entry is reused, otherwise the entry goes to
  `ui-common-entry-2.css` and the report says so. The report path is
  replaced only when it holds an earlier report.
- The SCSS rewrite put the `@layer` order above `@use`, which Sass rejects.
  It now follows the leading `@use`/`@forward` rules.
- Upstream Astryx codemods rewrote every mention of `@lablup/ui-common` and
  `@astryxdesign/core` in a file, comments and strings included; only module
  specifiers are swapped now.

## [0.2.0-alpha.6]

The last component moves from backend.ai-ui that do not wait on its theme
shim: its unit grid and its colour picker.

### Added

- **Components moved from backend.ai-ui**, with Astryx-shaped props and
  their tests, exported from the root and from
  `@lablup/ui-common/components/<Name>`:
  - `UnitGrid`: groups of unit squares packed on one lattice (`serpentine`
    or `wordwrap`), each group a tinted plate with its initial, a hover card
    (`renderGroupPopover`), an optional palette picker (`hueOverrides`,
    `onHueOverrideChange`), a legend row and a partial fill per unit. The
    seven default hues are `--uic-unit-grid-group-1` to `-7` (Astryx
    `--color-icon-*` by default), the initial's inks
    `--uic-unit-grid-ink-dark`/`-light` (`--color-on-light`/`--color-on-dark`),
    and `--uic-unit-grid-popover-z` places the hover card.
    `UnitGridSkeleton` is its loading stand-in.
  - `ColorPicker`: a hex colour field on the platform colour input, with a
    hex text field and an optional clear button (`value`, `onChange` on the
    settled colour, `hasValueLabel`, `hasClear`, `onClear`, `isDisabled`,
    `label`). `toHexColor` normalises `#rgb`, `#rrggbbaa`, `rgb()` and
    `rgba()` to `#rrggbb`. It had no tests in the origin and gets them here.
- Catalog keys `uic.UnitGrid.label`, `uic.UnitGrid.changeGroupColor`,
  `uic.UnitGrid.useColor` (ICU `{index}`), `uic.ColorPicker.label`,
  `uic.ColorPicker.hexValue`, `uic.ColorPicker.clear` and
  `uic.ColorPicker.noColor`, translated in every shipped locale from
  backend.ai-ui's locale files.

## [0.2.0-alpha.5]

Six more components move in from backend.ai-ui, the ones its theme shim
and its flex primitive held back, and Astryx `AlertDialog` is hidden behind
`AlertModal`.

### Added

- **Components moved from backend.ai-ui**, with Astryx-shaped props and
  their tests, exported from the root and from
  `@lablup/ui-common/components/<Name>`. Their layout is Astryx
  `Stack`/`HStack`/`VStack` and `@layer ui-common` CSS on Astryx tokens:
  - `BoardItemTitle`: a dashboard panel's sticky title row (`title`,
    `tooltip`, `tooltipIcon`, `endContent`); `--uic-board-item-title-z`
    sets its z-index (default 50).
  - `Statistic`: a metric with a caption, a large value and a notched usage
    bar (`label`, `value`, `total`, `unit`, `precision`, `progressMode`
    `hidden`/`placeholder`/`visible`, `progressSteps`, `color`,
    `unlimitedLabel`, `infinityLabel`).
  - `DividedRow`: a wrapping row that draws a divider between neighbours on
    the same line only (`wrap`, `rowGap`, `columnGap`, `dividerWidth`,
    `dividerColor`, `dividerInset`, `itemStyle`).
  - `TokenList`: values inline, the rest behind `+N` on hover or click
    (`items`, `maxInline`, `emptyText`, `variant`, `trigger`).
  - `TokenRow`: tokens cut off with "and N more" (`items`, `maxCount`,
    `totalCount`, `color`, `emptyText`, `moreLabel`).
  - `NotificationItem`: the title, description, actions and footer of one
    notice.
- Catalog keys `uic.Statistic.unlimited` and `uic.TokenRow.more` (ICU
  `{count}`), translated in every shipped locale from backend.ai-ui's locale
  files.

### Removed

- **Breaking:** `AlertDialog` is no longer mirrored. The
  `@lablup/ui-common/AlertDialog` subpath is gone, and `AlertDialog`,
  `AlertDialogProps`, `useImperativeAlertDialog` and
  `ImperativeAlertDialogReturn` leave the root barrel. Dialog-based surfaces
  go through `Modal`'s level stack; a raw `AlertDialog` bypasses it. Use
  `AlertModal`, which now also has the top-level subpath
  `@lablup/ui-common/AlertModal`, the way `Modal` stands in for `Dialog`.

## [0.2.0-alpha.4]

Three more components move in from backend.ai-ui: the rest of its dialog
family and its list-stepped number field.

### Added

- **Components moved from backend.ai-ui**, with Astryx-shaped props and
  their tests, exported from the root and from
  `@lablup/ui-common/components/<Name>`:
  - `AlertModal`: the WAI-ARIA alert-dialog pattern on `Modal`'s portalled
    surface and level stack (`title`, `description`, `actionLabel`,
    `onAction`, `actionVariant`, `isActionLoading`, `isActionDisabled`,
    `cancelLabel`, `isCancelDisabled`, plus `Modal`'s own props). Cancel
    takes focus first; Escape cancels, the backdrop does not. Use it instead
    of `AlertDialog` beside `Modal`.
  - `DeleteConfirmModal`: confirms a deletion on `Modal` (`items`, `target`,
    `description`, `title`, `titleIcon`, `onAction`, `actionLabel`), with a
    typed confirmation (`isConfirmInputRequired`, `confirmText`,
    `inputLabel`, `inputPlaceholder`, `isInputDisabled`) for irreversible
    deletions and `isReversible` for undoable ones. `inputLabel` takes a node
    or a function that places the confirm-text token.
  - `StepNumberInput`: a number field that steps along `steps` on its
    stepper and on ArrowUp/ArrowDown. `NumberStepper` (the stepper column for
    an `InputGroup`) and `getNextStepIndex` are exported with it.
- Catalog keys `uic.common.delete`, `uic.DeleteConfirmModal.{title,
titleMany,description,targetDescription,typeToConfirm,confirmText,
cannotBeUndone}` and `uic.NumberStepper.{increase,decrease}`, translated
  in every shipped locale from backend.ai-ui's locale files.
  `uic.DeleteConfirmModal.titleMany` is an ICU plural.
- `Modal`: `headerClassName` and `footerClassName`, class names on the
  header and footer it generates.

## [0.2.0-alpha.3]

Three more components move in from backend.ai-ui, and ui-common's strings
are translated into every language backend.ai-ui ships.

### Added

- **Components moved from backend.ai-ui**, with Astryx-shaped props and
  their tests, exported from the root and from
  `@lablup/ui-common/components/<Name>`:
  - `ConfirmPopover`: a one-click confirmation on `Popover` for reversible
    actions: `title`, `description`, `icon`, `onAction` (may be async; the
    popover closes when it resolves), `actionLabel`, `actionVariant`,
    `isActionDisabled`, `onCancel`, `cancelLabel`. Cancel takes focus first
    and focus returns to the trigger on close. Every other `Popover` prop,
    the render-prop trigger included, passes through.
  - `SelectionLabel`: "3 selected" with an optional clear button (`count`,
    `onClear`, `label`, `clearLabel`, `clearIcon`).
  - `UncontrolledInput`: a `TextInput`, or a `NumberInput` for
    `type="number"`, that calls `onCommit` on Enter and on blur only.
- Shared catalog keys `uic.common.{ok,cancel,confirm,retry}` for the generic
  action labels, and `uic.SelectionLabel.{selectedCount,clear}` and
  `uic.UncontrolledInput.label`.
- Translations for every language backend.ai-ui ships, carried over from its
  locale files: `de-DE`, `el-GR`, `es-ES`, `fi-FI`, `fr-FR`, `id-ID`,
  `it-IT`, `mn-MN`, `ms-MY`, `pl-PL`, `pt-BR`, `pt-PT`, `ru-RU`, `th-TH`,
  `tr-TR`, `vi-VN`, `zh-CN` and `zh-TW`, next to `ko-KR` and `ja-JP`.
  `id-ID`, `mn-MN`, `ms-MY` and `th-TH` have no Astryx catalog; they are the
  names backend.ai-ui gives Astryx's provider. Strings those languages have
  no translation for yet are an explicit allowlist in the catalog test.

### Changed

- **Catalog keys renamed** to the shared keys. A consumer that overrides one
  under its old name must use the new one:
  `uic.Modal.ok` → `uic.common.ok`; `uic.Modal.cancel` and
  `uic.NotificationStack.cancel` → `uic.common.cancel`;
  `uic.NotificationStack.retry` and `uic.PageHeader.retry` →
  `uic.common.retry`. The English and the `ko-KR`/`ja-JP` text are unchanged.

### Fixed

- `UncontrolledInput` with `type="number"` commits the value just entered.
  The backend.ai-ui original committed the previous one, because
  `NumberInput` reports the new value in the same event as Enter or blur.

## [0.2.0-alpha.2]

Seven components move in from backend.ai-ui, and the `ui-common` bin ships:
the Astryx CLI under ui-common's paths, the agent block, and the 0.1 → 0.2
upgrade tool.

### Added

- **Components moved from backend.ai-ui**, each built on Astryx with
  Astryx-shaped props, exported from the root and from
  `@lablup/ui-common/components/<Name>`:
  - `CountBadge`: a count or a dot overlaid on its child's top-end corner,
    with `max` overflow (`99+`), `isZeroShown`, `offset`, `size` (`sm`/`md`)
    and a named `role="status"` region. `className` goes on the wrapper.
  - `DoubleBadge`: a run of Badges welded into one chip.
  - `BooleanToken`: an on/off value as a Token (green for true), with a
    `fallback` for a value that is not a boolean.
  - `IconWithTooltip`: a glyph in an unstyled, focusable button, named by its
    Tooltip's text; `focusable={false}` renders a span.
  - `ImageWithFallback`: an `<img>` that renders a fallback node once it
    fails to load.
  - `OverlayScrollbar`: a persistent, draggable thumb drawn over a scroll
    container, which hides the native bar through
    `data-uic-overlay-scrollbar`. Its stacking order is
    `--uic-overlay-scrollbar-z`.
  - `NotificationStack`: floating Banner notices with task progress,
    Cancel/Retry and an action, auto-close that pauses on hover and focus,
    `maxVisible`, and enter/exit motion. `--uic-notification-stack-z`
    (default 11000, above Modal's band) and
    `--uic-notification-stack-inset-top` place it.
- Catalog strings `uic.BooleanToken.{true,false}` and
  `uic.NotificationStack.{cancel,retry,progress}`, with `ko-KR` and `ja-JP`
  translations.
- **The `ui-common` bin**, wrapping the Astryx CLI ui-common pins:
  - `ui-common <astryx command>` runs any Astryx command with its output
    rewritten to `@lablup/ui-common` paths and `ui-common` commands, and a note
    when it names a hidden subpath ("Use Modal, not Dialog"). `--json` stays
    valid JSON and exit codes are Astryx's. `component`, `search` and the
    other lookups work in a project that depends on ui-common alone.
    `ui-common astryx …` runs Astryx without rewriting.
  - `ui-common agents [--write <file>] [--check]` writes the agent block
    between `UI-COMMON` markers: Astryx's block, rewritten, plus ui-common's
    rules.
  - `ui-common upgrade` runs the 0.1 → 0.2 codemods from the migration map:
    imports of the removed components move to their Astryx counterparts,
    provable prop renames are applied and the rest marked
    `TODO(ui-common-upgrade)`, the `styles/base.css` import becomes the 0.2
    stylesheet set, and `package.json` gets the new version, the StyleX peer
    and, with a Drawer, the lab canary. `ui-common-upgrade-report.md` lists
    every TODO, the selectors, DOM queries and tests on 0.1 class names (with
    the `uic-` name where the component was kept), module mocks, and custom
    properties that collide with Astryx's. `--dry-run` writes only the report.
  - `ui-common sync-astryx <version>`, the maintainer's Astryx bump, which
    records the Astryx codemods consumers need for later `upgrade` runs.
- Component docs for the CLI: `ui-common component Modal`,
  `ui-common component PageHeader`, and one for each component above.

### Changed

- `migration/0.1-to-0.2.json` is corrected and extended: it records that
  `usePrefersReducedMotion` moved from `/hooks` (Astryx's hooks barrel from
  0.2) to the root, maps `SelectOption` to Astryx's `SelectorOptionData`, and
  Button `title` to `tooltip`. The codemods read all of their data from it.

## [0.2.0-alpha.1]

The component layer moves onto Astryx: the 0.1 look-alikes are gone, the
components Astryx has no counterpart for are rebuilt on it with their 0.1
props, and `Modal` takes the place of the hidden `Dialog`.
[`migration/0.1-to-0.2.json`](packages/cli/migration/0.1-to-0.2.json) lists every change
below in the form `ui-common upgrade` reads.

### Removed

These 0.1 components are removed, source, styles and
`@lablup/ui-common/components/<Name>` subpath alike. Each is replaced by
Astryx, reached through ui-common. 0.2.0-alpha.0 announced their removal for
0.3; it lands in 0.2 so the prerelease line never ships two components under
one name:

- `Badge`: Astryx `Badge` (`@lablup/ui-common/Badge`), or `Token` for a chip.
  `children` becomes `label`; `danger` becomes `error`.
- `BaseCard`: Astryx `Card`, or `ClickableCard` when it is clickable.
- `Button`: Astryx `Button`, or `IconButton` for an icon-only button.
  `children` becomes `label`, `disabled` `isDisabled`, `loading` `isLoading`,
  `danger` `destructive`; sizes are `sm`, `md`, `lg`.
- `DataTable`: Astryx `Table`. `rows` becomes `data`, `getRowKey` `idKey`, a
  column's `id` `key` and `render` `renderCell`. Sorting and resizing are
  Table plugins.
- `Drawer`: lab `Drawer` (`@lablup/ui-common/lab`, needs the optional
  `@astryxdesign/lab` peer). `onClose` becomes `onOpenChange`.
- `EmptyState`: Astryx `EmptyState`. `illustration` becomes `icon`; the two
  action objects become an `actions` node.
- `ProgressBar`: Astryx `ProgressBar`. `value={null}` becomes
  `isIndeterminate`; `label` is required.
- `Select`: Astryx `Selector`. `searchable` becomes `hasSearch`, `disabled`
  `isDisabled`; `label` is a required string.
- `Skeleton` (the base shape only): Astryx `Skeleton`. `variant="circle"`
  becomes `radius="rounded"`. It is always decorative; announce the wait on
  the region around it.
- `StatusTag`: Astryx `StatusDot`, with `state` mapped onto `variant` and
  `pulse` onto `isPulsing`. The dot carries the label as its accessible name
  only; render the text beside it.
- `Tabs`: Astryx `TabList`. It renders the strip; the caller renders the
  panel. `activeTab` becomes `value`, `onTabChange` `onChange`.
- `Tooltip`: Astryx `Tooltip`. `placement` `top`/`bottom` becomes
  `above`/`below`.

### Changed

- **`PageHeader`, `PageLayout`, `StatCard`, `ErrorState`, `SmoothHeight`,
  `DigitPopIn`, `SkeletonCard`, `SkeletonText`, `SkeletonChart` and
  `SkeletonRow` are rebuilt on Astryx**, with the same props. They render
  Astryx `Heading`, `Text`, `Button`, `IconButton`, `Icon`, `Card`,
  `ClickableCard` and `Skeleton`, and their styles now live in
  `@layer ui-common` and read Astryx tokens only.
- **Their class names moved to `uic-`**: `page-header` is `uic-page-header`,
  `stat-card__value` is `uic-stat-card__value`, and so on. The shapes inside
  the Skeleton composites are `uic-skeleton-shape` (on Astryx's
  `astryx-skeleton`). `ErrorState`'s `error-state__action-btn` is
  `uic-error-state__action`. DigitPopIn's tuning properties are
  `--uic-digit-pop-in-*`. StatCard no longer sets `corner-accent` or reads
  `--corner-accent-color`; its tone draws its own corner.
- **Built-in strings come from the catalog**: PageHeader's Retry and Dismiss
  labels and the Skeleton composites' loading names resolve through
  `uic.PageHeader.*` and `uic.Skeleton*.loading`. The props that set them
  still win.
- `StatCard` with `onClick` renders Astryx `ClickableCard`; its accessible name
  sits on the card's inner button.
- `ErrorState`'s default icon is Astryx's `error` glyph.

### Added

- **`Modal`**, at `@lablup/ui-common/Modal` and the root: ui-common's dialog in
  place of Astryx `Dialog`. It takes every `Dialog` prop, renders into a
  `document.body` portal so layers above the modal band stay reachable, stacks
  nested modals (only the topmost traps focus and takes Escape, through
  Astryx's layer stack), keeps content mounted while closed unless
  `unmountOnClose`, and reports each edge through `afterOpenChange`. With
  `title`, `onAction` or `footer` it lays out a header, the body and a footer
  with a primary action (pending while `onAction`'s promise runs) and Cancel.
  `ModalHeader`, `ModalPosition`, `ModalPurpose` and `ModalVariant` are
  Astryx's Dialog parts under Modal names; `DialogHeader`, `DialogPosition`,
  `DialogPurpose` and `DialogVariant` are re-exported unchanged, so a `Dialog`
  import moves by changing the specifier and `Dialog`/`DialogProps`.
  `configureModalZIndex` sets the z-index band (default 1100 to 10999) and
  `useModalLevel` lets another portalled surface join the stack.
- Catalog strings `uic.Modal.ok`, `uic.Modal.cancel`, `uic.PageHeader.retry`,
  `uic.PageHeader.dismissError` and `uic.Skeleton{Card,Text,Row,Chart}.loading`,
  with `ko-KR` and `ja-JP` translations in `ui-common-locales/`.
- `migration/0.1-to-0.2.json`, the 0.1 → 0.2 map for the upgrade tool.
- The export generator checks that an exclusion's `replacedBy` exists, and lets
  the replacement re-export the excluded subpath's own names when they resolve
  to Astryx's declaration.

## [0.2.0-alpha.0]

ui-common is now Lablup's layer on top of Astryx. This release lays the
foundation: the mirrored Astryx surface, the Lablup theme, the new stylesheets
and the string catalog. The 0.1 components stay in place for now; the ones
Astryx covers are deprecated and go in 0.3. See [docs/astryx.md](docs/astryx.md)
for the architecture.

### Breaking

- **Astryx is a dependency.** `@astryxdesign/core`, `@astryxdesign/theme-neutral`
  and `@astryxdesign/cli` 0.6.2 are exact-pinned dependencies.
  `@stylexjs/stylex` ^0.19 is a new peer. `@astryxdesign/lab`
  0.6.2-canary.c9fb1ad is an optional exact peer.
- **React 19 only.** The `react` and `react-dom` peer range is now `^19.0.0`,
  which Astryx requires. React 18 is no longer supported.
- **The root barrel is Astryx's.** `import { Button } from "@lablup/ui-common"`
  now gives Astryx's `Button`. The same holds for `Badge`, `EmptyState`,
  `ProgressBar`, `Skeleton` and `Tooltip`, and their props types. The 0.1
  components of those names are still at
  `@lablup/ui-common/components/<Name>` until 0.3.
- **`@lablup/ui-common/hooks` is Astryx's hooks.** `usePrefersReducedMotion`
  is still exported from the package root.

### Added

- **The Astryx surface, mirrored 1:1.** Every `@astryxdesign/core` subpath
  exists under the same name (`@lablup/ui-common/Button`,
  `@lablup/ui-common/Table/utils`, `@lablup/ui-common/theme/tokens.stylex`,
  `@lablup/ui-common/astryx.css`, `@lablup/ui-common/locales/<locale>.json`).
  Lab is at `@lablup/ui-common/lab` and `lab/lab.css`, and the neutral theme
  at `theme/neutral`, `theme/neutral/built` and `theme/neutral/theme.css`. The
  surface is generated by `scripts/gen-exports.mjs` and guarded by a drift
  test. `Dialog` is hidden (use `Modal` once it ships), along with two Astryx
  CLI data files; see `exports.exclude.json`.
- **The Lablup theme.** `@lablup/ui-common/theme/lablup` (source),
  `theme/lablup/built` and `theme/lablup/theme.css` (pre-built). It extends
  neutral with the orange accent (`#FF7A00` / `#DC6B03`), the 0.1 status hues,
  and the 0.1 font family name. Info is the theme-local `--uic-color-info`,
  since Astryx has no info token.
- **`@lablup/ui-common/ui-common.css`**, the global sheet, in
  `@layer ui-common`. It carries the scrollbar rules, now on Astryx tokens.
  The canonical layer order is
  `@layer reset, theme, base, astryx-base, astryx-theme, ui-common, components, utilities;`.
- **`@lablup/ui-common/legacy-tokens.css`**, a deprecated bridge. It declares
  all 122 0.1 `--token-*` names inside `@layer ui-common`, each as the matching
  Astryx token where one exists and as its 0.1 value otherwise.
- **String catalog.** `@lablup/ui-common/i18n-catalog` exports
  `uiCommonMessages`, `uiCommonCatalog` and `mergeMessages`, and
  `@lablup/ui-common/ui-common-locales/<locale>.json` ships the catalog per
  locale. Custom components resolve their built-in strings through Astryx's
  `InternationalizationProvider`, with English as the fallback. The catalog is
  empty until the first component moves its strings in.
- **Astryx CLI integration.** `astryx.integration.mjs` gives consumers
  `astryx docs ui-common` and four agent-block lines, including "Use Modal,
  not Dialog".

### Deprecated (removed in 0.3)

- The `--token-*` contract, `styles/base.css` and `styles/themes/*.css`. Use
  the Lablup theme and Astryx tokens; `legacy-tokens.css` bridges meanwhile.
- These 0.1 components, each with its Astryx replacement: `Badge` → `Badge` or
  `Token`, `BaseCard` → `Card`, `Button` → `Button`, `DataTable` → `Table`,
  `Drawer` → lab `Drawer`, `EmptyState` → `EmptyState`, `ProgressBar` →
  `ProgressBar`, `Select` → `Selector`, `Skeleton` → `Skeleton`, `StatusTag` →
  `StatusDot`, `Tabs` → `TabList`, `Tooltip` → `Tooltip`.
  `PageHeader`, `PageLayout`, `StatCard`, `ErrorState`, `SmoothHeight`,
  `DigitPopIn` and the Skeleton composites stay, and are rebuilt on Astryx.

## [0.1.0-alpha.23]

### Added

- **`DigitPopIn`, text that arrives one character at a time.** Each character
  of a formatted number rises into place from a light blur after the one
  before it, and a new `text` plays it again. The characters are hidden from
  assistive tech and a plain copy of the text is read instead, so a screen
  reader hears "1,234" rather than five glyphs. Under `prefers-reduced-motion`
  it renders the plain text. Duration, distance, stagger, blur and easing are
  custom properties on the root, so one use can retune the motion without a
  new prop.

  It is exported rather than kept inside `StatCard` because the numbers that
  want it are not all in cards: the Statistics page in `backend.ai-go` shows
  latency percentiles and cowork metrics beside its stat cards, and is the
  consumer taking it up in both places.

- **`StatCard` takes `animate="digits"`.** `animate` now also accepts
  `"count"` and `"digits"`; `true` still means the count-up it always did, so
  no existing call changes. `"digits"` renders the formatted value through
  `DigitPopIn`, and the value then clips only sideways, since a vertical clip
  would cut the characters off as they rise. String values and the loading
  state render as before.

## [0.1.0-alpha.22]

### Fixed

- **Preserved declared and resized `DataTable` column widths in the rendered
  layout (#48).** Tables now use their content width while retaining a 100%
  minimum, so short tables still fill their container and wide tables keep
  overflow inside the existing local scroll region.

## [0.1.0-alpha.21]

### Added

- **Made `DataTable` column resizing accessible to pointer and keyboard users
  (#45).** Resizable headers expose focusable separators with localized labels,
  measured current widths, finite minimum and maximum values, Arrow-key steps,
  and Home-key reset. Pointer resizing starts from the rendered header width,
  rejects secondary pointers, and safely handles cancellation and lost capture.

- **Added optional `maxWidth` and `resizeValueText` contracts to `DataTable`.**
  Consumers can set column-specific resize ceilings and localize announced pixel
  values. Existing non-resizable columns remain unbounded unless they opt into
  an explicit maximum.

### Fixed

- **Reserved a token-sized resize target without covering header content.** The
  grip now has a 32px hit area and at least 3:1 contrast in the shipped light
  and dark themes while sortable labels and controls keep their own space.

## [0.1.0-alpha.20]

### Fixed

- **Applied an explicit `minWidth` consistently in `DataTable` (#43).** Initial and
  restored widths are clamped before rendering, resize keeps the same floor,
  and header and body cells both carry it. Columns without a minimum retain
  their existing fluid sizing. Header and body cells also share logical start
  alignment by default while explicit left, right, and center values remain
  physical.

- **Moved `Drawer` focus after its visible open state commits (#43).** Changing
  an inline close callback no longer tears down focus management, while Escape
  still invokes the latest callback and focus returns to the opening control.
  Default title and description IDs are unique per mounted drawer; caller IDs
  and drawers without subtitles retain their existing contracts.

## [0.1.0-alpha.19]

### Fixed

- **A skeleton placeholder is one live region, not one per shape.** `role="status"`
  is an implicit polite live region, and every composite here filled its own
  region with `Skeleton` primitives that each carried their own. A
  `SkeletonCard` mounted seven regions for one wait, a pie `SkeletonChart` ten,
  a `SkeletonText` four.

  `SkeletonCard`, `SkeletonRow` and `SkeletonText` had it backwards twice over:
  the container carried `role="status"` with no accessible name, and
  `loadingLabel` was forwarded to every decorative child instead. The region
  that should have been announced was anonymous and the ones that should have
  been silent all carried the caller's words.

  `Skeleton` takes `decorative`, which drops the role and the label and marks
  the shape `aria-hidden` while keeping its size and shimmer. The composites
  pass it to their children and name their own container. A consumer's
  `getByRole("status", { name })` now resolves to one node, which is what a
  consumer in continuum-hub had already worked around with `getAllByRole`.

### Added

- **`Select`**, admitted through the proposal in #16: a single-select listbox
  with an optional search filter, icons, descriptions, a disabled-but-visible
  option state, a field label, and the `invalid` and `aria-describedby` props a
  form needs. The listbox is portalled, so a select near the bottom of a
  scrolling panel is not clipped by it.

  Rule 2 is what made it admissible: `backend.ai-go` and `continuum-hub` both
  ship this component with the same `SelectOption` shape and the same core
  props, and the hub's is the superset. That is why `MultiSelect` and
  `TextInput` are not here; the same check disqualified both.

  Two things changed on the way in. The empty-search line was a product locale
  key and is now `noOptionsLabel`, with an English default, the shape
  `closeLabel` and `moreTabsLabel` already use. And the focus border was drawn
  from the bare accent, which measures 2.61:1 on white in one shipped family;
  it now mixes the accent with the text colour, as this package requires of any
  border-drawn focus ring.

  Fifteen tests, which is fifteen more than either product had.

- **`--token-colorTextDisabled`, `--token-colorTextPlaceholder` and
  `--token-colorPrimaryBgHover`** in `styles/base.css`, which `Select` reads.
  The first two are `#767676` rather than the usual `#bfbfbf`: text a reader is
  expected to read is not exempt from 4.5:1, and `#bfbfbf` measures 2.2:1.

- **`Skeleton` takes `decorative`.** Off by default, so a standalone skeleton is
  still its own live region, which is the one case where the primitive really is
  the whole affordance.

## [0.1.0-alpha.18]

### Fixed

- **The tooltip is placed in the same commit that opens it.** Placement was
  measured a frame after mount, and until it landed the content sat in the DOM
  with `visibility: hidden`: painted nowhere, absent from the accessibility
  tree, and unfindable by any query that respects that tree. A consumer's test
  that focused a trigger and looked for the tooltip was racing a frame, and lost
  under load.

  It measures in a layout effect now, so the position is set before the browser
  paints and the content is never in the tree unplaced. The scroll and resize
  re-measurement moved with it.

## [0.1.0-alpha.17]

### Added

- **`StatCard` takes `labelNode`.** A stat label is not always plain text. It
  may be a glossary term carrying its own definition, a unit badge, an info
  affordance. `label` is typed `string` and is also what composes the card's
  accessible name, so a consumer that needed a node there had no way in, and
  one of them kept a 339-line copy of this component to change one element.

  `labelNode` renders in place of the label text. `label` stays required and
  stays the accessible name, because a name derived from a node is whatever
  text happens to fall out of it rather than something the consumer wrote.

## [0.1.0-alpha.16]

### Added

- **`Tooltip` takes `toggleable`, which makes the trigger a control.** With it,
  the trigger carries `role="button"` and an `aria-expanded` that tracks the
  content, and Enter and Space toggle it (both prevented from their defaults,
  since Space scrolls the page and Enter submits an enclosing form). Off by
  default, so no existing trigger changes: content that only supplements what is
  already on screen is not a control and should not claim to be one.

  It exists because a glossary term is the opposite case. The definition is
  something a reader summons deliberately, and where there is no hover at all,
  activation is how they get it. Two products had independently built exactly
  this trigger contract around one, and both would have had to give it up to
  adopt this component. Losing an affordance is not a reasonable price for
  sharing code.

## [0.1.0-alpha.15]

### Fixed

- **`Tooltip` stays anchored to its trigger while the page scrolls.** Placement
  was measured once when the tooltip opened. The content is `position: fixed`
  in a portal, so nothing moved it afterwards: scrolling with the pointer still
  on the trigger, or with focus still on it, left the tooltip sitting where the
  trigger used to be, pointing at whatever had scrolled into that spot. A
  window resize left it off the edge the same way.

  It now re-measures on scroll and on resize while it is open. Scroll listening
  is in the capture phase, since a scroll inside a container does not bubble and
  a trigger inside a scrolling panel is the common case.

- **`Tooltip` now satisfies all three parts of the WCAG criterion it cites.**
  The docblock claimed WCAG 2.1 SC 1.4.13, which requires the content to be
  dismissible, hoverable and persistent. Two of the three were missing.

  Escape now closes it, without moving the pointer or focus. Before, a tooltip
  opened by hover could only be closed by moving the pointer away, so content
  that covered what the reader was looking at had to be walked off.

  Leaving the trigger now defers the hide by a grace period instead of hiding at
  once, so the pointer can cross the 8px gap and reach the content. A direct hop
  from the trigger onto the content was already fine, because React propagates
  enter and leave through the portal, but nobody moves a pointer along that
  path: crossing the gap put the pointer over the body, which hid the tooltip
  before it could be reached. Anything the tooltip holds that is longer than a
  glance, or that has to be selected, was unreachable.

  The content also carried `pointer-events: none`, which made it unreachable
  from CSS whatever the component did: never the target of a pointer event, so
  arriving on it fired nothing and it could not be selected either. That is
  gone, and a guard keeps it gone, since jsdom does not implement the property
  and every behaviour test passes with it in place.

  The existing tests covered rendering, hover, focus and the ARIA wiring, none
  of which exercised any of this.

## [0.1.0-alpha.14]

### Fixed

- **A control inside a clickable `DataTable` row no longer also activates the
  row.** A row with `onRowClick` that contains an Edit button had two actions
  competing for one click, and both fired: the button edited and the row also
  navigated away from the thing just edited. The same held for a nested link,
  input, or anything else focusable, and on Enter as well as click.

  The row is the fallback now, so anything more specific inside it wins. Every
  consumer had this and none could fix it from outside, since the handlers are
  the component's own.

## [0.1.0-alpha.13]

### Added

- **`DataTable` takes `isRowClickable` and `rowClassName`.** A table that mixes
  actionable and informational rows had no way to say so: `onRowClick` applied
  to every row, which meant a row that could not act on a click still carried
  the pointer affordance, a tab stop, and `role="button"`, announcing itself as
  a button it was not. `isRowClickable` narrows it, and the affordance, the tab
  stop and the role move together so the three cannot drift apart.

  `rowClassName` gives one row an extra class, for flagging a specific row
  without forking the table: a transient deep-link highlight, a stale entry, a
  row being removed. A falsy return adds nothing.

  Both are pure predicates over `(row, index)` and were contributed by a
  consumer that had been carrying them locally.

## [0.1.0-alpha.12]

### Fixed

- **A closed `Drawer` is now `inert`, not merely `aria-hidden`.** The backdrop
  carried `aria-hidden` when closed, which takes the subtree out of the
  accessibility tree but leaves its focusable children in the tab sequence. A
  keyboard user tabbing past a closed drawer landed inside an invisible form,
  with no way to tell where focus had gone. `inert` removes both, and the two
  new tests fail without it: one asserts the attribute, the other tabs across a
  closed drawer and checks focus lands on the control after it.

## [0.1.0-alpha.11]

### Added

- **`Drawer` takes a dismissal guard: `preventDismiss` and `onDismissAttempt`.**
  A drawer holding an unsaved form has to refuse Escape and a backdrop click
  without simply disabling them, or the user loses work with no signal. When
  `preventDismiss` is set, both paths shake the panel and call
  `onDismissAttempt` instead of `onClose`, so the consumer can offer an explicit
  discard. The close button and any footer control still call `onClose`
  directly, which lets a consumer route those through its own confirmation
  rather than being unable to close at all.

  The guard is read through refs so the callback keeps a stable identity. That
  matters: the focus-management effect depends on it, and if the identity
  changed the moment a form became dirty, the effect would re-run on the first
  keystroke and steal focus from the field being typed into.

  `.drawer--shaking` carries the animation and is suppressed under
  `prefers-reduced-motion`.

- **`PageHeader` takes `errorDetail`, `onRetry`, and `retryLabel`.** An error
  banner that can only be dismissed makes a transient failure look permanent.
  `onRetry` renders a Retry button before the dismiss control, and `errorDetail`
  puts the raw server text on a muted second line so a long detail does not
  crowd the message. Retry and dismiss stay two props on purpose: dismissing
  must not fire a request.

  Both were contributed by a consumer that had been carrying them locally.

## [0.1.0-alpha.10]

### Added

- **The control-height ladder: `--token-controlHeightSM` (`2rem`),
  `--token-controlHeight` (`2.5rem`), and `--token-controlHeightLG`
  (`2.75rem`).** `Button` carried two of those three as literals, so a text
  field or a picker placed beside it had no shared value to match and had to
  repeat the number by hand. That is how a filter row ends up with controls on
  three different baselines.

  `Button` now reads the SM and LG rungs. **Rendering is unchanged**: the token
  values are the literals it already used, and each call site keeps that
  literal as its inline fallback. The `1.75rem` on `.button--tiny` stays a
  literal deliberately; it is a compact inline action rather than a rung of the
  control ladder.

  The middle rung has no consumer in this package yet. It is declared with the
  other two because a ladder missing its default is not a ladder: the first
  component that needs a 40px box would otherwise invent a literal, which is
  the thing this replaces.

## [0.1.0-alpha.9]

### Added

- **`--token-fontSizeXXL` (`1.5rem`), the step above `XL` in the size ladder.**
  The ladder had `XXS` but nothing above `XL`, so a component with a large
  numeric readout had no token to reach for and took a heading token instead.
  Both products that define this name already declare `1.5rem`, so introducing
  it shifts nothing.

- **`styles/tokenContract.test.ts`.** CONTRIBUTING has always said that a token
  a component reads must be declared in `styles/base.css`, because one declared
  only in a product's theme file makes the component render correctly there and
  nowhere else. Nothing enforced it. The rule holds today, so this pins it as a
  ratchet rather than fixing anything.

### Fixed

- **`StatCard` sizes its value from the numeric ladder, not from a heading
  token.** `.stat-card__value` read `--token-fontSizeHeading2`, so the number
  followed whatever heading ladder the consuming product had chosen. A stat
  value is a numeric display rather than a heading, and the two are decisions
  about different things: one is about data, the other about prose. A consumer
  shipping the Ant Design v5 heading scale rendered the value at 30px where
  this package intends 24px, without asking for it and with no way to correct
  it that did not also move every heading in the product.

  It now reads `var(--token-fontSizeXXL, 1.5rem)`. **This shifts nothing for
  either existing consumer**: both declare `--token-fontSizeHeading2` and
  `--token-fontSizeXXL` at the same `1.5rem`, and the package's own default
  declared `1.5rem` for the heading token too. The change is worth making
  anyway, because the two names were only equal by coincidence and the
  coincidence had already broken for a third consumer.

  The two `--emphasis` variants still read heading tokens. Moving them needs a
  numeric ladder above `XXL` that no consuming product has agreed on, and
  inventing one here would be a token contract nobody asked for. The reason is
  recorded at the rule.

## [0.1.0-alpha.8]

### Added

- **`--token-scrollbarSize` (`0.5rem`) and `--token-scrollbarRadius`
  (`0.25rem`), and the scrollbar rules that read them.** `styles/base.css` had
  no scrollbar styling of any kind, so a consumer got the operating system's
  default bar on every scrollable surface and had no token to change it from.
  The four `::-webkit-scrollbar` rules cover Chromium and Safari; a `:root`
  pair of `scrollbar-width: thin` and `scrollbar-color` covers Firefox, which
  exposes no `::-webkit` pseudo-elements and would otherwise keep the OS bar
  no matter what the other four rules said. Both Firefox properties are
  inherited, so one root declaration themes every descendant and a surface
  that hides its own bar, as `Tabs.css` does, still overrides them locally.

  New tokens are a minor release. The rendering change is the part to read
  before upgrading: a consumer whose scrollbars were the OS default now gets an
  8px themed bar. Outside the alpha series that would be a major under the
  versioning policy, and it lands here for the reason `0.1.0-alpha.2`,
  `alpha.6`, and `alpha.7` each did, that the package is still an alpha with
  one consumer mid-migration.

  `styles/base.css` was until now custom properties and nothing else. This is
  the one exception, and the file header says so: a scrollbar is painted on a
  box the package does not own, so there is no component to carry the rules
  and no other place a consumer can put them once and have every scrollable
  surface inherit them.

- **`styles/scrollbar.test.ts`, a guard against a second source of truth for
  the bar's size.** `[data-theme="x"] ::-webkit-scrollbar` outranks the global
  rule on specificity, so a size declared in a theme file cannot be corrected
  from `base.css` and has to be removed instead. The source product shipped
  exactly that and paid for it on a 200px sidebar rail, where a 17px bar took
  8.5% of the width. The guard reads theme and component stylesheets as source
  text and fails on a `width` or `height` in a `::-webkit-scrollbar` rule that
  does not resolve through `--token-scrollbarSize`. Hiding a bar with
  `display: none` and scoping the shared size to one surface both stay legal,
  because neither one introduces a second size.

### Fixed

- **`StatCard` no longer cuts a long value off without an ellipsis.**
  `.stat-card` sets `overflow: hidden` so the corner accent follows the card's
  rounded corner, and `.stat-card__value` declared no `overflow`,
  `text-overflow`, `white-space`, or `min-width` of its own. A value wider than
  the card was therefore clipped silently, with nothing on screen to say that
  anything had been cut.

  The card cannot grow out of it, which is what makes this the component's
  defect rather than the consumer's: a grid track with a px floor, the usual
  `repeat(auto-fit, minmax(180px, 1fr))`, keeps its floor no matter how long
  the content is. The consumer supplies the constraint, but the component
  supplies both the clip and the unprotected value element. `.stat-card__value`
  now carries `min-width: 0`, `overflow: hidden`, `text-overflow: ellipsis`,
  and `white-space: nowrap`, so it truncates itself. `min-width: 0` is the
  load-bearing one: as a flex item the value's automatic minimum size is its
  content, so without it the element refuses to shrink and overflows instead of
  ellipsing.

  Both `--emphasis` variants inherit the fix, since each changes only
  `font-size`; `prominent` needed it most, because a larger value reaches the
  card edge sooner.

  A patch release. For a consumer whose values already fit, nothing changes.
  For one whose value was being clipped, the rendering moves from a hard cut to
  an ellipsis.

## [0.1.0-alpha.7]

### Fixed

- **Focus indicators no longer paint from the bare `--token-colorPrimary`.**
  That token is chosen for brand, not for contrast, and measured 2.37:1
  against `--token-colorFillSecondary` in this package's own default palette,
  under the 3:1 floor WCAG 2.2 SC 1.4.11 sets for the visual indicator of a
  component state. Because the defect was in the package, every consumer
  inherited it and none could fix it.

  Thirteen `outline` declarations now resolve through
  `var(--token-focusRingColor, var(--token-colorPrimary))`. Seven of them wrote
  the accent directly and bypassed the ring token entirely, so a consumer that
  corrected the token still got the failing colour. Two rings drawn as the
  element's own `border-color` take
  `color-mix(in srgb, var(--token-colorPrimary) 70%, var(--token-colorText))`;
  `.base-card:focus-within` is the one that mattered most, since it sets
  `outline: none` and its border was the whole indicator on the most-used
  primitive in the package. Worst case across ten measured palettes moves from
  2.37:1 to 4.21:1, and no palette regresses.

- A focus indicator now carries no colour fallback literal. This is a narrow,
  deliberate exception to the "always give a token a fallback" rule, recorded
  in [CONTRIBUTING.md](CONTRIBUTING.md) and in the `styles/base.css` header: a
  fixed literal cannot clear 3:1 against a surface it cannot know, so
  "renders unthemed" and "meets the contrast floor" are not both achievable
  from a constant. The decorative fallback literals are untouched, per the
  decision already recorded at `base.css:27-37`.

- The build copies only `.css` out of `src/styles`. It took the whole
  directory, so any non-stylesheet that ever landed beside the tokens shipped
  inside the tarball.

### Changed

- **`--token-focusRingColor` is `#b95b06` in `styles/base.css` and
  `styles/themes/orange-light.css`**, the 70% text mix of the brand accent
  resolved to a literal, raising the shipped default ring from 2.37:1 to
  4.18:1. `orange-dark` keeps `#ff9729`: it already measures 7.00:1, and the
  same mix would lower it to 6.42:1 for no benefit.

  This alters rendering, which the versioning policy would make a major
  release outside the alpha series. It lands here for the same reason
  0.1.0-alpha.2 and 0.1.0-alpha.6 did: the package is still an alpha with one
  consumer mid-migration, and a focus ring under the WCAG floor is not a
  contract worth preserving.

  The value is written resolved rather than as a `color-mix()` call because a
  custom property holds an unparsed token stream: an unsupported `color-mix()`
  substitutes successfully and only then invalidates the `outline` shorthand at
  computed-value time, leaving `outline-style: none` and no ring at all, with
  no `var()` fallback firing. In a `border-color` longhand the failure is the
  opposite and benign, which is why the mix stays inline there.

### Added

- `src/styles/focusIndicator.test.ts`, a contrast gate. Nothing in
  `pnpm verify` read a colour value, so a focus ring at 2.37:1 passed
  typecheck, lint, format, boundary, build and pack without complaint, which
  is how this shipped. The test resolves the token contract the way a browser
  does, composites alpha over an opaque page base, and asserts 3:1 for every
  sheet against all six surfaces a ring can land on. It also pins the two
  indicator shapes, because the defect had two spellings and only one of them
  contained the word `outline`.

## [0.1.0-alpha.6]

Four places where one product's concepts had come across with the code, found
by re-reading the package against a single question: is this a rendering
component, or does it need to know something only a product knows. All four
are breaking, and they land while there is exactly one consumer.

### Changed

- **`DataTable` no longer writes to `localStorage`.** `persistKey` is replaced
  by `columnState` and `onColumnStateChange`. Where column preferences live,
  under which key, per user or per workspace, or whether they persist at all,
  is a decision only the consumer can make, and a component that answers it
  cannot be reused by a consumer that answers differently. It also stopped the
  table working anywhere `localStorage` is absent.
- **`ErrorState` takes a tone, not an error category.** `type` was
  `"network" | "configuration" | "model" | "permission" | "generic"`; `"model"`
  in particular is one product's vocabulary. All five resolved to three colours
  anyway, so the prop is now `tone: "danger" | "warning" | "accent"`, plus an
  `icon` slot. A consumer maps its own categories onto tones.
- **`EmptyState` takes an illustration, not the name of one.** The ten drawings
  that shipped here (chat, models, creations, benchmark, logs, statistics,
  schedule and the rest) are one product's information architecture; no other
  consumer has a "creations" screen to draw for. `illustration` is now a
  `ReactNode`, and the drawings move to the product that owns those screens.
  This reverses the export added in 0.1.0-alpha.3, which unblocked a consumer
  by widening the wrong side of the boundary.
- **`Tabs` no longer carries a guide-tag system.** `tag`, the deprecated
  `required`, `TabTagType`, `TabTagLabels`, `TAG_CONFIG` and `tagLabels` are
  removed. The arrangement had already split across the boundary, with the
  badge variant here and the label text passed in from the consumer's locale
  bundle, which is what a wrong boundary looks like. A consumer renders its own
  badge through the existing `TabItem.labelExtra` slot and owns both halves;
  the `.tabs__tag-badge` class stays for the styling.

### Migration

```tsx
// DataTable
- <DataTable persistKey="sessions.activeTab" ... />
+ <DataTable columnState={state} onColumnStateChange={setState} ... />

// ErrorState
- <ErrorState type="model" ... />        → tone="danger"
- <ErrorState type="network" ... />      → tone="warning"
- <ErrorState type="configuration" ... />→ tone="accent"

// EmptyState
- <EmptyState illustration="models" ... />
+ <EmptyState illustration={<ModelsIllustration />} ... />

// Tabs
- { id, label, content, tag: "beta" }
+ { id, label, content, labelExtra: <Badge variant="info">Beta</Badge> }
```

## [0.1.0-alpha.5]

### Fixed

- The build no longer mistakes a dependency stylesheet for one of its own. A
  bare specifier such as `katex/dist/katex.min.css` resolves to a path inside
  the package root, so the check meant to leave dependencies alone never fired
  and the build would stop on a stylesheet it was never meant to re-link. This
  package has no such import yet; `@lablup/ui-ai` hit it while taking the same
  fix.

## [0.1.0-alpha.4]

### Added

- `SkeletonCard`, `SkeletonText` and `SkeletonRow` take a `loadingLabel` and
  forward it to every `Skeleton` they render. `Skeleton` has always taken its
  accessible name as a prop, but the composed skeletons offered no way to pass
  one through, so every nested skeleton announced the English default however
  the consumer was translated.

## [0.1.0-alpha.3]

### Added

- The ten `EmptyState` illustrations are exported. They shipped inside the
  package from the first release but no barrel named them, so a consumer
  composing its own empty state, which is the case `EmptyState` itself cannot
  cover, had no way to reach one. Same shape as the stylesheets in
  0.1.0-alpha.1: present in the tarball, addressable by nothing.
- `IllustrationProps` is exported alongside them, so a consumer can type a
  wrapper without redeclaring it.

## [0.1.0-alpha.2]

### Changed

- The package ships the theming mechanism and one default palette rather than
  a catalogue of one product's palettes. `styles/themes/` keeps `orange-light`
  and `orange-dark`, the Lablup brand default; the eight `bliss`, `glass`,
  `reverie` and `stained` stylesheets are removed. They were byte-identical
  copies of files the source product already owns, so nothing is lost: a
  product with its own visual identity defines its own `[data-theme]` blocks
  over the same 113 token names and ships them itself.
- `styles/base.css` now carries the orange-light values for the 55 tokens a
  theme defines, so the default palette and the one shipped theme agree. The
  113 token names, the structural values, and every component are unchanged.

Removing a stylesheet path is a breaking change under the versioning policy,
which is why it lands while the package is still an alpha with one consumer
mid-migration.

## [0.1.0-alpha.1]

### Fixed

- Component stylesheets now reach the consumer. In library mode Rollup strips
  `import "./Button.css"` out of the chunk and nothing puts it back, so
  0.1.0-alpha.0 shipped all 20 component stylesheets as emitted assets that no
  chunk imported and no `exports` entry named. Every component rendered
  unstyled and there was no supported way to load the rules: a consumer
  bundling `Button` got 4.52 kB of CSS (tokens only) where it should have got
  21.06 kB. The build now re-attaches each stylesheet to the chunk whose module
  imported it, so nothing changes at the call site.
- `check:pack` now fails on a packed stylesheet that no module imports and no
  `exports` entry names, and CI asserts that a component's rules land in the
  install fixture's own bundle. Both checks were green across the defect
  because each only asked whether advertised paths resolve, never whether a
  shipped file was reachable.

## [0.1.0-alpha.0]

### Added

- Repository bootstrap: build, type-check, lint, format, test, packed-artifact
  validation, and a clean external React install fixture.
- Apache-2.0 license and the initial public boundary rules.

[Unreleased]: https://github.com/lablup/ui-common/compare/v0.4.0...HEAD
[0.4.0]: https://github.com/lablup/ui-common/compare/v0.3.2...v0.4.0
[0.3.2]: https://github.com/lablup/ui-common/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/lablup/ui-common/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/lablup/ui-common/compare/v0.2.2...v0.3.0
[0.2.2]: https://github.com/lablup/ui-common/compare/v0.2.1...v0.2.2
[0.2.1]: https://github.com/lablup/ui-common/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.21...v0.2.0
[0.2.0-alpha.21]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.20...v0.2.0-alpha.21
[0.2.0-alpha.20]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.19...v0.2.0-alpha.20
[0.2.0-alpha.19]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.18...v0.2.0-alpha.19
[0.2.0-alpha.18]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.17...v0.2.0-alpha.18
[0.2.0-alpha.17]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.16...v0.2.0-alpha.17
[0.2.0-alpha.16]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.15...v0.2.0-alpha.16
[0.2.0-alpha.15]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.14...v0.2.0-alpha.15
[0.2.0-alpha.14]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.13...v0.2.0-alpha.14
[0.2.0-alpha.13]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.12...v0.2.0-alpha.13
[0.2.0-alpha.12]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.11...v0.2.0-alpha.12
[0.2.0-alpha.11]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.10...v0.2.0-alpha.11
[0.2.0-alpha.10]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.9...v0.2.0-alpha.10
[0.2.0-alpha.9]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.8...v0.2.0-alpha.9
[0.2.0-alpha.8]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.7...v0.2.0-alpha.8
[0.2.0-alpha.7]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.6...v0.2.0-alpha.7
[0.2.0-alpha.6]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.5...v0.2.0-alpha.6
[0.2.0-alpha.5]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.4...v0.2.0-alpha.5
[0.2.0-alpha.4]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.3...v0.2.0-alpha.4
[0.2.0-alpha.3]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.2...v0.2.0-alpha.3
[0.2.0-alpha.2]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.1...v0.2.0-alpha.2
[0.2.0-alpha.1]: https://github.com/lablup/ui-common/compare/v0.2.0-alpha.0...v0.2.0-alpha.1
[0.2.0-alpha.0]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.23...v0.2.0-alpha.0
[0.1.0-alpha.23]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.22...v0.1.0-alpha.23
[0.1.0-alpha.22]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.21...v0.1.0-alpha.22
[0.1.0-alpha.21]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.20...v0.1.0-alpha.21
[0.1.0-alpha.20]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.19...v0.1.0-alpha.20
[0.1.0-alpha.19]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.18...v0.1.0-alpha.19
[0.1.0-alpha.18]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.17...v0.1.0-alpha.18
[0.1.0-alpha.17]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.16...v0.1.0-alpha.17
[0.1.0-alpha.16]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.15...v0.1.0-alpha.16
[0.1.0-alpha.15]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.14...v0.1.0-alpha.15
[0.1.0-alpha.14]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.13...v0.1.0-alpha.14
[0.1.0-alpha.13]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.12...v0.1.0-alpha.13
[0.1.0-alpha.12]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.11...v0.1.0-alpha.12
[0.1.0-alpha.11]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.10...v0.1.0-alpha.11
[0.1.0-alpha.10]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.9...v0.1.0-alpha.10
[0.1.0-alpha.9]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.8...v0.1.0-alpha.9
[0.1.0-alpha.8]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.7...v0.1.0-alpha.8
[0.1.0-alpha.7]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.6...v0.1.0-alpha.7
[0.1.0-alpha.6]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.5...v0.1.0-alpha.6
[0.1.0-alpha.5]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.4...v0.1.0-alpha.5
[0.1.0-alpha.4]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.3...v0.1.0-alpha.4
[0.1.0-alpha.3]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.2...v0.1.0-alpha.3
[0.1.0-alpha.2]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.1...v0.1.0-alpha.2
[0.1.0-alpha.1]: https://github.com/lablup/ui-common/compare/v0.1.0-alpha.0...v0.1.0-alpha.1
[0.1.0-alpha.0]: https://github.com/lablup/ui-common/releases/tag/v0.1.0-alpha.0
