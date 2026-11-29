import courseData from "../../data/courses.json";

const catalog = courseData.entries;
export const coursesReviewedOn = courseData.reviewedOn;

export const ALL_SUBJECTS = "All";
export const ALL_PLATFORMS = "All platforms";
export const ALL_ACCESS = "All access";
export const RESULT_LIMIT = 6;

export const defaultFilters = {
  query: "",
  subject: ALL_SUBJECTS,
  platform: ALL_PLATFORMS,
  access: ALL_ACCESS,
};

/** Delivery platform, inferred from well-known URLs when not set explicitly. */
export function platformFor(item) {
  if (item.platform) return item.platform;
  if (item.url.includes("ocw.mit.edu")) return "MIT OpenCourseWare";
  if (item.url.includes("oyc.yale.edu")) return "Open Yale Courses";
  if (item.url.includes("open.edu/openlearn")) return "OpenLearn";
  if (item.url.includes("pll.harvard.edu")) return "Harvard Online";
  return item.institution;
}

export function matchesAccess(item, access) {
  if (access === ALL_ACCESS) return true;
  if (access === "Completely free") return item.access === access;
  return /free learning|audit/i.test(item.access);
}

export function hasActiveFilters(filters) {
  return Object.keys(defaultFilters).some(
    (key) => filters[key] !== defaultFilters[key],
  );
}

export function filterCourses(items, { query, subject, platform, access }) {
  const needle = query.trim().toLowerCase();
  return items.filter(
    (item) =>
      (!needle ||
        `${item.name} ${item.institution} ${platformFor(item)} ${item.description} ${item.subjects.join(" ")}`
          .toLowerCase()
          .includes(needle)) &&
      (subject === ALL_SUBJECTS || item.subjects.includes(subject)) &&
      (platform === ALL_PLATFORMS || platformFor(item) === platform) &&
      matchesAccess(item, access),
  );
}

const unique = (values) => Array.from(new Set(values)).sort();

export const portals = catalog.filter((item) => item.kind === "portal");
export const courses = catalog.filter((item) => item.kind === "course");

export const subjectOptions = [
  ALL_SUBJECTS,
  ...unique(catalog.flatMap((item) => item.subjects)),
];
export const platformOptions = [
  ALL_PLATFORMS,
  ...unique(courses.map(platformFor)),
];
export const accessOptions = [
  ALL_ACCESS,
  "Completely free",
  "Free learning / audit",
];

/** Valid values per filter, used to ignore unknown values in a shared URL. */
export const filterOptions = {
  subject: subjectOptions,
  platform: platformOptions,
  access: accessOptions,
};
