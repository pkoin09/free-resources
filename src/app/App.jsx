import HomePage from "../pages/HomePage";
import CoursesPage from "../pages/CoursesPage";
import JobsPage from "../pages/JobsPage";

const metadata = {
  home: [
    "Free Resources — Learning and work, in one place",
    "Free Resources brings together carefully reviewed university learning and Greater South Bay job resources.",
  ],
  courses: [
    "Free Resources — University learning, clearly labeled",
    "A carefully labeled directory of free university learning from official sources.",
  ],
  jobs: [
    "Free Resources — Find Work Across the Bay Area",
    "An independent guide to job sources and work opportunities across the South Bay, Peninsula, San Francisco, and East Bay.",
  ],
};

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  const page = path.endsWith("/courses")
    ? "courses"
    : path.endsWith("/jobs")
      ? "jobs"
      : "home";
  const Page = { home: HomePage, courses: CoursesPage, jobs: JobsPage }[page];
  document.title = metadata[page][0];
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", metadata[page][1]);
  return <Page />;
}
