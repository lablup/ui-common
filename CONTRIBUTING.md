# Contributing to @lablup/ui-common

Read [docs/astryx.md](docs/astryx.md) first. It explains how the package is put
together. This file lists the rules.

## What ui-common is

Astryx, mirrored 1:1, plus the Lablup theme, plus a small set of components of
its own. Astryx is the component system. ui-common adds only what Astryx does
not have.

## The Astryx surface is generated

Never hand-edit these. `scripts/gen-exports.mjs` writes them:

- `src/astryx/**`, one re-export file per Astryx subpath
- `src/index.ts`, the root barrel
- `exports` in `package.json`

Run `pnpm run gen:exports` after any of these changes:

- an `@astryxdesign/*` version bump
- an edit to `exports.exclude.json`
- an edit to `exports.customs.json`

`src/exports.test.ts` regenerates in memory and fails on any difference. So a
bump fails CI until the generator has run and someone has read the diff.

### Hiding an Astryx subpath

Add an entry to `exports.exclude.json`:

```json
{ "name": "Dialog", "replacedBy": "Modal", "reason": "..." }
```

`name` is the ui-common subpath (`Dialog`, `lab/lab.css`). `replacedBy` is what
to use instead, or `null`. The subpath disappears from the exports map, and its
names disappear from the root barrel. An entry that no longer matches an Astryx
subpath fails the generator, so stale entries get removed. So does a
`replacedBy` that is neither a custom in `exports.customs.json` nor a mirrored
subpath.

`exports` hides single names of a subpath instead of the whole of it:

```json
{
  "name": "lab",
  "exports": ["Stat", "StatProps"],
  "replacedBy": "Stat",
  "reason": "..."
}
```

The mirror file then lists the subpath's names one by one, minus these. `lab`
is always written that way, since Astryx ships it as one namespace with no
per-component subpath. A listed name the subpath no longer exports fails the
generator.

There is no other way to hide something. Do not curate the export map by hand.

### Adding a custom export

1. Build the component under `src/components/<Name>/`, with an `index.ts`.
2. Add it to `exports.customs.json`:

   ```json
   { "name": "Modal", "source": "components/Modal/index.ts", "subpath": "Modal" }
   ```

   `subpath` is optional. With it, the component also gets its own top-level
   subpath, `@lablup/ui-common/Modal`.

3. Run `pnpm run gen:exports`.

The generator refuses a custom that exports a name Astryx core or lab also
exports. Two exceptions:

- The replacement of an excluded subpath may re-export that subpath's names
  unchanged, so moving an import onto it changes only the specifier. `Modal`
  re-exports `DialogHeader` this way. The generator checks that the name
  resolves to Astryx's own declaration, not to something else of that name.
- Entries marked `legacy` may collide, and Astryx's export wins in the root
  barrel. The mechanism is kept for a future deprecation; no entry uses it
  since the 0.1 look-alikes were removed.
- A fork (below) keeps Astryx's names, because its exclusion takes Astryx's
  out of the mirror first.

## Name rule

A ui-common component never shares a name with an Astryx core or lab export.
Pick a different name, or use the Astryx component.

The exceptions are a fork and a form-control wrapper (both below), and a
same-API wrapper: `Popover` (see "Boundaries" below), `CommandPalette`
(src/components/CommandPalette), which sits at a fixed offset from the top of
the viewport, not centred, so its input stays put while the results change,
and `Tooltip` with `useTooltip` (src/components/Tooltip), whose bubble is
always a dark surface, with its content in `MediaTheme mode="dark"`; a theme
styles tooltip content through `onDark`. ui-common's own
components import ui-common's `Tooltip`; the forks keep upstream's import,
and Astryx's components that open a tooltip of their own (`IconButton`'s
`tooltip`, a disabled control's message, a truncated label) keep Astryx's.
Lab's `CodeEditor` (src/components/CodeEditor, served from `lab`) is wrapped
the same way: it keeps its own undo history, since lab writes Tab, Enter and
auto-closed brackets past the browser's; shows the empty line after a final
newline; handles Enter, a typed closing bracket or quote, IME keys and the
first Escape before lab does, after the caller's own key handlers; highlights
Astryx's language values (`CodeBlock/languages/*`) by name; and adds one
prop, `isWrapped`, in Astryx's naming (`CodeBlock`, `DiffViewer`).
Each has an `exports.exclude.json` entry and an `exports.customs.json` entry
with `"wraps"`, and exports exactly Astryx's names.

## Forks of Astryx components

A fork is a copy of an Astryx component with an upstream fix applied, shipped
under Astryx's own name and import path until Astryx ships the fix. It exists
because a product's pnpm `patchedDependencies` never reach that product's
consumers, and ui-common's consumers import Astryx through ui-common.

