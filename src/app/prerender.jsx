import { renderToString } from "react-dom/server";
import CoursesPage from "../pages/CoursesPage";
import HomePage from "../pages/HomePage";
import JobsPage from "../pages/JobsPage";

// Build-time only (see scripts/prerender.js): each page's initial HTML,
// which renderPage() then hydrates in the browser.
const pages = { home: HomePage, courses: CoursesPage, jobs: JobsPage };

export function render(pageKey) {
  const Page = pages[pageKey];
  return renderToString(<Page />);
}
