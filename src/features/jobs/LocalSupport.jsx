const organizations = [
  {
    name: "work2future",
    area: "San José and south Santa Clara County",
    url: "https://www.work2future.org/",
  },
  {
    name: "NOVAworks",
    area: "Peninsula and north Santa Clara County",
    url: "https://novaworks.org/career-seekers/",
  },
  {
    name: "EASTBAYWorks",
    area: "Alameda and Contra Costa counties",
    url: "https://www.eastbayworks.com/job-seekers/",
  },
];

// Public workforce organizations for job-search help.
export default function LocalSupport() {
  return (
    <section className="local-help" aria-labelledby="local-help-title">
      <div className="section-label">Local support</div>
      <div className="local-help-heading">
        <h3 id="local-help-title">Get help with your search.</h3>
        <p>
          Public workforce organizations offer local job-search support, career
          guidance, and training resources.
        </p>
      </div>
      <ul className="local-help-list">
        {organizations.map((organization) => (
          <li key={organization.url}>
            <a
              href={organization.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <strong>{organization.name}</strong>
                <small>{organization.area}</small>
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
