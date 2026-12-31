# ui-common upgrade report

`ui-common upgrade` 0.1.0-alpha.7 → 0.2.0-alpha.0 (@lablup/ui-common-cli <version>).

Ran the codemods over 4 files under `src`; searched 4 files under the project root for manual-review findings.

## Action required

- **Load @lablup/ui-common's stylesheets.** Nothing in this project loads them, and the upgrade found no entry script to import them from (no index.html module script, package.json `main`, or `src/main.*` / `src/index.*`). 0.1 components loaded their own CSS; 0.2 components load none, so the app renders unstyled until its entry stylesheet starts with: `@layer reset, theme, base, astryx-base, astryx-theme, ui-common, components, utilities; @import "@lablup/ui-common/reset.css"; @import "@lablup/ui-common/astryx.css"; @import "@lablup/ui-common/theme/lablup/theme.css"; @import "@lablup/ui-common/ui-common.css"; @import "@lablup/ui-common/legacy-tokens.css";`
- **Wrap the app in `<Theme theme={lablupTheme}>` (`import { Theme } from "@lablup/ui-common"`, `import { lablupTheme } from "@lablup/ui-common/theme/lablup/built"`).** No module uses `<Theme>`, and the upgrade found no `createRoot(…).render(…)` to wrap. Without it Astryx components get no theme; pass `mode` ("light" | "dark" | "system", the default) where the app switches colour schemes.

## Summary

| | Count |
|---|---:|
| Files changed | 1 |
| package.json changed | yes |
| TODO markers left in code | 10 |
| Manual-review findings | 10 |

## Steps

- 0.2.0-alpha.0: 0.1 → 0.2: ui-common on Astryx

## Changed files

- `src/pages/ModelsPage.tsx`: +65 −23, components

## package.json

- dependencies["@lablup/ui-common"]: "0.1.0-alpha.7" → "0.2.0-alpha.0".
- added @lablup/ui-common-cli 0.2.0-alpha.0 to devDependencies: the `ui-common` bin ships in its own package since 0.2, released at the same version as @lablup/ui-common.
- added @stylexjs/stylex ^0.19.0 to dependencies.

## Manual review

### TODO markers (10)

Each is a `TODO(ui-common-upgrade)` comment in the code, above the call it is about. Resolve it, then delete the comment.

- `src/pages/ModelsPage.tsx:10` type StatusKind was removed with StatusTag in 0.2 and has no Astryx counterpart.
- `src/pages/ModelsPage.tsx:44` props spread into <Button> are not migrated; check them against Astryx Button's props.
- `src/pages/ModelsPage.tsx:45` shape="circle", inline and active have no counterpart.
- `src/pages/ModelsPage.tsx:46` `label` is required. A non-string child needs `label` for the accessible name and the node as children.
- `src/pages/ModelsPage.tsx:51` state (loading | active | disabled | warning) has no Card counterpart; express it in the content, or use ClickableCard isDisabled for disabled.
- `src/pages/ModelsPage.tsx:58` variant="primary" has no semantic Badge variant; pick `info` or a colour variant such as `orange`.
- `src/pages/ModelsPage.tsx:60` StatusDot renders only the dot; `label` becomes its accessible name. StatusLabel (ui-common after 0.3.0) keeps the visible text. Without it: <HStack gap={1}><StatusDot variant=... label={label} /><Text>{label}</Text></HStack>.
- `src/pages/ModelsPage.tsx:73` StatusDot renders only the dot; `label` becomes its accessible name. StatusLabel (ui-common after 0.3.0) keeps the visible text. Without it: <HStack gap={1}><StatusDot variant=... label={label} /><Text>{label}</Text></HStack>.
- `src/pages/ModelsPage.tsx:75` size and animated have no counterpart.
- `src/pages/ModelsPage.tsx:88` variant (default | installed | available) maps to Card variant by intent: default -> "muted", installed -> "default", available -> "muted".

### CSS selectors on 0.1 class names (2)

A removed component's classes are gone: Astryx renders its own. Restyle through the component's props, the theme, or your `components` layer. A kept component's classes were renamed to `uic-` names (shown as →), but its markup was rebuilt on Astryx, so check the selector still means what it did. Generic names (`.button`, `.select`) may be your own classes: skip those.

| Where | What | Detail |
|---|---|---|
| `src/themes/violet.css:7` | `[data-theme="violet-light"] .button--primary:hover` | .button--primary (Button): gone |
| `src/themes/violet.css:11` | `.drawer__content, .my-panel` | .drawer__content (Drawer): gone |

### DOM hooks on 0.1 class names (1)

Scripts that find 0.1 markup by class stop matching. Use a ref, a data-testid, or the Astryx component's own API.

| Where | What | Detail |
|---|---|---|
| `src/chat/InputPopup.tsx:7` | `if (target.closest(".select__dropdown--portal")) return;` | .select__dropdown--portal (Select): gone |

### Tests querying 0.1 class names (2)

Query by role, label or data-testid instead.

