// Source list for the selected search path, or for a keyword search.
export default function SourcePanel({ title, intro, sources }) {
  return (
    <section
      className="source-panel"
      id="category-results"
      aria-labelledby="source-category-title"
    >
      <div className="source-panel-heading">
        <div>
          <span className="resource-count">
            {`${sources.length} ${sources.length === 1 ? "result" : "results"} · Initial research`}
          </span>
          <h3 id="source-category-title" aria-live="polite">
            {title}
          </h3>
        </div>
        <p>{intro}</p>
      </div>
      <ol className="source-list">
        {sources.map((source, index) => (
          <SourceRow source={source} index={index} key={source.url} />
        ))}
      </ol>
    </section>
  );
}

function SourceRow({ source, index }) {
  return (
    <li className="source-row">
      <span className="source-index">{String(index + 1).padStart(2, "0")}</span>
      <div className="source-copy">
        <div className="source-meta">
          <span>{source.region}</span>
          <span className="source-status">{source.status}</span>
        </div>
        <h4>{source.name}</h4>
        <p className={source.highlight ? "source-detail-highlight" : undefined}>
          {source.detail}
        </p>
      </div>
      <a
        className="source-link"
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Search ${source.name} in a new tab`}
      >
        <span aria-hidden="true">↗</span>
      </a>
    </li>
  );
}
