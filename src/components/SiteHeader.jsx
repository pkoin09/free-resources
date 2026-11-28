import Wordmark from "./Wordmark";
import { hrefTo, sitePages } from "./siteLinks";

const sectionNavLabels = {
  courses: "Course sections",
  jobs: "Job guide sections",
};

export default function SiteHeader({ page, sectionLinks = [] }) {
  return (
    <>
      <header className="topbar">
        <Wordmark page={page} />
        <nav className="top-tabs" aria-label="Main navigation">
          {sitePages.map(({ key, label }) => (
            <a
              href={hrefTo(page, key)}
              aria-current={page === key ? "page" : undefined}
              key={key}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      {sectionLinks.length > 0 && (
        <nav className="sub-tabs" aria-label={sectionNavLabels[page]}>
          {sectionLinks.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
