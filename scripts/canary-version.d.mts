/** Types for the canary version rule, so tests can import it. */

export declare function canaryBase(tagVersion: string, packageVersion: string): string;

export declare function canaryVersion(
  version: string,
  timestamp: string,
  sha: string,
  channel?: string,
): string;
