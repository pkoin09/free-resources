const navigation = [
  ["home", "Home"],
  ["courses", "Courses"],
  ["jobs", "Jobs"],
];

export default function SiteHeader({ page, sectionLinks = [] }) {
  const links =
    page === "home"
      ? ["./", "./courses/", "./jobs/"]
      : page === "courses"
        ? ["../", "./", "../jobs/"]
        : ["../", "../courses/", "./"];
  return (
    <>
      <header className={`topbar${page === "home" ? " home-topbar" : ""}`}>
        <a className="wordmark" href={links[0]}>
          <b>FR</b>
          <span>
            Free
            <br />
            Resources
          </span>
        </a>
        <nav className="top-tabs" aria-label="Main navigation">
          {navigation.map(([key, label], index) => (
            <a
              href={links[index]}
              aria-current={page === key ? "page" : undefined}
              key={key}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      {sectionLinks.length > 0 && (
        <nav
          className="sub-tabs"
          aria-label={`${page === "courses" ? "Course" : "Job guide"} sections`}
        >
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
