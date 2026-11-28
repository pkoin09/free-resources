// The six job search paths. Selecting one replaces the source list.
export default function CategoryGrid({ categories, selectedKey, onSelect }) {
  return (
    <div
      className="category-grid"
      role="group"
      aria-label="Choose a job search path"
    >
      {categories.map((category, index) => (
        <button
          className="category-card"
          type="button"
          aria-pressed={category.key === selectedKey}
          aria-controls="category-results"
          onClick={() => onSelect(category.key)}
          key={category.key}
        >
          <span className="category-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3>{category.title}</h3>
          <p>{category.summary}</p>
          <span className="category-cta">
            See sources
            <span aria-hidden="true">↘</span>
          </span>
        </button>
      ))}
    </div>
  );
}
