import { useState } from "react";
import { ArrowRight, BookOpen, Check } from "lucide-react";
import PageLayout from "../components/PageLayout";
import CourseFilters from "../features/courses/CourseFilters";
import PortalCard from "../features/courses/PortalCard";
import ResourceCard from "../features/courses/ResourceCard";
import {
  courses,
  coursesReviewedOn,
  defaultFilters,
  filterCourses,
  filterOptions,
  hasActiveFilters,
  portals,
  RESULT_LIMIT,
} from "../features/courses/catalog";
import { formatMonthYear } from "../lib/dates";
import { useSearchParamsState } from "../lib/useSearchParamsState";
import "../styles/pages/courses.css";

const accessNotes = [
  [
    "Completely free",
    "Materials are open at no cost. Usually no formal certificate is included.",
  ],
  [
    "Free to learn or audit",
    "Core lessons are free; graded work or a verified credential may cost extra.",
  ],
  [
    "Genuine university learning",
    "Many listings publish lectures, syllabi, assignments, and exams from courses taught to enrolled students. Others are university-created courses designed specifically for public learners.",
  ],
  [
    "Access is not enrollment",
    "Studying the material does not make you an enrolled student or provide academic credit, instructor support, or an equivalent credential unless the source explicitly says so.",
  ],
  [
    "Verified at the source",
    "Each listing links to an official source where current access terms can be confirmed.",
  ],
];

export default function CoursesPage() {
  // Filters live in the URL so a filtered view can be shared or bookmarked.
  const [filters, setFilters] = useSearchParamsState(
    defaultFilters,
    filterOptions,
  );
  const [showAll, setShowAll] = useState(false);
  const results = filterCourses(courses, filters);
  const visible = showAll ? results : results.slice(0, RESULT_LIMIT);

  const updateFilters = (patch) => {
    setFilters(patch);
    if ("query" in patch) setShowAll(false);
  };
  const resetFilters = () => {
    setFilters(defaultFilters);
    setShowAll(false);
  };

  return (
    <PageLayout
      page="courses"
      skipLink={{ href: "#explore", label: "Skip to course search" }}
      sectionLinks={[
        ["Course index", "#explore"],
        ["University collections", "#universities"],
        ["Research notes", "#about"],
      ]}
      footerDescription="A research directory of publicly accessible university learning."
    >
      <main id="top">
        <h1 className="sr-only">Free university courses and learning</h1>
        {/* 01 University collections */}
        <section className="university-section" id="universities">
          <div className="section-label">01 / University collections</div>
          <div className="section-heading">
            <h2>
              Official collections
              <br />
              reviewed.
            </h2>
            <p>
              These links lead to university-wide catalogs containing
              hundreds—and sometimes thousands—of publicly available learning
              resources.
            </p>
          </div>
          <div className="portal-grid">
            {portals.map((item, index) => (
              <PortalCard item={item} index={index} key={item.id} />
            ))}
          </div>
        </section>

        {/* 02 Course index */}
        <section className="explore-section" id="explore">
          <div className="section-label">02 / Course index</div>
          <div className="section-heading">
            <h2>
              Individual courses
              <br />
              and materials.
            </h2>
            <p>
              The index can be searched by topic or filtered by subject,
              learning platform, and access type.
            </p>
          </div>
          <CourseFilters filters={filters} onChange={updateFilters} />
          <div className="results-bar">
            <span aria-live="polite">
              <strong>{results.length}</strong> courses listed
            </span>
            {hasActiveFilters(filters) && (
              <button type="button" onClick={resetFilters}>
                Clear filters
              </button>
            )}
          </div>
          {results.length ? (
            <>
              <div className="resource-list">
                {visible.map((item, index) => (
                  <ResourceCard item={item} index={index} key={item.id} />
                ))}
              </div>
              {results.length > RESULT_LIMIT && (
                <button
                  type="button"
                  className="load-more"
                  onClick={() => setShowAll(!showAll)}
                >
                  {showAll ? "Show fewer" : `Show all ${results.length}`}{" "}
                  <ArrowRight />
                </button>
              )}
            </>
          ) : (
            <div className="empty-state">
              <BookOpen />
              <h3>Nothing matched.</h3>
              <p>Try a broader topic or reset the filters.</p>
              <button type="button" onClick={resetFilters}>
                Reset filters
              </button>
            </div>
          )}
        </section>

        {/* 03 Research notes */}
        <section className="access-section" id="about">
          <div>
            <div className="section-label light">03 / Research notes</div>
            <h2>
              Scope and
              <br />
              access notes.
            </h2>
            <p>
              This directory was assembled to share researched links in a
              clearer format. Access terms vary, so the labels distinguish
              materials, credentials, and course provenance. Links and access
              terms were last reviewed in {formatMonthYear(coursesReviewedOn)}.
            </p>
          </div>
          <div className="access-steps">
            {accessNotes.map(([title, copy], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <Check />
              </article>
            ))}
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
