// Weekly freshness check: overdue reviews and passed recheck dates.
// Prints a Markdown report and exits 1 when something needs attention.
import { readFileSync } from "node:fs";
import {
  findStaleContent,
  REVIEW_INTERVAL_DAYS,
} from "../src/data/contentChecks.js";

const read = (name) =>
  JSON.parse(readFileSync(new URL(`../src/data/${name}`, import.meta.url)));
const stale = findStaleContent({
  courses: read("courses.json"),
  jobs: read("jobs.json"),
});

if (stale.length === 0) {
  console.log(
    "Content is fresh: reviews are within",
    REVIEW_INTERVAL_DAYS,
    "days and no recheck dates have passed.",
  );
} else {
  console.log("## Content needs review\n");
  for (const line of stale) console.log(`- ${line}`);
  process.exitCode = 1;
}
