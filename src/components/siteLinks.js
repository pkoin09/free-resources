// The site's pages. Each one is a separate HTML entry, so links are relative
// to the current page (Home is at the root, the others one folder down). This
// keeps them working under a GitHub Pages repository subpath.
export const sitePages = [
  { key: "home", label: "Home", path: "" },
  { key: "courses", label: "Courses", path: "courses/" },
  { key: "jobs", label: "Jobs", path: "jobs/" },
];

export function hrefTo(fromPage, toPage) {
  const root = fromPage === "home" ? "./" : "../";
  return root + sitePages.find((page) => page.key === toPage).path;
}
