/**
 * How the build transforms ui-common's own stylesheets, in one place, so
 * Storybook and the visual tests render the CSS a consumer receives.
 *
 * The build minifies each emitted stylesheet with Lightning CSS for
 * `CSS_TARGET`. Left alone, Lightning CSS lowers `light-dark()` for those
 * browsers into `--lightningcss-light` / `--lightningcss-dark` variables that
 * only a bundler's own polyfill defines, which made the Tooltip bubble ship
 * transparent (#184). Astryx ships `light-dark()` as is and consumers keep it,
 * so it is excluded here.
 */
import { Features, browserslistToTargets, transform } from "lightningcss";

/** es2022's browsers, as Vite maps `build.target: "es2022"`. */
export const CSS_TARGET = Object.freeze([
  "chrome94",
  "edge94",
  "safari16.4",
  "ios16.4",
  "firefox93",
  "opera80",
]);

/** Vite's `css.lightningcss` for the build. */
export const LIGHTNINGCSS_OPTIONS = Object.freeze({ exclude: Features.LightDark });

const BROWSERSLIST_NAMES = { ios: "ios_saf" };

/** `CSS_TARGET` as Lightning CSS targets. */
export function lightningcssTargets() {
  return browserslistToTargets(
    CSS_TARGET.map((entry) => {
      const [, name = "", version = ""] = /^([a-z]+)([\d.]+)$/.exec(entry) ?? [];
      return `${BROWSERSLIST_NAMES[name] ?? name} ${version}`;
    }),
  );
}

/**
 * Transforms one stylesheet as the build does, without minifying.
 *
 * @param {string} filename
 * @param {string} code
 */
export function transformAsBuilt(filename, code) {
  return new TextDecoder().decode(
    transform({
      ...LIGHTNINGCSS_OPTIONS,
      targets: lightningcssTargets(),
      filename,
      code: Buffer.from(code),
      minify: false,
    }).code,
  );
}

/**
 * A Vite plugin that gives Storybook and the visual tests ui-common's own
 * stylesheets as the build emits them, so a story renders the CSS a consumer
 * gets: a feature the build lowers into something the consumer cannot
 * resolve fails a story, not only a consumer's app. Only the sheets the build
 * minifies are touched; the theme and token sheets ship verbatim.
 *
 * @returns {import("vite").Plugin}
 */
export function cssAsBuilt() {
  return {
    name: "ui-common:css-as-built",
    enforce: "pre",
    transform(code, id) {
      const [path = ""] = id.split("?");
      if (!/\/src\/(components|formControls|forks)\/.*\.css$/.test(path)) return;
      return { code: transformAsBuilt(path, code), map: null };
    },
  };
}