| Fork              | Where                               | Fix                                                                                                                                         | Upstream                                                             |
| ----------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `ComplexSelector` | `@lablup/ui-common/ComplexSelector` | `hasClear` / `onClear`                                                                                                                      | [facebook/astryx#6362](https://github.com/facebook/astryx/pull/6362) |
| `Switch`          | inside `src/formControls/Switch`    | a passed `id` reaches the native checkbox                                                                                                   | not filed                                                            |
| `FileInput`       | inside `src/formControls/FileInput` | `aria-*`, `onFocus` and `onBlur` reach the trigger button, not the hidden native input                                                      | not filed                                                            |
| `Drawer`          | `@lablup/ui-common/Drawer`          | stays out of the top layer (`show()` + z-index); `aria-modal` passes through; a `Modal` inside a scrimmed drawer opens above it (see below) | not filed                                                            |
| `Stat`            | `@lablup/ui-common/lab`             | `deltaTooltip`: a tooltip anchored to the delta, which takes keyboard focus for it, with `media` outside it (see below)                     | not filed                                                            |

`Drawer`'s other changes are ui-common's own, not upstream fixes. Astryx (lab
from 0.6.5, core since 0.7.2) opens a scrimless drawer as a manual popover,
in the top layer; ui-common's `Modal` and notification stack are z-index
surfaces, so such a drawer painted over a confirm or a notification opened
while it was up. The fork keeps the
`show()` + z-index it had before (base 1000, later drawers above). A scrimmed
drawer is a modal `<dialog>`, top layer and inerting everything outside it,
so the fork provides that dialog through `ModalPortalContext` while open, and
a `Modal` inside renders there. Keep both on a bump for as long as `Modal`
and the notification stack are not top layer themselves; `provenance.json`
records them as `notes`.

`Stat`'s `deltaTooltip` is an addition, not a fix. Lab's `delta.value` is a
string, so a wrapper cannot anchor a tooltip to the delta: wrapping the whole
`Stat` opens it away from the change it explains and nests a `media`
sparkline's own tooltip inside it. Without `deltaTooltip` the fork renders
lab's markup. Keep it on a bump until lab has a way to explain the delta.

How one is put together:

- **Source** is in `src/forks/<Name>/`, lab's too: upstream's
  source (`astryx swizzle <Name>` rewrites its imports to public subpaths),
  the fix, and a header saying what changed. An internal Astryx does not
  export is inlined from the same version. One that holds module-level state
  core shares with other components (the announcement channel, the toast
  outlet, the gesture and motion runtime) cannot be copied without forking
  that state, so the fork leaves the feature out, says so in its header and
  in `provenance.json`'s `notes`, and keeps upstream's CSS.
- **Styles** are not compiled here. `<Name>.styles.ts` holds the StyleX
  objects Astryx's own build compiled for the pinned version, copied from its
  `dist/` by `pnpm run sync:forks`, so the fork renders upstream's atomic class
  names and their rules arrive with `astryx.css` / `lab/lab.css`. Where
  upstream's compiler folded a `stylex.props` call into a class string, the
  fork carries that string. No new CSS, no second copy of a rule, the same
  cascade layer as upstream.
- **Exports**: an `exports.exclude.json` entry with `replacedBy` naming the
  fork, and an `exports.customs.json` entry with `fork` naming the Astryx
  module. A core fork takes the excluded subpath (`"subpath": "ComplexSelector"`)
  and must export exactly the names Astryx's does; a lab fork excludes names of
  `lab` and must export exactly those, and the generator writes them into the
  `lab` mirror. Anything else keeps the name rule.
- **Tests**: upstream's tests, run against the fork (`<Name>.test.tsx`), and
  ui-common's (`<Name>.fork.test.tsx`): the fix, markup parity with Astryx's
  component where the fix does not apply, and a test that Astryx's component
  still lacks the fix.
- **Provenance**: `src/forks/provenance.json` records the Astryx version and a
  SHA-256 of every upstream file the fork uses. The copied code is MIT; its
  licence is in `NOTICE`.

`src/forks/forks.test.ts` fails as soon as the installed Astryx differs from
the recorded version or file. On an Astryx bump:

1. If upstream now carries the fix (the "still lacks the fix" test fails, or
   the issue is closed), delete the fork: its directory, its entries in
   `exports.customs.json`, `exports.exclude.json` and `provenance.json`, and
   its row above and in NOTICE's scope. Run `pnpm run gen:exports`. Astryx's
   own component comes back under the same name.
2. Otherwise re-take upstream's new source, re-apply the fix, then run
   `node scripts/sync-forks.mjs --accept` to regenerate the styles and record
   the new version and hashes.

## Form-control wrappers

Astryx's form controls own their label, description, required marker and
status message. ui-common's `Form.Item` owns those, as antd's does, so
ui-common replaces each control that can sit in an item with a wrapper under
the same name and import path (#69): `TextInput`, `TextArea`, `NumberInput`, `Selector`, `MultiSelector`, `Typeahead`, `Tokenizer`, `DateInput`, `TimeInput`, `DateTimeInput`, `DateRangeInput`, `Switch`, `CheckboxInput`, `CheckboxList`, `RadioList`, `SegmentedControl`, `Slider` and `FileInput`.

- **Source** is `src/formControls/<Name>/`: `<Name>.tsx`, an `index.ts`
  that re-exports the rest of Astryx's subpath unchanged (`export *`) and
  overrides `<Name>` and `<Name>Props`, a story, and the shared
  `src/formControls/formControl.tsx`.
- **What a wrapper does**, all through `useFormControl` and
  `FormControlScope`: it omits `FormControlChromeProps` from Astryx's props;
  takes `status` (`'error' | 'warning' | ''`) and `disabled`; reads the
  item's status from `FormItemInputContext` and passes Astryx `{ type }` with
  no message and a constant `statusVariant`, so the control never remounts;
  makes `value` optional with antd's uncontrolled mode (`useMergedValue`:
  its own state from `defaultValue` while `value` is not set); and announces
  `required` through Astryx's `FormLayoutContext` (`defaultOptionality`),
  which sets `aria-required` without Astryx's "∙ Required" marker.
- **Naming**: every control gets the item's label text as Astryx's (hidden)
  label, which `Form.Item` publishes as `FormItemInputContext.label`, or
  standalone the caller's `aria-label`. Astryx builds its parts' names from
  it ("Clear Name", "Name time"). A control the item's `<label htmlFor>`
  reaches also gets it as `aria-label`, so the two labels are not read
  twice. One it does not reach (a group, a slider, a file picker's button, a
  date-range trigger) passes `namesItself` and is named by Astryx's label
  alone.
- **Boundaries**: a surface that is not part of the item it renders under
  resets `FormItemInputContext` with `NoFormItemContext`, as antd's
  `NoFormStyle` does: `Modal`, the `Drawer` fork, a nested `Form`, and
  `Popover`, which ui-common therefore wraps (src/components/Popover, same
  API; its `exports.customs.json` entry has `"wraps"` too). `usePopover`
  renders no content of its own, so a custom surface built on it wraps its
  content in `NoFormItemContext` itself.
- **Exports**: an `exports.exclude.json` entry with `replacedBy` naming the
  wrapper, and an `exports.customs.json` entry with `"wraps"` naming the
  Astryx module and `"subpath"` the Astryx subpath. It must export exactly
  Astryx's names, as a fork does.
- **A wrapper over a fork**: when Astryx itself has to change (Switch drops
  the item's `id`; FileInput puts its `aria-describedby` on an element that
  is not the control), the wrapper renders a fork, and
  the fork's `provenance.json` entry names it in `wrappedBy`. The fork is not
  exported itself.
- **Tests**: `src/formControls/formControls.test.tsx` runs every wrapper
  inside a `Form.Item`. Add a new wrapper to its table.
- **CLI docs**: `astryx/components/<Name>.doc.mjs` is generated by
  `node scripts/gen-wrapper-docs.mjs` from Astryx's doc, with the chrome
  props, advice and anatomy taken out, the wrapper's props and defaults put
  in, and `replaces` set so `ui-common component <Name>` shows it instead of
  Astryx's. Add a new wrapper to the script's table; after an Astryx bump,
  run it again (`src/astryxIntegration.test.ts` fails while a doc is stale).

ui-common's own components keep importing Astryx's controls from
`@astryxdesign/core/<Name>`: they set their own labels.

## Components

| Component                                                      | Source                               | Built on                                                     |
| -------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------ |
| `Modal`                                                        | `src/components/Modal/`              | `Dialog` (inline), `DialogHeader`, `Layout`                  |
| `PageLayout`                                                   | `src/components/PageLayout/`         | plain CSS                                                    |
| `PageHeader`                                                   | `src/components/PageHeader/`         | `Heading`, `Text`, `Button`, `IconButton`                    |
| `StatCard`                                                     | `src/components/StatCard/`           | `Card`, `ClickableCard`, `Text`, `Skeleton`                  |
| `ErrorState`                                                   | `src/components/ErrorState/`         | `Icon`, `Heading`, `Text`, `Button`                          |
| `SkeletonCard`, `SkeletonText`, `SkeletonChart`, `SkeletonRow` | `src/components/Skeleton/`           | `Skeleton`                                                   |
| `SmoothHeight`                                                 | `src/components/SmoothHeight/`       | plain CSS                                                    |
| `DigitPopIn`                                                   | `src/components/DigitPopIn/`         | plain CSS                                                    |
| `CountBadge`                                                   | `src/components/CountBadge/`         | `Badge`                                                      |
| `DoubleBadge`                                                  | `src/components/DoubleBadge/`        | `Badge`, `HStack`                                            |
| `BooleanToken`                                                 | `src/components/BooleanToken/`       | `Token`                                                      |
| `IconWithTooltip`                                              | `src/components/IconWithTooltip/`    | `Tooltip`, `Text`                                            |
| `ImageWithFallback`                                            | `src/components/ImageWithFallback/`  | plain `<img>`, plain CSS                                     |
| `NotificationStack`                                            | `src/components/NotificationStack/`  | `Banner`, `Button`, `ProgressBar`, `Stack`, `Text`           |
| `OverlayScrollbar`                                             | `src/components/OverlayScrollbar/`   | plain CSS                                                    |
| `ConfirmPopover`                                               | `src/components/ConfirmPopover/`     | `Popover`, `Button`, `Stack`, `Text`                         |
| `PagedSelector`                                                | `src/components/PagedSelector/`      | `ComplexSelector` (fork), `SelectorOption`, `Token`          |
| `PasswordInput`                                                | `src/components/PasswordInput/`      | `TextInput`, `IconButton`, plain CSS                         |
| `SelectionLabel`                                               | `src/components/SelectionLabel/`     | `Text`, `IconButton`, `HStack`                               |
| `UncontrolledInput`                                            | `src/components/UncontrolledInput/`  | `TextInput`, `NumberInput`                                   |
| `AlertModal`                                                   | `src/components/AlertModal/`         | `Modal`, `Heading`, `Text`, `Button`, `Layout`               |
| `DeleteConfirmModal`                                           | `src/components/DeleteConfirmModal/` | `Modal`, `TextInput`, `Token`, `Banner`, `Text`              |
| `StepNumberInput`, `NumberStepper`                             | `src/components/StepNumberInput/`    | `InputGroup`, `NumberInput`, `Icon`                          |
| `Board`                                                        | `src/components/Board/`              | `IconButton`, `VisuallyHidden`, plain CSS                    |
| `BoardItemTitle`                                               | `src/components/BoardItemTitle/`     | `HStack`, `Heading`, `Icon`, `IconWithTooltip`               |
| `Statistic`                                                    | `src/components/Statistic/`          | `Stack`, `Text`, `Tooltip`                                   |
| `DividedRow`                                                   | `src/components/DividedRow/`         | plain CSS                                                    |
| `TokenList`                                                    | `src/components/TokenList/`          | `Token`, `Badge`, `Link`, `HoverCard`, `Popover`             |
| `TokenRow`                                                     | `src/components/TokenRow/`           | `Token`, `HStack`                                            |
| `NotificationItem`                                             | `src/components/NotificationItem/`   | `Stack`, `Text`                                              |
| `UnitGrid`, `UnitGridSkeleton`                                 | `src/components/UnitGrid/`           | `Stack`, `Text`, `VisuallyHidden`, `Skeleton`                |
| `ColorPicker`                                                  | `src/components/ColorPicker/`        | `Popover`, `TextInput`, `Button`                             |
| `DateTimeRangeInput`, `TimeRangeInput`                         | `src/components/DateTimeRangeInput/` | `usePopover`, `Calendar`, `Button`, plain CSS                |
| `Form` (engine, `Form.Item` shell, hooks)                      | `src/components/Form/`               | `Tooltip`, plain CSS                                         |
| `BulkEditFormItem`                                             | `src/components/BulkEditFormItem/`   | `Form.Item`, `TextInput`, `Link`, `HStack`                   |
| `DataGrid`, `DataGridSettingsModal`, `DataGridExportModal`     | `src/components/DataGrid/`           | `Table` + plugins, `Pagination`, `Modal`, dnd-kit            |
| `BulkErrorModal`                                               | `src/components/BulkErrorModal/`     | `Modal`, `Banner`, `DataGrid`                                |
| `NameActionCell`                                               | `src/components/NameActionCell/`     | `IconButton`, `DropdownMenu`, `ConfirmPopover`, `AlertModal` |
| `ProgressWithLabel`                                            | `src/components/ProgressWithLabel/`  | `Text`, plain CSS                                            |
| `TextHighlighter`                                              | `src/components/TextHighlighter/`    | plain CSS                                                    |
| `CountdownBorder`                                              | `src/components/CountdownBorder/`    | SVG, plain CSS                                               |
| `DoubleToken`                                                  | `src/components/DoubleToken/`        | `Token`, `HStack`, `TextHighlighter`                         |
| `ListBanner`                                                   | `src/components/ListBanner/`         | `Banner`                                                     |
| `TabView`                                                      | `src/components/TabView/`            | `TabList`, `Tab`                                             |
| `StatusLabel`                                                  | `src/components/StatusLabel/`        | `Badge`, `StatusDot`                                         |

Each has tests beside it. `src/components/componentStyles.test.ts` holds every
stylesheet to the styling rules below.

### Component docs for the CLI

`ui-common component <Name>` reads `astryx/components/<Name>.doc.mjs` (the
`components` root in `astryx.integration.mjs`). The Astryx CLI pairs every
doc with a same-stem `<Name>.tsx` and fails validation without one; ui-common
ships no source, so that file is one line re-exporting the component:

```tsx
export { PageHeader } from "@lablup/ui-common";
```

`src/astryxIntegration.test.ts` checks the pairing. Add a doc when you add or
change a component's props; `pnpm run check:integration` validates it, and
fails on Astryx's warnings as well as its errors (`scripts/check-integration.mjs`).
A doc's `category` is one of Astryx's (`Form Controls`, `Content`,
`Feedback & Status`, `Table & List`, `Container`, `Layout`, `Overlay`, …;
the `category` union in `@astryxdesign/cli/authoring`): put a component where
Astryx puts the core component it is built on. Templates are typed
`IntegrationTemplateDoc`: a block sets `aspectRatio` and may list
`componentsUsed`; a page lists neither, and the CLI reads its components from
its source.

## Component admission

Most reusable-looking components should not be here. Once a component is here,
changing it means a version bump and every consumer upgrading. That cost is
worth paying only when the component is genuinely shared.

A custom component is admitted when all of these hold:

1. **Astryx does not already do it.** Check with `astryx search` first.
2. **Product-neutral, Astryx-shaped props.** Generic view models and callbacks,
   and prop names in Astryx's vocabulary (`label`, `variant`, `isOpen`...). If
   a prop type would come from a product API, the component is not ready.
3. **Built on Astryx.** Astryx primitives and Astryx tokens. No second styling
   system.
4. **An origin consumer ships it today**, with no product dependency. Moves can
   happen in bulk, one dependency cluster at a time.
5. **Tests travel with it.** Accessibility and behavior tests come in the same
   change. A candidate without tests gets them written in the move.
6. **The name rule holds.**

Failing one of these is a normal outcome. Say so in the pull request and leave
the component with its product.

### The form engine

`Form` is the one custom that keeps a non-Astryx vocabulary. It is a
form-state API (`Form.useForm`, `rules`, `valuePropName`, `FormInstance`),
not a component prop surface, and it keeps antd's names and shapes so code
written against antd's form moves over with an import rewrite. Its
`Store` and values are `any` by design, which is why ESLint's
`no-explicit-any` is off under `src/components/Form/`.

- The state half (`FormStore`, `Field`, `List`, `validate`, `namePath`) is
  a behavioural port of rc-field-form and async-validator. Match upstream
  when fixing it: code depends on its quirks, and `Form.acceptance.test.tsx`
  pins them.
- The item shell (`FormItemVisual`) follows the Styling rules below. Its
  classes (`uic-form-item__*`) and the `data-uic-field-id` attribute are
  public: consumers' tests and CSS select on them.
- Validation messages are catalog keys (`uic.Form.*`). The engine
  interpolates rule values itself with `${label}`-style templates, so
  `buildValidateMessages` formats each ICU message with every placeholder
  standing for itself.
- The feedback glyphs are Ant Design Icons path data (MIT, see NOTICE); the
  tooltip glyph is `lucide-react`'s, a dependency.

### Dependencies of the customs

Besides Astryx, the customs depend on `lucide-react` (glyphs),
`intl-messageformat` (catalog fallback formatting) and `@dnd-kit/core`,
`@dnd-kit/sortable`, `@dnd-kit/modifiers` and `@dnd-kit/utilities`
(drag-to-reorder in `DataGridSettingsModal`; Astryx has no sortable list).
`DataGrid` imports its settings and export dialogs on first open
(`src/components/DataGrid/lazyModal.tsx`), so a grid that is never
configured does not ship dnd-kit; keep it that way. `LazyDataGridModals.tsx`
holds the one load both the grid and `LazyDataGridSettingsModal` /
`LazyDataGridExportModal` use, and must not import the dialogs statically.
The dnd-kit packages are exact-pinned and move together. A new runtime
dependency is recorded here and in `CHANGELOG.md`.

### Things that are never admitted

API clients, endpoints, authentication, application state, stores, routing,
Tauri APIs, licensing, permissions, and product-specific feature panels.

## The boundary

`pnpm run check:boundary` fails the build on imports of the private AI package,
product path aliases, `react-i18next` and similar product i18n runtimes,
`@tauri-apps/*`, `zustand`, and relative imports that escape `src/`. ESLint
enforces the same set at the resolver level.

ui-common's own source may import `@astryxdesign/*`. Its consumers may not:
they import Astryx through ui-common. Consumers enforce that with an ESLint
`no-restricted-imports` rule on `@astryxdesign/*`.

## Strings

Every user-facing string is a prop. Its default comes from ui-common's catalog,
through Astryx's translator:

```tsx
// src/components/Modal/Modal.messages.ts
// Not from "../../i18n/catalog": the catalog imports this module back.
import { defineMessages } from "../../i18n/defineMessages";

export const modalMessages = defineMessages({
  "uic.Modal.cancel": { defaultMessage: "Cancel", description: "Cancel button label" },
});

// src/components/Modal/Modal.tsx
const t = useUicTranslator();
const label = cancelLabel ?? t("uic.Modal.cancel");
```

- Keys are `uic.<Component>.<key>`.
- A generic action word whose translation does not depend on the component
  (OK, Cancel, Confirm, Retry) is a shared key, `uic.common.<key>`, in
  `src/i18n/common.messages.ts`. Use it instead of adding a component key with
  the same text. A string that names something specific to the component
  ("Deselect all", "Dismiss error") gets its own key, even when a shared key
  has the same English, because a translator needs its context.
- English lives in code, in the `.messages.ts` file. Spread it into
  `uiCommonCatalog` in `src/i18n/catalog.ts`.
- Messages are ICU MessageFormat, which Astryx's translator formats:
  `{count} selected`, `{count, plural, one {# item} other {# items}}`. Never
  i18next's `{{count}}` or `_one`/`_other` suffixes. Markup does not go in a
  message: a sentence with a styled part is a node-typed prop or a render
  slot.
- Keep `.messages.ts` files free of React and CSS imports. The build reads the
  catalog.
- Translations go in `src/i18n/locales/<locale>.json`, named like Astryx's own
  locale files (`ko-KR.json`, `ja-JP.json`). Four locales Astryx has no file
  for are named the way products hand them to Astryx's provider: `id-ID`,
  `mn-MN`, `ms-MY`, `th-TH`. Tests reject unknown keys and other locale names.
  Each entry keeps its English `description` for the translator; the build
  drops it from the JS modules (`scripts/compact-catalog.mjs`), not from the
  shipped `ui-common-locales/*.json`.
- Every key is translated in every locale file. A key a locale cannot
  translate yet goes on the allowlist in `src/i18n/useUicTranslator.test.tsx`,
  which fails once the translation lands. A component moved from a product
  brings that product's translations for every language it ships.
- Never import a product i18n runtime.

A string with no prop is a bug. So is a prop with no catalog default.

## Styling

- Plain CSS, co-located with the component and imported by it.
- Every rule inside `@layer ui-common`.
- Class names are BEM with a `uic-` prefix: `uic-page-header__title`.
- Values come from Astryx tokens, `var(--color-...)`, `var(--spacing-...)`.
  No new `--token-*` names.
- Custom properties use Astryx's naming as is, with no ui-common prefix:
  - A theme value Astryx has no token for is a theme token in Astryx's
    form, `--color-info`, and a component reads it with an Astryx fallback:
    `var(--color-info, var(--color-accent))`. The names are the ones the
    Backend.AI WebUI theme declares, so a product theme that has them needs
    no setter. The list is `THEME_EXTENSION_TOKENS` in
    `src/components/componentStyles.test.ts`.
  - A component knob (z-index, geometry, motion, a value a prop writes) is
    `--<component>-<property>`, the component name in kebab case, the form
    Astryx core uses for its own (`--dialog-dir-x`, `--spinner-color`,
    `--table-sticky-background`): `--modal-z`, `--data-grid-max-height`,
    `--unit-grid-group-1`.
  - A value that only picks a token for a variant is not a custom
    property: the variant rule reads the token.
  - A name must not be one Astryx core, lab or the neutral theme declares
    or reads, nor one the WebUI declares (`--bai-*`, `--token-*`, its theme
    tokens). `componentStyles.test.ts` fails on a collision.
- No colour literals. A length literal is allowed only where Astryx has no
  token (a media query breakpoint, a page width, a readable measure), with a
  comment saying so.
- `light-dark()` ships as is, as Astryx's does: the build keeps it, and
  `check:pack` fails on any `--lightningcss-*` variable in the tarball.
- No focus styling. Astryx primitives draw focus. Two exceptions: a clickable
  `DataGrid` row outlines itself while its visually hidden button has focus, and
  a `NameActionCell` that hides its actions shows them while focus is in it.
- Restyle an Astryx primitive through a `uic-` class you pass it, never through
  its `astryx-` class. The Tooltip bubble takes no class, so `Tooltip.css`
  finds it by its role and the `uic-` host ui-common renders inside it, and
  sets only tokens on it, so a theme's `components.tooltip` still wins.
- No StyleX compile step for now. If one is added, it uses
  `classNamePrefix: "uic"`, and any exported `defineVars` uses keys that start
  with `--`. A hashed key never matches the name a consumer's compiler derives.

jsdom drops `@layer` blocks, so a test cannot read a component's cascade back
through `getComputedStyle`. Test the rendered classes and attributes, and read
the stylesheet source when a declaration itself is the contract (see the
StatCard truncation test).

## Tokens

Astryx's token set is the contract. It is versioned with the Astryx pin.

`src/legacy-tokens.css` maps the 122 old `--token-*` names onto Astryx tokens
for consumers that still read them. It is deprecated and is removed in 0.3. Do
not add names to it.

## The Lablup theme

The source is `src/theme/lablup/lablupTheme.ts`. After changing it, rebuild the
committed artifacts:

```
pnpm run theme:build
```

`pnpm run theme:check` fails when `src/theme/lablup/built/` is stale. It runs
in `verify`. Rebuild after every Astryx bump too: Astryx does not repair stale
pre-built CSS at runtime.

## Bumping Astryx

`@astryxdesign/core`, `@astryxdesign/theme-neutral` and `@astryxdesign/cli`
move together, exact-pinned. The Astryx CLI is pinned twice: as a dependency
of `packages/cli` (`@lablup/ui-common-cli`, which runs it for consumers) and as
a devDependency of the root (its `theme:*` and `check:integration` scripts). `@astryxdesign/lab` is an exact canary pin, as
both a devDependency and an optional peer.

`ui-common sync-astryx` does the bump:

```
node packages/cli/bin/ui-common.mjs sync-astryx 0.6.3 --dry-run   # plan, and Astryx's codemods on src/ as a dry run
node packages/cli/bin/ui-common.mjs sync-astryx 0.6.3 --lab 0.6.3-canary.abc1234
```

It moves the pins in both `package.json` files, runs `pnpm install`, `pnpm run gen:exports` and
`pnpm run theme:build`, runs Astryx's own codemods on `src/` (a dry run, then
applied), runs the tests, and records the Astryx codemods consumers need in
`packages/cli/codemods/<next version>/upstream.json` (`--as <version>` picks the version;
release under that version). `ui-common upgrade` runs them for a consumer that
crosses it, with the `@lablup/ui-common` specifiers swapped for Astryx's so
Astryx's codemods recognise them. It runs Astryx's codemods before the tests,
since a rename Astryx ships a codemod for would otherwise fail them first.

