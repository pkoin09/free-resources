// Builds outbound searches on external job sites from the visitor's role,
// area, and posting-date choices. Nothing here fetches or verifies listings.

export const DEFAULT_AREA = "San Francisco Bay Area";
export const DEFAULT_DAYS = 7;

export const areaOptions = [
  { value: DEFAULT_AREA, label: "Across the corridor" },
  { value: "San Jose, CA", label: "San Jose" },
  { value: "Mountain View, CA", label: "Peninsula / Mountain View" },
  { value: "San Francisco, CA", label: "San Francisco" },
  { value: "Oakland, CA", label: "Oakland" },
];

export const postedWithinOptions = [
  { value: 7, label: "Posted in the past week" },
  { value: 1, label: "Posted in the past 24 hours" },
  { value: 30, label: "Posted in the past month" },
  { value: 0, label: "Any posting date" },
];

export const searchResultsIntro =
  "These links send your search to each outside site. Their listings may be current, outdated, duplicated, or unsuitable; confirm details with the employer.";

const searchSites = [
  {
    name: "CalJOBS",
    status: "California state job search",
    detail:
      "Official California job-search system. Enter your keyword and location on CalJOBS; date range may need to be set there.",
    highlight: true,
    dateFilter: "manual-note",
    makeUrl: () => "https://www.caljobs.ca.gov/",
  },
  {
    name: "Indeed",
    status: "Broad results · verify location and duplicates",
    detail:
      "Indeed searches across employer and aggregated postings. Confirm the posting date, exact worksite, and employer application page.",
    dateFilter: "exact",
    makeUrl: (term, area, days) => {
      const params = new URLSearchParams({ q: term, l: area });
      if (days) params.set("fromage", days);
      return `https://www.indeed.com/jobs?${params}`;
    },
  },
  {
    name: "LinkedIn Jobs",
    status: "Account prompts may appear · local mix varies",
    detail:
      "Search LinkedIn Jobs for this role and area. Our initial review found it more promising for professional and skilled roles; check listing freshness.",
    dateFilter: "exact",
    makeUrl: (term, area, days) => {
      const params = new URLSearchParams({ keywords: term, location: area });
      if (days) params.set("f_TPR", `r${days * 86400}`);
      return `https://www.linkedin.com/jobs/search/?${params}`;
    },
  },
  {
    name: "ZipRecruiter",
    status: "Supplemental · verify employer and pay",
    detail:
      "Search role and area on ZipRecruiter. Results may include duplicates, recruiter reposts, or estimated pay.",
    dateFilter: "manual",
    makeUrl: (term, area) =>
      `https://www.ziprecruiter.com/jobs-search?${new URLSearchParams({ search: term, location: area })}`,
  },
  {
    name: "Google Jobs search",
    status: "Search result quality not fully reviewed",
    detail:
      "Search Google for openings matching this role and area. Open the original employer posting and verify it is still active.",
    dateFilter: "page",
    makeUrl: (term, area, days) => {
      const params = new URLSearchParams({ q: `jobs ${term} near ${area}` });
      if (days)
        params.set("tbs", days <= 1 ? "qdr:d" : days <= 7 ? "qdr:w" : "qdr:m");
      return `https://www.google.com/search?${params}`;
    },
  },
];

function statusFor(site, days) {
  if (!days) return site.status;
  if (site.dateFilter === "exact") {
    const range = days === 1 ? "24 hours" : `${days} days`;
    return `${site.status} · posted in past ${range}`;
  }
  if (site.dateFilter === "page") {
    return `${site.status} · page freshness filter; check job date`;
  }
  return `${site.status} · date filter may need setting`;
}

/** One source row per external site, ready for the source list. */
export function buildJobSearches(
  term,
  area = DEFAULT_AREA,
  days = DEFAULT_DAYS,
) {
  return searchSites.map((site) => ({
    name: site.name,
    region: area,
    detail:
      days && site.dateFilter === "manual-note"
        ? `${site.detail} Apply a date filter on the site if available.`
        : site.detail,
    highlight: Boolean(site.highlight),
    url: site.makeUrl(term, area, days),
    status: statusFor(site, days),
  }));
}
