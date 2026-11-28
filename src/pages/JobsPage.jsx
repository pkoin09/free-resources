import { useEffect } from "react";
import PageLayout from "../components/PageLayout";
import { initializeJobsPage } from "../features/jobs/main";
import "../styles/pages/jobs.css";

export default function JobsPage() {
  useEffect(() => initializeJobsPage(), []);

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
        {/* Job search paths */}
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
          <div className="job-search-controls">
            <label className="job-search-field">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="11" cy="11" r="7"></circle>
                <path d="m16 16 4 4"></path>
              </svg>
              <span className="sr-only">
                Search job sites by role or keyword
              </span>
              <input
                id="job-search"
                type="search"
                placeholder="Try electrician, warehouse, cook…"
                autoComplete="off"
              />
              <button
                id="clear-job-search"
                type="button"
                aria-label="Clear job search"
                hidden
              >
                ×
              </button>
            </label>
            <label className="job-location-field">
              <span className="sr-only">Search area</span>
              <select id="job-location">
                <option value="San Francisco Bay Area">
                  Across the corridor
                </option>
                <option value="San Jose, CA">San Jose</option>
                <option value="Mountain View, CA">
                  Peninsula / Mountain View
                </option>
                <option value="San Francisco, CA">San Francisco</option>
                <option value="Oakland, CA">Oakland</option>
              </select>
            </label>
            <label className="job-location-field">
              <span className="sr-only">Posted date</span>
              <select id="job-freshness">
                <option value="7">Posted in the past week</option>
                <option value="1">Posted in the past 24 hours</option>
                <option value="30">Posted in the past month</option>
                <option value="0">Any posting date</option>
              </select>
            </label>
          </div>
          <p className="search-note">
            This prepares searches on job sites using your role, area, and date
            range where the site supports it. Their results open separately;
            this page does not pull in or verify live listings.
          </p>
          <div
            className="category-grid"
            role="group"
            aria-label="Choose a job search path"
          >
            <button
              className="category-card"
              type="button"
              data-select-category="work-now"
              aria-pressed="true"
              aria-controls="category-results"
            >
              <span className="category-index">01</span>
              <h3>Work now</h3>
              <p>
                Same-day or next-day income. Day labor, gigs, immediate-start
                roles.
              </p>
              <span className="category-cta">
                See sources
                <span aria-hidden="true">↘</span>
              </span>
            </button>
            <button
              className="category-card"
              type="button"
              data-select-category="full-time"
              aria-pressed="false"
              aria-controls="category-results"
            >
              <span className="category-index">02</span>
              <h3>Full-time</h3>
              <p>
                Regular employment with benefits. Local employers, government,
                healthcare.
              </p>
              <span className="category-cta">
                See sources
                <span aria-hidden="true">↘</span>
              </span>
            </button>
            <button
              className="category-card"
              type="button"
              data-select-category="part-time"
              aria-pressed="false"
              aria-controls="category-results"
            >
              <span className="category-index">03</span>
              <h3>Part-time</h3>
              <p>
                Flexible hours. Retail, hospitality, campus jobs,
                evening/weekend shifts.
              </p>
              <span className="category-cta">
                See sources
                <span aria-hidden="true">↘</span>
              </span>
            </button>
            <button
              className="category-card"
              type="button"
              data-select-category="temporary"
              aria-pressed="false"
              aria-controls="category-results"
            >
              <span className="category-index">04</span>
              <h3>Temporary</h3>
              <p>
                Contract, seasonal, project-based. Staffing agencies,
                temp-to-hire.
              </p>
              <span className="category-cta">
                See sources
                <span aria-hidden="true">↘</span>
              </span>
            </button>
            <button
              className="category-card"
              type="button"
              data-select-category="skilled-trade"
              aria-pressed="false"
              aria-controls="category-results"
            >
              <span className="category-index">05</span>
              <h3>Skilled / Trade</h3>
              <p>
                Technical, licensed, apprenticeship. Construction, IT,
                healthcare, manufacturing.
              </p>
              <span className="category-cta">
                See sources
                <span aria-hidden="true">↘</span>
              </span>
            </button>
            <button
              className="category-card"
              type="button"
              data-select-category="just-need-work"
              aria-pressed="false"
              aria-controls="category-results"
            >
              <span className="category-index">06</span>
              <h3>Just need work</h3>
              <p>
                No preference. Start with broad searches and local employment
                services.
              </p>
              <span className="category-cta">
                See sources
                <span aria-hidden="true">↘</span>
              </span>
            </button>
          </div>
          <section
            className="source-panel"
            id="category-results"
            role="region"
            aria-labelledby="source-category-title"
          ></section>

          {/* Local support resources */}
          <section className="local-help" aria-labelledby="local-help-title">
            <div className="section-label">Local support</div>
            <div className="local-help-heading">
              <h3 id="local-help-title">Get help with your search.</h3>
              <p>
                Public workforce organizations offer local job-search support,
                career guidance, and training resources.
              </p>
            </div>
            <ul className="local-help-list">
              <li>
                <a
                  href="https://www.work2future.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    <strong>work2future</strong>
                    <small>San José and south Santa Clara County</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://novaworks.org/career-seekers/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    <strong>NOVAworks</strong>
                    <small>Peninsula and north Santa Clara County</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.eastbayworks.com/job-seekers/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    <strong>EASTBAYWorks</strong>
                    <small>Alameda and Contra Costa counties</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </section>
        </section>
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
            <article>
              <span>01</span>
              <div>
                <h3>Choose a path</h3>
                <p>
                  Selecting a category updates the source list on this page.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Open the source</h3>
                <p>
                  Links go to the employer, job platform, staffing provider, or
                  public service named in the list.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Confirm the terms</h3>
                <p>
                  Check the employer, job, location, pay, schedule, and
                  application route before sharing information or accepting
                  work.
                </p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <h3>Get support</h3>
                <p>
                  Training, resume help, worker rights — see the guide sections.
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
