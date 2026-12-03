/**
 * The version a merge to `main` publishes under the `canary` dist-tag, and a
 * same-repository PR under `pr-<number>` (the channel then replaces `canary`).
 *
 * The base is the last release: the newest `v*` tag reachable from the
 * commit (publish.yml), not `package.json`, which moves only in the release
 * PR. A plain release has no prerelease to extend, so its canary hangs off
 * the next patch: `0.2.0` → `0.2.1-canary-20261204094312-2ba8853ab`. That
 * sorts after the release it was cut on top of and before whichever release
 * comes next (`0.2.1` or `0.3.0`), and canaries sort by time. A prerelease
 * base gets one extra identifier instead
 * (`0.2.0-alpha.19.canary-…`, between `alpha.19` and `alpha.20`). Nothing is
 * committed; the version exists only in the published tarballs.
 *
 * Usage: node scripts/canary-version.mjs <release version> <YYYYMMDDHHmmss> <sha> [channel]
 */

import { pathToFileURL } from "node:url";

const SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/;

/**
 * @param {string} version the last release, without the tag's `v`
 * @param {string} timestamp the commit time in UTC, `YYYYMMDDHHmmss`
 * @param {string} sha the commit hash; its first nine characters are used
 * @param {string} [channel] `canary`, or `pr-<number>` for a PR preview
 */
export function canaryVersion(version, timestamp, sha, channel = "canary") {
  const match = SEMVER.exec(version);
  if (!match) throw new Error(`Not a semver version: ${JSON.stringify(version)}`);
  if (!/^\d{14}$/.test(timestamp)) {
    throw new Error(`Not a YYYYMMDDHHmmss timestamp: ${JSON.stringify(timestamp)}`);
  }
  if (!/^[0-9a-f]{9,40}$/.test(sha)) {
    throw new Error(`Not a commit hash: ${JSON.stringify(sha)}`);
  }
  if (!/^(canary|pr-[1-9]\d*)$/.test(channel)) {
    throw new Error(`Not a canary channel: ${JSON.stringify(channel)}`);
  }

  const suffix = `${channel}-${timestamp}-${sha.slice(0, 9)}`;
  const [, major, minor, patch, prerelease] = match;
  return prerelease
    ? `${major}.${minor}.${patch}-${prerelease}.${suffix}`
    : `${major}.${minor}.${Number(patch) + 1}-${suffix}`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [version, timestamp, sha, channel] = process.argv.slice(2);
  if (!version || !timestamp || !sha) {
    console.error(
      "Usage: node scripts/canary-version.mjs <release version> <YYYYMMDDHHmmss> <sha> [channel]",
    );
    process.exit(2);
  }
  console.log(canaryVersion(version, timestamp, sha, channel));
}
