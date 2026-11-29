import { describe, expect, it } from "vitest";
import jobData from "../../data/jobs.json";

const { categories } = jobData;
import { buildJobSearches } from "./jobSearch";

const byName = (results) => Object.fromEntries(results.map((r) => [r.name, r]));

describe("job searches", () => {
  it("builds date-filtered URLs for sites that support them", () => {
    const sites = byName(buildJobSearches("cook", "Oakland, CA", 7));
    expect(sites.Indeed.url).toBe(
      "https://www.indeed.com/jobs?q=cook&l=Oakland%2C+CA&fromage=7",
    );
    expect(sites["LinkedIn Jobs"].url).toContain("f_TPR=r604800");
    expect(sites["Google Jobs search"].url).toContain("tbs=qdr%3Aw");
    expect(sites.Indeed.status).toMatch(/posted in past 7 days$/);
    expect(sites["LinkedIn Jobs"].status).toMatch(/posted in past 7 days$/);
    expect(sites.ZipRecruiter.status).toMatch(/date filter may need setting$/);
    expect(sites.CalJOBS.detail).toMatch(
      /Apply a date filter on the site if available\.$/,
    );
    expect(sites.CalJOBS.highlight).toBe(true);
  });

  it("says 24 hours for a one-day range and omits date filters for any date", () => {
    expect(
      byName(buildJobSearches("cook", "Oakland, CA", 1)).Indeed.status,
    ).toMatch(/past 24 hours$/);
    const anyDate = byName(buildJobSearches("cook", "Oakland, CA", 0));
    expect(anyDate.Indeed.url).not.toContain("fromage");
    expect(anyDate.Indeed.status).toBe(
      "Broad results · verify location and duplicates",
    );
    expect(anyDate.CalJOBS.detail).not.toMatch(/Apply a date filter/);
  });

  it("keeps every category's sources complete with unique links", () => {
    expect(categories).toHaveLength(6);
    for (const category of categories) {
      expect(category.sources).toHaveLength(10);
      const urls = category.sources.map((s) => s.url);
      expect(new Set(urls).size).toBe(urls.length);
      for (const source of category.sources) {
        expect(source.url).toMatch(/^https:\/\//);
        expect(
          source.name && source.region && source.detail && source.status,
        ).toBeTruthy();
      }
    }
  });
});
