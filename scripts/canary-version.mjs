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
 * Between a release PR's merge and its tag, `package.json` is already the
 * release while the tag is the one before it; `canaryBase` then takes
 * `package.json`, so `canary` never drops below the release it follows.
 *
 * Usage: node scripts/canary-version.mjs <release version> <YYYYMMDDHHmmss> <sha> [channel]
 *        node scripts/canary-version.mjs --base <last tag's version> <package.json version>
 */

import { pathToFileURL } from "node:url";

const SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/;

/** Semver precedence of two versions `SEMVER` accepts. */
function compare(a, b) {
  const [, ...x] = /** @type {RegExpExecArray} */ (SEMVER.exec(a));
  const [, ...y] = /** @type {RegExpExecArray} */ (SEMVER.exec(b));
  for (let i = 0; i < 3; i++) {
    if (Number(x[i]) !== Number(y[i])) return Number(x[i]) - Number(y[i]);
  }
  if (!x[3] || !y[3]) return (y[3] ? 1 : 0) - (x[3] ? 1 : 0);
  const p = x[3].split(".");
  const q = y[3].split(".");
  for (let i = 0; i < Math.max(p.length, q.length); i++) {
    if (p[i] === undefined) return -1;
    if (q[i] === undefined) return 1;
    const np = /^\d+$/.test(p[i]);
    const nq = /^\d+$/.test(q[i]);
    if (np && nq && Number(p[i]) !== Number(q[i])) return Number(p[i]) - Number(q[i]);
    if (np !== nq) return np ? -1 : 1;
    if (p[i] !== q[i]) return p[i] < q[i] ? -1 : 1;
  }
  return 0;
}

/**
 * The version a canary or preview is cut from: the last release tag's, unless
 * `package.json` is ahead of it (a merged release PR whose tag is not there
 * yet).
 *
 * @param {string} tagVersion the newest `v*` tag reachable from the commit, without the `v`
 * @param {string} packageVersion the version in `package.json` at the commit
 */
export function canaryBase(tagVersion, packageVersion) {
  for (const v of [tagVersion, packageVersion]) {
    if (!SEMVER.test(v)) throw new Error(`Not a semver version: ${JSON.stringify(v)}`);
  }
  return compare(packageVersion, tagVersion) > 0 ? packageVersion : tagVersion;
}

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
  if (process.argv[2] === "--base") {
    const [tagVersion, packageVersion] = process.argv.slice(3);
    if (!tagVersion || !packageVersion) {
      console.error(
        "Usage: node scripts/canary-version.mjs --base <last tag's version> <package.json version>",
      );
      process.exit(2);
    }
    console.log(canaryBase(tagVersion, packageVersion));
    process.exit(0);
  }
  const [version, timestamp, sha, channel] = process.argv.slice(2);
  if (!version || !timestamp || !sha) {
    console.error(
      "Usage: node scripts/canary-version.mjs <release version> <YYYYMMDDHHmmss> <sha> [channel]",
    );
    process.exit(2);
  }
  console.log(canaryVersion(version, timestamp, sha, channel));
}
