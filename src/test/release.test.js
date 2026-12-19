import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test("the newest changelog entry matches the package version", () => {
  const { version } = JSON.parse(readFileSync("package.json", "utf8"));
  const changelog = readFileSync("CHANGELOG.md", "utf8");
  const newest = changelog.match(/^## \[(\d+\.\d+\.\d+)\]/m)?.[1];

  expect(newest).toBe(version);
});
