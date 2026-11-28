import { ChevronDown, Search, X } from "lucide-react";
import { accessOptions, platformOptions, subjectOptions } from "./catalog";

const selects = [
  { key: "subject", label: "Subject", options: subjectOptions },
  { key: "platform", label: "Platform", options: platformOptions },
  { key: "access", label: "Access", options: accessOptions },
];

// Keyword search plus subject, platform, and access dropdowns.
export default function CourseFilters({ filters, onChange }) {
  return (
    <div className="filter-panel">
      <label className="search-field">
        <Search />
        <span className="sr-only">Search courses</span>
        <input
          type="search"
          value={filters.query}
          onChange={(event) => onChange({ query: event.target.value })}
          placeholder="Try psychology, climate, finance…"
        />
        {filters.query && (
          <button
            type="button"
            onClick={() => onChange({ query: "" })}
            aria-label="Clear search"
          >
            <X />
          </button>
        )}
      </label>
      {selects.map(({ key, label, options }) => (
        <label className="select-field" key={key}>
          <span>{label}</span>
          <select
            value={filters[key]}
            onChange={(event) => onChange({ [key]: event.target.value })}
          >
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <ChevronDown />
        </label>
      ))}
    </div>
  );
}
