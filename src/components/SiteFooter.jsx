import Wordmark from "./Wordmark";
import { hrefTo } from "./siteLinks";

const footerLinks = {
  home: [
    ["courses", "Courses"],
    ["jobs", "Jobs"],
  ],
  courses: [["jobs", "South Bay Job Guide"]],
  jobs: [
    ["home", "Free University Resources"],
    ["#guide", "Work guide"],
    ["#about", "Before you apply"],
  ],
};

export default function SiteFooter({ page, description }) {
  return (
    <footer>
      <Wordmark page={page} inverted />
      <p>{description}</p>
      <div>
        {footerLinks[page].map(([target, label]) => (
          <a
            href={target.startsWith("#") ? target : hrefTo(page, target)}
            key={target}
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
