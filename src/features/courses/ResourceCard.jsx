import { ArrowUpRight } from "lucide-react";
import AccessPill from "./AccessPill";
import { platformFor } from "./catalog";

// One row in the course index.
export default function ResourceCard({ item, index }) {
  return (
    <article className="resource-card">
      <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
      <div className="card-body">
        <div className="card-meta">
          <span>{item.institution}</span>
          <span>{platformFor(item)}</span>
          <span>{item.format}</span>
        </div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="tags">
          {item.subjects.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className="card-action">
        <div>
          <AccessPill access={item.access} />
          <small>{item.certificate}</small>
        </div>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${item.name}`}
        >
          <ArrowUpRight />
        </a>
      </div>
    </article>
  );
}