Then, by hand:

1. Read the `gen:exports` diff. Update `exports.exclude.json` if the generator
   reports a stale entry or a new data export.
2. Re-sync or delete each fork ("Forks of Astryx components");
   `src/forks/forks.test.ts` fails until you do.
3. `pnpm run verify`.
4. Note new and removed subpaths in `CHANGELOG.md`. A removed subpath is a
   breaking change.

## The upgrade tool

`ui-common upgrade` runs the steps in `packages/cli/codemods/registry.mjs`, keyed by the
ui-common version that made the change, over a consumer's source.

- **0.1 → 0.2** (`packages/cli/codemods/0.2/`) takes all of its data from
  [`packages/cli/migration/0.1-to-0.2.json`](packages/cli/migration/0.1-to-0.2.json): replacement
  imports, prop renames, value maps, required packages, stylesheet entry
  points, class renames and the manual notes its TODO markers quote. Change
  the map, not the codemods, when the migration changes.
  `packages/cli/codemods/0.2/legacy-classes.json` lists the 0.1 class names; regenerate it
  from a 0.1 checkout with `packages/cli/scripts/extract-legacy-classes.mjs`.
- **Upstream steps** are `packages/cli/codemods/<version>/upstream.json`, written by
  `sync-astryx`.

A step is keyed to the release that carries it, and is registered before that
release exists. A canary or PR preview that ships it is versioned off the last
release (`0.2.1-canary-…`) and sorts below the key (`0.3.0`), so when the
target is such a build (`isPrebuild` in `packages/cli/cli/semver.mjs`),
`stepsBetween` runs every registered step above `--from`, with no upper bound
(`runsBetween` in `packages/cli/codemods/registry.mjs`). A project that ran a
step on a canary runs it again when it later upgrades past that canary, since
a canary does not say which steps it had: a step must leave code it already
rewrote as it is. A release target stays bounded, so the release PR rekeys
every step keyed above the version it releases to that version (a step
`sync-astryx` keyed `0.3.0` that ships in `0.2.1` moves to
`codemods/0.2.1/`, or its `STATIC_STEPS` entry to `"0.2.1"`); otherwise
`upgrade --to 0.2.1` skips it. A key below the release needs no change. The
`0.2.0-alpha.22` step keeps its key: it shipped in `0.2.0-alpha.22.canary-…`
builds, which sort above it.

