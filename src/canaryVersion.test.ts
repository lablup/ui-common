import { canaryBase, canaryVersion } from "../scripts/canary-version.mjs";

const SHA = "2ba8853ab0123456789abcdef0123456789abcde";

describe("canaryVersion", () => {
  it("extends a prerelease base with one identifier", () => {
    expect(canaryVersion("0.2.0-alpha.19", "20261019094312", SHA)).toBe(
      "0.2.0-alpha.19.canary-20261019094312-2ba8853ab",
    );
  });

  it("hangs a release's canary off the next patch", () => {
    expect(canaryVersion("0.2.0", "20261019094312", SHA)).toBe(
      "0.2.1-canary-20261019094312-2ba8853ab",
    );
  });

  it("names a PR preview after its PR", () => {
    expect(canaryVersion("0.2.0", "20261019094312", SHA, "pr-78")).toBe(
      "0.2.1-pr-78-20261019094312-2ba8853ab",
    );
    expect(canaryVersion("0.2.0-alpha.19", "20261019094312", SHA, "pr-78")).toBe(
      "0.2.0-alpha.19.pr-78-20261019094312-2ba8853ab",
    );
  });

  it("cuts from the last tag unless package.json is ahead of it", () => {
    expect(canaryBase("0.2.0", "0.2.0")).toBe("0.2.0");
    // A release PR merged, its tag not created yet.
    expect(canaryBase("0.2.0", "0.3.0")).toBe("0.3.0");
    expect(canaryBase("0.2.0-alpha.21", "0.2.0")).toBe("0.2.0");
    // package.json behind the tag (a branch that missed the release PR).
    expect(canaryBase("0.2.0", "0.2.0-alpha.22")).toBe("0.2.0");
    expect(canaryBase("0.2.0-alpha.21", "0.2.0-alpha.3")).toBe("0.2.0-alpha.21");
    expect(() => canaryBase("v0.2.0", "0.2.0")).toThrow(/Not a semver/);
  });

  it("refuses malformed input", () => {
    expect(() => canaryVersion("v0.2.0", "20261019094312", SHA)).toThrow(
      /Not a semver/,
    );
    expect(() => canaryVersion("0.2.0", "2026-10-19", SHA)).toThrow(/timestamp/);
    expect(() => canaryVersion("0.2.0", "20261019094312", "HEAD")).toThrow(
      /commit hash/,
    );
    expect(() => canaryVersion("0.2.0", "20261019094312", SHA, "next")).toThrow(
      /channel/,
    );
  });
});
