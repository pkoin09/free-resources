import catalog from "../../data/courses.json";

// 02 course index subjects filters
const subjects = [
  "All",
  ...Array.from(new Set(catalog.flatMap((item) => item.subjects))).sort(),
];

// 02 course index access filters
const accessOptions = [
  "All access",
  "Completely free",
  "Free learning / audit",
];

// 02 course index access filter matches
const matchesAccess = (item, access) =>
  access === "All access" ||
  (access === "Completely free"
    ? item.access === access
    : /free learning|audit/i.test(item.access));

// 02 course index platform for
const platformFor = (item) =>
  item.platform ||
  (item.url.includes("ocw.mit.edu")
    ? "MIT OpenCourseWare"
    : item.url.includes("oyc.yale.edu")
      ? "Open Yale Courses"
      : item.url.includes("open.edu/openlearn")
        ? "OpenLearn"
        : item.url.includes("pll.harvard.edu")
          ? "Harvard Online"
          : item.institution);


export { accessOptions, catalog, matchesAccess, platformFor, subjects };
