import { describe, expect, it } from "vitest";
import courses from "./courses.json";
import jobs from "./jobs.json";
import {
  findStaleContent,
  validateCourses,
  validateJobs,
} from "./contentChecks";

describe("content data", () => {
  it("courses.json has every required field, https links, and no duplicates", () => {
    expect(validateCourses(courses)).toEqual([]);
  });

  it("jobs.json has every required field, https links, and no duplicates", () => {
    expect(validateJobs(jobs)).toEqual([]);
  });

  it("reports a missing field and a non-https link", () => {
    const broken = {
      reviewedOn: "2026-01-01",
      entries: [{ ...courses.entries[0], name: "", url: "http://example.com" }],
    };
    expect(validateCourses(broken)).toEqual([
      'courses[mit-ocw]: missing "name"',
      "courses[mit-ocw]: url must start with https://",
    ]);
  });
});

describe("content freshness", () => {
  const data = {
    courses: { reviewedOn: "2026-10-24" },
    jobs: {
      reviewedOn: "2026-11-23",
      categories: [
        {
          sources: [
            {
              name: "Paused center",
              url: "https://a.example",
              detail: "Paused.",
              recheckBy: "2027-01-13",
            },
          ],
        },
      ],
    },
  };

  it("is quiet while reviews are recent and recheck dates are ahead", () => {
    expect(findStaleContent(data, new Date("2026-12-01"))).toEqual([]);
  });

  it("flags passed recheck dates and overdue reviews", () => {
    const stale = findStaleContent(data, new Date("2027-06-01"));
    expect(stale).toHaveLength(3);
    expect(stale[0]).toMatch(/^courses\.json was last reviewed 2026-10-24/);
    expect(stale[2]).toMatch(
      /^Paused center: recheck date 2027-01-13 has passed/,
    );
  });
});
