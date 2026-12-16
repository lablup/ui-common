import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import storybook from "eslint-plugin-storybook";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "dist",
      "coverage",
      "fixture/node_modules",
      "fixture/dist",
      "storybook-static",
      // `astryx theme build` output, committed as generated.
      "src/theme/*/built/**",
      // Consumer code the upgrade and adopt codemods run on, and their expected output.
      "packages/cli/test/*/fixtures/**",
      // Agent worktrees: other checkouts of this repository, with their own dist.
      ".claude/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: { "react-hooks": reactHooks },
    rules: {
      // The two classic hook rules, as eslint-plugin-react-hooks 6 recommended
      // them. Its 7.x `recommended` also turns on the React Compiler rules
      // (refs, set-state-in-effect, immutability, ...); adopting those is a
      // separate change, since they flag code here and in the Astryx forks.
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],
      // The boundary this package sells is "no product code". The dedicated
      // script in scripts/check-boundary.mjs covers the cases a resolver
      // cannot see; this catches the ones it can.
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@lablup/ui-ai", "@lablup/ui-ai/*"],
              message:
                "The public package must never depend on the private AI package.",
            },
            {
              group: ["@/*"],
              message: "Product path aliases do not exist outside the source product.",
            },
            {
              group: ["react-i18next", "i18next"],
              message:
                "Labels are props supplied by the consumer, not resolved from a locale bundle.",
            },
          ],
        },
      ],
    },
  },
  {
    // The form engine keeps antd's form types, whose store and values are
    // `any` by design (`Store = any`, `StoreValue = any`); narrowing them
    // would break code written against antd's form.
    files: ["src/components/Form/**"],
    rules: { "@typescript-eslint/no-explicit-any": "off" },
  },
  ...storybook.configs["flat/recommended"],
  {
    // Storybook's own config runs in Node (main.ts, vite.config.ts).
    files: [".storybook/main.ts", ".storybook/vite.config.ts"],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["**/*.test.{ts,tsx}", "src/test/**"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  {
    files: [
      "scripts/**/*.mjs",
      ".github/scripts/**/*.mjs",
      "packages/cli/{bin,cli,codemods,scripts}/**/*.mjs",
      "*.config.{js,ts}",
    ],
    languageOptions: { globals: globals.node },
  },
);
