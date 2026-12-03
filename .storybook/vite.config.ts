import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { buildDefines } from "../scripts/build-defines.mjs";
import { cssAsBuilt } from "../scripts/css-build.mjs";

/**
 * Storybook's Vite config. Only what the components need at runtime: React,
 * the build constants the duplicate-copy warning reads (src/instance.ts), and
 * ui-common's stylesheets as the build emits them (scripts/css-build.mjs).
 */
export default defineConfig({
  plugins: [react(), cssAsBuilt()],
  define: buildDefines(),
});