| Where | What | Detail |
|---|---|---|
| `src/pages/ModelsPage.test.tsx:12` | `expect(container.querySelector(".button--primary")).not.toBeNull();` | .button--primary (Button): gone |
| `src/pages/ModelsPage.test.tsx:13` | `expect(container.firstChild).toHaveClass("page-layout");` | .page-layout → .uic-page-layout (PageLayout) |

### Module mocks of @lablup/ui-common (1)

A mock of the root barrel now stands in for all of Astryx too, and mocked names such as Button, Badge or Select no longer match what the code imports (Astryx's, from their own subpaths). Re-check every mock factory.

| Where | What | Detail |
|---|---|---|
| `src/pages/ModelsPage.test.tsx:5` | `vi.mock("@lablup/ui-common", async (importOriginal) => ({` | @lablup/ui-common |

### Custom properties that collide with Astryx tokens (3)

Astryx declares the same name. Whichever rule wins the cascade now restyles both your CSS and Astryx's components. Rename yours, or set it through a theme (`defineTheme`) on purpose.

| Where | What | Detail |
|---|---|---|
| `src/chat/InputPopup.tsx:11` | `document.documentElement.style.setProperty("--color-error", "#c82333");` | --color-error |
| `src/themes/violet.css:3` | `[data-theme="violet-light"] { --color-border: #e0dcf5 }` | --color-border |
| `src/themes/violet.css:4` | `[data-theme="violet-light"] { --color-text-primary: #1b1535 }` | --color-text-primary |

### 0.1 theme switches and theme selectors (1)

0.1 switched themes by stylesheet and `html[data-theme="orange-…"]`. In 0.2 `<Theme theme={lablupTheme} mode=…>` owns `html[data-theme]` and sets it to `light` or `dark`, so code that writes another value fights it, and selectors on another value never match.

| Where | What | Detail |
|---|---|---|
| `src/themes/violet.css:1` | `[data-theme="violet-light"] {` | data-theme = "violet-light" (2 selectors in this file): `<Theme>` only ever sets `html[data-theme]` to "light" or "dark": select on `html[data-theme="dark"]` (or "light"), and put brand colours in the theme. |

### 0.1 class names your own CSS also defines (lower confidence) (0)

None.

### Local wrappers around 0.1 components (0)

None.

### 0.1 stylesheet paths left in place (0)

None.

## Notes

- Badge → Badge (@lablup/ui-common/Badge); or Token (@lablup/ui-common/Token) when the badge is a removable or clickable chip rather than a status label. variant="primary" has no semantic Badge variant; pick `info` or a colour variant such as `orange`. size (small | medium) has no Badge counterpart; drop it. The .badge / .badge--* classes are gone; Astryx's stable class is .astryx-badge.
- BaseCard → Card (@lablup/ui-common/Card); or ClickableCard (@lablup/ui-common/ClickableCard) when the card has onClick or clickable; ClickableCard requires a `label` (take it from ariaLabel). variant (default | installed | available) maps to Card variant by intent: default -> "muted", installed -> "default", available -> "muted". state (loading | active | disabled | warning) has no Card counterpart; express it in the content, or use ClickableCard isDisabled for disabled. direction="row" has no Card counterpart; wrap the children in an HStack. hoverable, clickable, onKeyDown, role and tabIndex: ClickableCard owns hover, focus and keyboard activation. The .base-card classes and the --corner-accent-color property are gone.
- Button → Button (@lablup/ui-common/Button); or IconButton (@lablup/ui-common/IconButton) when iconOnly is set; the accessible name moves from ariaLabel to label. `label` is required. A non-string child needs `label` for the accessible name and the node as children. variant="success" has no Button variant; use primary. iconPosition="right" becomes `endContent` (an Icon or Badge element only). shape="circle", inline and active have no counterpart. The .button / .button--* classes are gone; Astryx's stable class is .astryx-button.
- ProgressBar → ProgressBar (@lablup/ui-common/ProgressBar). value={null} becomes isIndeterminate (and no value). `label` is required and is the accessible name; the old visible `label` text maps to it with isLabelHidden when it was not shown. size and animated have no counterpart. The .progress-bar classes are gone.
- StatusTag → StatusDot (@lablup/ui-common/StatusDot). StatusDot renders only the dot; `label` becomes its accessible name. StatusLabel (ui-common after 0.3.0) keeps the visible text. Without it: <HStack gap={1}><StatusDot variant=... label={label} /><Text>{label}</Text></HStack>. size has no counterpart. The .status-tag classes and data-testid="status-tag-indicator" are gone.
- Tooltip → Tooltip (@lablup/ui-common/Tooltip). toggleable, tooltipId, tabIndex and contentClassName have no counterpart; Astryx Tooltip handles focus and touch itself (focusTrigger, touchTrigger). The .tooltip classes are gone.
- Products' own `--token-*` reads were not rewritten: they belong to your token system. `legacy-tokens.css` keeps them resolving until 0.3.
- 2 `var(--token-*)` reads left as they are. `@lablup/ui-common/legacy-tokens.css` declares the 0.1 names (deprecated, removed in 0.3).
