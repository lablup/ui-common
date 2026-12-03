/** Types for scripts/css-build.mjs, so the Vite configs and tests can import it. */

export declare const CSS_TARGET: readonly string[];
export declare const LIGHTNINGCSS_OPTIONS: Readonly<{ exclude: number }>;
export declare function lightningcssTargets(): import("lightningcss").Targets;
export declare function transformAsBuilt(filename: string, code: string): string;
export declare function cssAsBuilt(): import("vite").Plugin;
