export default function SiteFooter({ page, description }) {
  const links =
    page === "home"
      ? [
          ["./courses/", "Courses"],
          ["./jobs/", "Jobs"],
        ]
      : page === "courses"
        ? [["../jobs/", "South Bay Job Guide"]]
        : [
            ["../", "Free University Resources"],
            ["#guide", "Work guide"],
            ["#about", "Before you apply"],
          ];
  return (
    <footer>
      <a className="wordmark inverted" href={page === "home" ? "./" : "../"}>
        <b>FR</b>
        <span>
          Free
          <br />
          Resources
        </span>
      </a>
      <p>{description}</p>
      <div>
        {links.map(([href, label]) => (
          <a href={href} key={href}>
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
