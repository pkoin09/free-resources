import { ArrowUpRight } from "lucide-react";
import { platformFor } from "./catalog";

// 01 university collections access pill
export function AccessPill({ access }) {
  return (
    <span
      className={`access-pill ${access === "Completely free" ? "open" : ""}`}
    >
      <i />
      {access}
    </span>
  );
}

// 02 course index resource card
export function ResourceCard({ item, index }) {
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
          rel="noreferrer"
          aria-label={`Open ${item.name}`}
        >
          <ArrowUpRight />
        </a>
      </div>
    </article>
  );
}

