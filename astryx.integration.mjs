/**
 * What @lablup/ui-common contributes to the Astryx CLI (FR-4051).
 *
 * A consumer that lists @lablup/ui-common as a dependency gets this loaded
 * implicitly (Astryx CLI 0.6.1+): `astryx docs ui-common` serves the topic
 * below, `astryx search` finds it, and `astryx init --features agents`
 * appends the `agentDocs` lines to the managed agent block.
 *
 * `components` holds ui-common's component docs (`astryx component Modal`).
 * The CLI pairs each `{Name}.doc.mjs` with a same-stem `{Name}.tsx`, and
 * `doctor integration validate` fails a doc without one. The manifest cannot
 * point that source elsewhere, and the tarball ships no source, so each doc
 * sits beside a one-line `{Name}.tsx` that re-exports the component from the
 * package. `astryx swizzle` on one copies that line, not an implementation.
 *
 * `templates` holds ui-common's page and block templates
 * (`ui-common template list-page <dir>`), written against `@lablup/ui-common`
 * and lucide-react. The CLI checks that each `{id}.tsx` resolves through a
 * package subpath with a default export, so package.json exports
 * `./astryx/templates/*`. ui-common's CLI hides Astryx's own templates, which
 * import `@astryxdesign/*` directly (packages/cli/cli/templates.mjs).
 *
 * Identity (name, version) comes from package.json. Each root is shipped in
 * the tarball (see `files` in package.json). `pnpm run check:integration`
 * validates the manifest and proves the packed package carries it.
 *
 * @type {import('@astryxdesign/cli/authoring').AstryxIntegration}
 */
export default {
  docs: "./astryx/docs",
  components: "./astryx/components",
  templates: "./astryx/templates",
  agentDocs: {
    append: [
      "Import Astryx through @lablup/ui-common, never @astryxdesign/*: same subpaths (@lablup/ui-common/Button, /theme/tokens.stylex, /reset.css, /lab).",
      "Use Modal, not Dialog. ui-common hides Astryx Dialog (exports.exclude.json) so every product has one dialog surface.",
      "Theme with <Theme theme={lablupTheme}> from @lablup/ui-common/theme/lablup/built (pairs with theme.css). Declare @layer reset, theme, base, astryx-base, astryx-theme, ui-common, components, utilities; first.",
      "ui-common strings resolve through Astryx InternationalizationProvider: pass `await loadUiCommonMessages(locale)` from @lablup/ui-common/i18n-catalog in its messages (one locale per load; uiCommonMessages bundles all of them).",
      "ComplexSelector, and lab's Drawer, Tour, Stat, ChartTooltip and RadialTooltip, come from ui-common: fixed copies of Astryx's, same API and import paths. ComplexSelector adds hasClear/onClear; Stat adds deltaTooltip.",
      "Lab ChartTooltip/RadialTooltip draw their card as the dark ChartTooltipSurface: a custom render returns <ChartTooltipSurface title items /> or plain content, never a background of its own.",
      "Form controls (TextInput, Selector, Switch, ...) take no label/description/isRequired/status message: put them in Form.Item, which owns label, extra, rules, help. status is 'error'|'warning' (border only).",
      'Before hand-writing a page, run `ui-common build "<need>"` and scaffold from ui-common\'s templates: list-page, list-toolbar, tabbed-page, create-modal, detail-drawer, info-modal, settings-page, dashboard-board.',
    ],
  },
  issuesUrl: "https://github.com/lablup/ui-common/issues",
};
