// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, describe, expect, it } from "vitest";
import CoursesPage from "../CoursesPage";
import HomePage from "../HomePage";
import JobsPage from "../JobsPage";

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

// jsdom has no layout, so color contrast is checked in a real browser
// instead (see REBUILD_TODO); everything structural is checked here:
// names, labels, roles, landmarks, heading order, list markup, and so on.
async function violations() {
  const { violations } = await axe.run(document.body, {
    rules: { "color-contrast": { enabled: false } },
  });
  return violations.map(
    (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
  );
}

describe.each([
  ["Home", HomePage, "/"],
  ["Courses", CoursesPage, "/courses/"],
  ["Courses (no results)", CoursesPage, "/courses/?query=zzzz"],
  ["Jobs", JobsPage, "/jobs/"],
  ["Jobs (search)", JobsPage, "/jobs/?q=cook"],
])("%s page", (_, Page, url) => {
  it("has no axe violations", async () => {
    window.history.replaceState(null, "", url);
    render(<Page />);
    expect(await violations()).toEqual([]);
  });
});
