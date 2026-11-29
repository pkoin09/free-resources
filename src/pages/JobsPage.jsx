import { useRef } from "react";
import PageLayout from "../components/PageLayout";
import CategoryGrid from "../features/jobs/CategoryGrid";
import JobSearchControls from "../features/jobs/JobSearchControls";
import LocalSupport from "../features/jobs/LocalSupport";
import SourcePanel from "../features/jobs/SourcePanel";
import jobData from "../data/jobs.json";
import {
  areaOptions,
  buildJobSearches,
  DEFAULT_AREA,
  DEFAULT_DAYS,
  postedWithinOptions,
  searchResultsIntro,
} from "../features/jobs/jobSearch";
import { formatMonthYear } from "../lib/dates";
import { useSearchParamsState } from "../lib/useSearchParamsState";
import "../styles/pages/jobs.css";

const { categories } = jobData;
const reviewedNote = `Reviewed ${formatMonthYear(jobData.reviewedOn)}`;

// URL parameters (?path=full-time or ?q=cook&area=Oakland%2C+CA&days=1), so
// a path or search can be shared. Unknown values fall back to the defaults.
const defaultSearch = {
  path: categories[0].key,
  q: "",
  area: DEFAULT_AREA,
  days: DEFAULT_DAYS,
};
const allowedSearch = {
  path: categories.map((category) => category.key),
  area: areaOptions.map((option) => option.value),
  days: postedWithinOptions.map((option) => option.value),
};

const applyingSteps = [
  [
    "Choose a path",
    "Selecting a category updates the source list on this page.",
  ],
  [
    "Open the source",
    "Links go to the employer, job platform, staffing provider, or public service named in the list.",
  ],
  [
    "Confirm the terms",
    "Check the employer, job, location, pay, schedule, and application route before sharing information or accepting work.",
  ],
  [
    "Get support",
    "Training, resume help, worker rights — see the guide sections.",
  ],
];

export default function JobsPage() {
  const [search, setSearch] = useSearchParamsState(
    defaultSearch,
    allowedSearch,
  );
  const { path: categoryKey, q: term, area, days } = search;
  const searchInput = useRef(null);

  const keyword = term.trim();
  const category = categories.find((item) => item.key === categoryKey);
  const panel = keyword
    ? {
        title: `Search for “${keyword}”`,
        intro: searchResultsIntro,
        note: "Initial research",
        sources: buildJobSearches(keyword, area, days),
      }
    : {
        title: `${category.title} · ${category.sources.length} starting points`,
        intro: category.intro,
        note: reviewedNote,
        sources: category.sources,
      };

  const selectCategory = (key) => {
    setSearch({ q: "", path: key });
    // On phones the list sits below all six cards. If its heading is off
    // screen, bring it into view so the tap visibly does something.
    // (CSS handles smooth scrolling and reduced motion.)
    const panel = document.getElementById("category-results");
    const headingVisible =
      panel && panel.getBoundingClientRect().top < window.innerHeight - 120;
    if (panel && !headingVisible) panel.scrollIntoView({ block: "start" });
  };
  const clearSearch = () => {
    setSearch({ q: "" });
    searchInput.current?.focus();
  };

  return (
    <PageLayout
      page="jobs"
      skipLink={{ href: "#category-results", label: "Skip to job sources" }}
      sectionLinks={[
        ["Find work", "#guide"],
        ["Browse sources", "#category-results"],
        ["Before you apply", "#about"],
      ]}
      footerDescription="Independent job-source research for the Bay Area corridor."
    >
      <main id="top">
        <h1 className="sr-only">Bay Area job search guide</h1>
        {/* 01 Job search paths */}
        <section className="category-section" id="guide">
          <div className="section-label">01 / Job search paths</div>
          <div className="section-heading">
            <h2>
              Find work across
              <br />
              the Bay Area.
            </h2>
            <p>
              San Jose · Peninsula · San Francisco · East Bay
              <br />
              <br />
              Search for a kind of work, or choose a path below. We’ll point you
              to job sites and employment resources from our initial research.
            </p>
          </div>
          <JobSearchControls
            term={term}
            area={area}
            days={days}
            onTermChange={(q) => setSearch({ q })}
            onAreaChange={(value) => setSearch({ area: value })}
            onDaysChange={(value) => setSearch({ days: value })}
            onClear={clearSearch}
            inputRef={searchInput}
          />
          <p className="search-note">
            This prepares searches on job sites using your role, area, and date
            range where the site supports it. Their results open separately;
            this page does not pull in or verify live listings.
          </p>
          {!keyword && (
            <CategoryGrid
              categories={categories}
              selectedKey={categoryKey}
              onSelect={selectCategory}
            />
          )}
          <SourcePanel {...panel} />
          <LocalSupport />
        </section>

        {/* 02 Before you apply */}
        <section className="info-section" id="about">
          <div>
            <div className="section-label light">02 / Before you apply</div>
            <h2>
              Check details
              <br />
              at the source.
            </h2>
            <p>
              Free Resources is independent. We are not affiliated with or
              employed by the companies, agencies, or platforms linked here. We
              do not guarantee openings or follow up for applicants. You are
              responsible for contacting the source and confirming the employer,
              job, pay, schedule, and terms.
            </p>
          </div>
          <div className="info-steps">
            {applyingSteps.map(([title, copy], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
