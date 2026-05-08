const SearchBar = ({ searchTerm, onSearchChange, onClearSearch }) => {
  return (
    <div className="search-bar">
      <label className="sr-only" htmlFor="project-search">
        Search projects
      </label>
      <input
        id="project-search"
        type="text"
        placeholder="Search projects..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      {searchTerm.trim() !== '' && (
        <button
          type="button"
          onClick={onClearSearch}
          className="clear-btn"
          aria-label="Clear project search"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
