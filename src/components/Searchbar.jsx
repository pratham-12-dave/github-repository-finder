
import { Search } from "lucide-react";

function SearchBar({ keyword, setKeyword, onSearch }) {
  function handleSubmit(e) {
    e.preventDefault();
    onSearch();
  }

  return (
    <form className="repo-search" onSubmit={handleSubmit}>
      <div className="repo-search-icon">
        <Search size={21} />
      </div>

      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search repositories... (e.g. React, Python, AI)"
        aria-label="Search GitHub repositories"
      />

      {keyword && (
        <button
          type="button"
          className="search-clear"
          onClick={() => setKeyword("")}
          title="Clear search"
          aria-label="Clear search"
        >
          ×
        </button>
      )}

      <button type="submit" className="repo-search-button">
        <Search size={17} />
        <span>Search</span>
      </button>
    </form>
  );
}

export default SearchBar;
