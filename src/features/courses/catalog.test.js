import { describe, expect, it } from "vitest";
import {
  courses,
  defaultFilters,
  filterCourses,
  hasActiveFilters,
  platformFor,
  platformOptions,
  subjectOptions,
} from "./catalog";

const filter = (patch) =>
  filterCourses(courses, { ...defaultFilters, ...patch });

describe("course catalog", () => {
  it("lists every course with the default filters", () => {
    expect(filter({})).toHaveLength(courses.length);
    expect(hasActiveFilters(defaultFilters)).toBe(false);
  });

  it("matches keywords case-insensitively across name and subjects", () => {
    const results = filter({ query: "  PSYCHOLOGY " });
    expect(results.length).toBeGreaterThan(0);
    expect(hasActiveFilters({ ...defaultFilters, query: "x" })).toBe(true);
  });

  it("narrows by subject and platform", () => {
    const [subject] = subjectOptions.slice(1);
    expect(filter({ subject }).every((c) => c.subjects.includes(subject))).toBe(
      true,
    );
    const [platform] = platformOptions.slice(1);
    expect(filter({ platform }).every((c) => platformFor(c) === platform)).toBe(
      true,
    );
  });

  it("separates completely free from free-to-audit access", () => {
    expect(
      filter({ access: "Completely free" }).every(
        (c) => c.access === "Completely free",
      ),
    ).toBe(true);
    expect(
      filter({ access: "Free learning / audit" }).every((c) =>
        /free learning|audit/i.test(c.access),
      ),
    ).toBe(true);
  });

  it("infers platforms from official URLs", () => {
    expect(
      platformFor({ url: "https://ocw.mit.edu/x", institution: "MIT" }),
    ).toBe("MIT OpenCourseWare");
    expect(
      platformFor({ url: "https://x.org", institution: "Y", platform: "edX" }),
    ).toBe("edX");
    expect(platformFor({ url: "https://x.org", institution: "Y" })).toBe("Y");
  });
});
