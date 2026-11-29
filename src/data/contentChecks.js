// Shape and freshness checks for the content files in src/data/.
// Used by the unit tests (shape) and by scripts/check-content.js on a
// weekly schedule (freshness), so both agree on what "valid" means.

export const REVIEW_INTERVAL_DAYS = 180;

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isText = (value) => typeof value === "string" && value.trim() !== "";
const isHttps = (value) => isText(value) && /^https:\/\/\S+$/.test(value);
const isDate = (value) =>
  DATE.test(value ?? "") && !Number.isNaN(Date.parse(value));

function requireFields(item, fields, where, problems) {
  for (const field of fields) {
    if (!isText(item[field])) problems.push(`${where}: missing "${field}"`);
  }
  if ("url" in item && !isHttps(item.url)) {
    problems.push(`${where}: url must start with https://`);
  }
  if ("recheckBy" in item && !isDate(item.recheckBy)) {
    problems.push(`${where}: recheckBy must be YYYY-MM-DD`);
  }
}

/** Shape problems in courses.json; an empty list means it is valid. */
export function validateCourses(data) {
  const problems = [];
  if (!isDate(data.reviewedOn))
    problems.push("courses: reviewedOn must be YYYY-MM-DD");
  const ids = new Set();
  const urls = new Set();
  data.entries.forEach((item, index) => {
    const where = `courses[${item.id ?? index}]`;
    requireFields(
      item,
      [
        "id",
        "kind",
        "institution",
        "name",
        "description",
        "url",
        "access",
        "certificate",
        "format",
      ],
      where,
      problems,
    );
    if (!["portal", "course"].includes(item.kind)) {
      problems.push(`${where}: kind must be "portal" or "course"`);
    }
    if (!Array.isArray(item.subjects) || item.subjects.length === 0) {
      problems.push(`${where}: needs at least one subject`);
    }
    if (ids.has(item.id)) problems.push(`${where}: duplicate id`);
    if (urls.has(item.url)) problems.push(`${where}: duplicate url`);
    ids.add(item.id);
    urls.add(item.url);
  });
  return problems;
}

/** Shape problems in jobs.json; an empty list means it is valid. */
export function validateJobs(data) {
  const problems = [];
  if (!isDate(data.reviewedOn))
    problems.push("jobs: reviewedOn must be YYYY-MM-DD");
  const keys = new Set();
  for (const category of data.categories) {
    const where = `jobs[${category.key}]`;
    requireFields(
      category,
      ["key", "title", "summary", "intro"],
      where,
      problems,
    );
    if (keys.has(category.key)) problems.push(`${where}: duplicate key`);
    keys.add(category.key);
    if (!category.sources?.length)
      problems.push(`${where}: needs at least one source`);
    const urls = new Set();
    category.sources?.forEach((source, index) => {
      const sourceWhere =
        `${where}.sources[${index}] ${source.name ?? ""}`.trim();
      requireFields(
        source,
        ["name", "region", "detail", "url", "status"],
        sourceWhere,
        problems,
      );
      if (urls.has(source.url))
        problems.push(`${sourceWhere}: duplicate url in category`);
      urls.add(source.url);
    });
  }
  data.localSupport.forEach((organization, index) => {
    requireFields(
      organization,
      ["name", "area", "url"],
      `jobs.localSupport[${index}]`,
      problems,
    );
  });
  return problems;
}

const daysBetween = (from, to) =>
  Math.floor((to - Date.parse(from)) / 86_400_000);

/** Reviews that are overdue and time-sensitive notes whose date has passed. */
export function findStaleContent({ courses, jobs }, today = new Date()) {
  const stale = [];
  for (const [name, data] of [
    ["courses.json", courses],
    ["jobs.json", jobs],
  ]) {
    const age = daysBetween(data.reviewedOn, today);
    if (age > REVIEW_INTERVAL_DAYS) {
      stale.push(
        `${name} was last reviewed ${data.reviewedOn} (${age} days ago); re-check access terms and links, then update reviewedOn.`,
      );
    }
  }
  const sources = jobs.categories.flatMap((category) => category.sources);
  const seen = new Set();
  for (const source of sources) {
    if (!source.recheckBy || seen.has(source.url)) continue;
    seen.add(source.url);
    if (Date.parse(source.recheckBy) <= today.getTime()) {
      stale.push(
        `${source.name}: recheck date ${source.recheckBy} has passed. Current note: "${source.detail}"`,
      );
    }
  }
  return stale;
}
