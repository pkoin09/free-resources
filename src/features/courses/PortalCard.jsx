import { ArrowUpRight } from "lucide-react";
import AccessPill from "./AccessPill";

// A university-wide collection in the "University collections" grid.
export default function PortalCard({ item, index }) {
  return (
    <a
      className="portal-card"
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="portal-count">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <span className="portal-institution">{item.institution}</span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
      <div className="portal-footer">
        <AccessPill access={item.access} />
        <ArrowUpRight />
      </div>
    </a>
  );
}
