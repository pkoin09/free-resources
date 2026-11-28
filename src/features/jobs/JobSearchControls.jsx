import { areaOptions, postedWithinOptions } from "./jobSearch";

// Role keyword, area, and posting-date controls for outbound job searches.
export default function JobSearchControls({
  term,
  area,
  days,
  onTermChange,
  onAreaChange,
  onDaysChange,
  onClear,
  inputRef,
}) {
  return (
    <div className="job-search-controls">
      <label className="job-search-field">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="11" cy="11" r="7"></circle>
          <path d="m16 16 4 4"></path>
        </svg>
        <span className="sr-only">Search job sites by role or keyword</span>
        <input
          ref={inputRef}
          type="search"
          value={term}
          onChange={(event) => onTermChange(event.target.value)}
          placeholder="Try electrician, warehouse, cook…"
          autoComplete="off"
        />
        {term && (
          <button type="button" aria-label="Clear job search" onClick={onClear}>
            ×
          </button>
        )}
      </label>
      <label className="job-location-field">
        <span className="sr-only">Search area</span>
        <select
          value={area}
          onChange={(event) => onAreaChange(event.target.value)}
        >
          {areaOptions.map((option) => (
            <option value={option.value} key={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label className="job-location-field">
        <span className="sr-only">Posted date</span>
        <select
          value={days}
          onChange={(event) => onDaysChange(Number(event.target.value))}
        >
          {postedWithinOptions.map((option) => (
            <option value={option.value} key={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