A codemod that cannot prove a rewrite safe leaves the code as it was, with a
`TODO(ui-common-upgrade):` comment and a report entry. `packages/cli/test/upgrade/` runs
every step over fixture projects and compares the result with `expected/`,
report included. After an intended change:

```
UPDATE_FIXTURES=1 pnpm vitest run packages/cli/test/upgrade
```

and read the diff. Fixtures are consumer code: keep them free of product
names, like the rest of this repository.

`ui-common adopt --from astryx` (`packages/cli/cli/adopt.mjs`, codemods in
`packages/cli/codemods/adopt/`) is not a version step: it moves a project from
Astryx itself, so it is its own command and needs no registry entry. Its
fixtures are under `packages/cli/test/adopt/fixtures/` and regenerate the same
way (`UPDATE_FIXTURES=1 pnpm vitest run packages/cli/test/adopt`).
`ui-common doctor` (`packages/cli/cli/doctor.mjs`) shares its project reading
(`packages/cli/cli/project.mjs`). A new doctor check gets a section of
[docs/adopting-from-astryx.md](docs/adopting-from-astryx.md#doctor-checks)
headed by its id, which is the anchor the check prints. The agent skill
(`packages/cli/skill/ui-common-adopt/SKILL.md`) names the commands' judgement
calls only; keep it under ~150 lines and in step with both.
`ui-common init --user` (`packages/cli/cli/user-skill.mjs`) installs the other
skill, `packages/cli/skill/ui-common/SKILL.md`, for every agent on the
computer, as `astryx init --user` installs Astryx's. Keep it short and
version-free, as Astryx's is: `packages/cli/test/cli/user-skill.test.ts`
holds it to the commands it may name and to Astryx's workflow and self-check
lines, so an Astryx bump that rewords them fails until the skill follows.

## Versioning

Semver, with plain `0.x` versions until 1.0. The public surface is: exported
components and their props, exported hooks and types, the `exports` map, the
Astryx version (it defines the token contract), and the CSS entry point paths.

| Change                                                 | Before 1.0 | From 1.0 |
| ------------------------------------------------------ | ---------- | -------- |
| New component, new optional prop, new mirrored subpath | Patch      | Minor    |
| Bug fix that keeps the rendered contract               | Patch      | Patch    |
| Removed or renamed prop, component, or export path     | Minor      | Major    |
| Astryx bump that removes or renames anything           | Minor      | Major    |
| Changed default value that alters rendering            | Minor      | Major    |
| Raised React or StyleX peer floor                      | Minor      | Major    |

Before 1.0 the minor is the breaking part: `0.2.0` → `0.3.0` breaks, `0.2.0`
→ `0.2.1` does not. A release that carries a breaking change anywhere bumps the
minor, whatever else it carries. Judge an Astryx bump by what it changes, not
by its own version number: Astryx's patch releases have removed and renamed
things and changed rendering defaults (0.7.3 → 0.7.7, 0.7.11 → 0.7.17), so
most Astryx bumps are minor releases here.

ui-common's version does not follow Astryx's. Each release names the Astryx
version it ships instead: the `CHANGELOG.md` heading
(`## [0.2.0] - 2026-12-03 (Astryx 0.7.17)`) and the GitHub release title
(`v0.2.0 (Astryx 0.7.17)`) carry it.

1.0 comes when Astryx reaches 1.0, or when ui-common's public API has gone a
sustained period without a breaking change, whichever is first.

`main`'s `package.json` holds the last released version. Changes accumulate
under `## [Unreleased]` in `CHANGELOG.md`; the version and the heading move
only in the release pull request, which is merged and released right away
([From main](#from-main)).

0.2 went through prereleases (`0.2.0-alpha.0` … `0.2.0-alpha.21`) while its API
migrated onto Astryx; 0.2.0 ended them. An older line keeps getting patch
releases from its `release/<line>` branch
([Patching an older line](#patching-an-older-line)).

## Visual regression tests

`pnpm run test:visual:docker` renders every story in Chromium and compares it
with the screenshot committed under `test/visual/__screenshots__/`. Each
screenshot covers only what the story painted (text, and boxes with a
background, border or shadow, popovers included), not the empty page around it. CI runs the
same check in the `visual` job and uploads the differences as the `visual-diffs`
artifact when it fails.

Screenshots differ between operating systems and CPU architectures, so only
trust the container (Docker required; on Apple Silicon it runs emulated):

```sh
pnpm run test:visual:docker                          # compare
pnpm run test:visual:docker src/components/Board     # compare one path
pnpm run test:visual:docker -u                       # rewrite the baselines
pnpm run test:visual:docker src/components/Board -u  # put -u after the path
```

A new story has no baseline and fails CI until you add one. When a change
moves the painted area, the sizes differ and there is no diff image; compare
the actual screenshot with the reference instead. When a visual change
is intended, update the baselines and commit them with the change, so the
review shows the picture changing. Give a story that cannot be stable (it
animates on a timer, for example) `tags: ["no-vrt"]`.

Bumping `playwright` in `package.json` also means changing the image tag in
`.github/workflows/ci.yml` and regenerating the baselines.

## Pull requests

Run `pnpm run verify` before pushing. It is what CI runs. CI also installs the
packed tarball into the clean project under `fixture/` and builds it.

For a component admission, say in the description which product ships it
today and who does the move.

## Releasing

`main` releases the current line. An older line is patched on its own
`release/<line>` branch ([Patching an older line](#patching-an-older-line)).
`scripts/dist-tag.mjs` picks the npm dist-tag by comparing the version with
the one on `main`:

| Version                          | Dist-tag         |
| -------------------------------- | ---------------- |
| main's line                      | `latest`         |
| an older line, prerelease or not | `release-<line>` |
| a line ahead of main             | refused          |

A line is `<major>.<minor>` before 1.0 and `<major>` after. `main` releases
plain versions only. `next` carried 0.2's prereleases and is no longer moved
(it stays at `0.2.0-alpha.21`); `dist-tag.mjs` would still send a prerelease
of main's line there, but none is cut. The `alpha` tag, which 0.1 published
under before `release/0.1` existed, is not moved either.

### Canaries

Every merge to `main` that touches what ships publishes a canary of both
packages under the `canary` dist-tag, to npmjs and GitHub Packages, with
nothing committed. `scripts/canary-version.mjs` derives the version from the
last release, the newest `v*` tag reachable from the commit, not from
`package.json`: after `v0.2.0`, `0.2.1-canary-20261204094312-2ba8853ab`. It
sorts after `0.2.0` and before whichever release comes next, `0.2.1` or
`0.3.0`, and canaries sort by time. Between a release PR's merge and its tag,
`package.json` is ahead of the tag and is the base instead, so `canary` never
drops below `latest`. Try a merged change in a consumer before
the next release with `pnpm add @lablup/ui-common@canary` and
`@lablup/ui-common-cli@canary`, or pin the exact version. A canary is not a
release: it gets no `CHANGELOG.md` entry, tag or GitHub release.

A PR from a branch of this repository publishes a preview on every push, to
npmjs only, under `pr-<number>`, from the same base:
`0.2.1-pr-78-20261204094312-2ba8853ab`. A PR branched before the last release
and not rebased since is cut from the release before it, which can sort below
the consumer's version or carry an alpha base that `ui-common upgrade` does not
treat as a preview: rebase it before a consumer pins its preview. A comment on the PR
carries the exact version. A consumer PR pins it to verify the change before
this PR merges, then repins to the canary once it has (backend.ai-webui:
`pnpm run ui-common:pin pr-78`, later `… canary`). Fork and Dependabot PRs get
no preview.

A PR that registers an upgrade step does not touch the version. It keys the
step to the release that will carry it (`sync-astryx` picks the next minor;
a step for a change that is not breaking takes the next patch), which a
canary or preview of it sorts below. `ui-common upgrade` runs it anyway: with
a canary or preview as the target, every step the CLI registers above
`--from` runs ([The upgrade tool](#the-upgrade-tool)).

### From main

1. Open the release pull request: set the version in `package.json` and
   `packages/cli/package.json` ([Versioning](#versioning) picks it), and turn
   `## [Unreleased]` in `CHANGELOG.md` into
   `## [<version>] - <YYYY-MM-DD> (Astryx <version>)`, leaving an empty
   `## [Unreleased]` above it, and rekey any upgrade step keyed above the new
   version to it ([The upgrade tool](#the-upgrade-tool)). Nothing else goes in
   this pull request.
2. Merge to `main` and confirm CI is green, including the external install job.
3. Right after, create the GitHub release from `main`, tagged `v<version>`,
   titled `v<version> (Astryx <version>)`, with the `CHANGELOG.md` entry as
   its notes. It is the Latest release, not a prerelease:

   ```
   gh release create v0.2.1 --target main --title "v0.2.1 (Astryx 0.7.17)" --notes-file notes.md
   ```

   The publish workflow verifies that the tag matches both `package.json`
   files and refuses to publish on a mismatch.

4. The workflow runs in the `release` environment with `packages: write` and
   the built-in `GITHUB_TOKEN` for GitHub Packages, and npm trusted
   publishing (OIDC) for npmjs: each package's npmjs settings trust
   `lablup/ui-common`, workflow `publish.yml`, environment `release`.
   `release/0.1`'s own workflow still publishes with the `NPM_TOKEN` secret.
5. Check `npm view @lablup/ui-common dist-tags` and
   `npm view @lablup/ui-common-cli dist-tags`: `latest` is the new version.

### Patching an older line

0.1 is maintained on `release/0.1`, cut from `v0.1.0-alpha.23`, its last
release before `main` moved to 0.2. When `main` moves to a new line, cut the
outgoing line's branch from its last release tag:

```
git push origin v0.2.<last>:refs/heads/release/0.2
```

A patch carries fixes only: the "Patch" row of [Versioning](#versioning). No
new components, props or exports, and no Astryx bump.

1. **Fix.** Branch from `release/0.1` and open the pull request against it.
   If the bug is also on `main`, fix it there first and `git cherry-pick -x`
   the commit. 0.2 rebuilt every component on Astryx, so most 0.1 bugs exist
   only in 0.1: say in the pull request whether `main` is affected.
2. **Version.** In the same or a follow-up pull request against
   `release/0.1`, bump `package.json` and add the `CHANGELOG.md` entry there.
   0.1 has no plain release, so its patches continue the prerelease sequence
   (`0.1.0-alpha.24`, …); a line that has a plain release patches as
   `<line>.<n+1>` (`0.2.1`). Publishing refuses only a version ahead of
   `main`'s line, not one from another older line, so check the version
   before tagging.
3. **Release.** Create the GitHub release on the branch, never on `main`:

   ```
   gh release create v0.1.0-alpha.24 --target release/0.1 --prerelease --latest=false \
     --title v0.1.0-alpha.24 --notes-file notes.md
   ```

   `notes.md` holds the CHANGELOG entry.

   A release runs the publish workflow as it is at the tagged commit, so the
   branch's own `publish.yml` publishes, and it moves only `release-0.1`.
   `--latest=false` keeps GitHub's "Latest" badge on the current line.

4. **Check** `npm view @lablup/ui-common dist-tags`: `release-0.1` is the new
   version and `latest` did not move.
5. **Record it on main.** Copy the entry into `main`'s `CHANGELOG.md`, in
   version order below the 0.2 entries, so `main`'s changelog lists every
   release.

## Pre-public review

This repository is held to a public bar: no internal hostnames, credentials,
customer names, unreviewed fixtures, or assets whose redistribution rights
under Apache-2.0 have not been confirmed. Check comments and test fixtures too,
not just the implementation. Those are where internal details survive a copy.
