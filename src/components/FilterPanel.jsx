
import {
  SlidersHorizontal,
  RotateCcw,
  Check,
  Code2,
  Star,
  GitFork,
  HardDrive,
} from "lucide-react";

function FilterPanel({ filters, setFilters, onApply, onReset }) {
  function handleChange(e) {
    const { name, value } = e.target;

    setFilters((previousFilters) => ({
      ...previousFilters,
      [name]: value,
    }));
  }

  return (
    <section className="advanced-filters">
      <div className="filter-heading">
        <div className="filter-title">
          <div className="filter-heading-icon">
            <SlidersHorizontal size={19} />
          </div>

          <div>
            <h3>Advanced Filters</h3>
            <p>Refine your repository search</p>
          </div>
        </div>

        <button
          type="button"
          className="filter-reset"
          onClick={onReset}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <div className="filter-fields">
        <div className="filter-field">
          <label htmlFor="language">
            <Code2 size={15} />
            Programming Language
          </label>

          <select
            id="language"
            name="language"
            value={filters.language}
            onChange={handleChange}
          >
            <option value="">All Languages</option>
            <option value="JavaScript">JavaScript</option>
            <option value="TypeScript">TypeScript</option>
            <option value="Python">Python</option>
            <option value="Java">Java</option>
            <option value="C">C</option>
            <option value="C++">C++</option>
            <option value="C#">C#</option>
            <option value="PHP">PHP</option>
            <option value="HTML">HTML</option>
            <option value="CSS">CSS</option>
            <option value="Go">Go</option>
            <option value="Rust">Rust</option>
            <option value="Ruby">Ruby</option>
            <option value="Kotlin">Kotlin</option>
            <option value="Swift">Swift</option>
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="minStars">
            <Star size={15} />
            Minimum Stars
          </label>

          <input
            id="minStars"
            type="number"
            name="minStars"
            min="0"
            value={filters.minStars}
            onChange={handleChange}
            placeholder="e.g. 100"
          />
        </div>

        <div className="filter-field">
          <label htmlFor="minForks">
            <GitFork size={15} />
            Minimum Forks
          </label>

          <input
            id="minForks"
            type="number"
            name="minForks"
            min="0"
            value={filters.minForks}
            onChange={handleChange}
            placeholder="e.g. 50"
          />
        </div>

        <div className="filter-field">
          <label htmlFor="minSize">
            <HardDrive size={15} />
            Minimum Size (KB)
          </label>

          <input
            id="minSize"
            type="number"
            name="minSize"
            min="0"
            value={filters.minSize}
            onChange={handleChange}
            placeholder="e.g. 100"
          />
        </div>
      </div>

      <div className="filter-actions">
        <p>Choose your preferences and apply filters.</p>

        <button
          type="button"
          className="apply-filter-button"
          onClick={onApply}
        >
          <Check size={17} />
          Apply Filters
        </button>
      </div>
    </section>
  );
}

export default FilterPanel;
