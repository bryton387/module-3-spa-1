const FilterBar = ({
  searchTerm,
  selectedCategory,
  sortOption,
  categories,
  resultsCount,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onClearFilters
}) => {
  const hasActiveFilters = searchTerm || selectedCategory !== 'All' || sortOption !== 'newest';

  return (
    <section className="filter-bar">
      <div className="filter-controls">
        <div className="search-bar">
          <label className="sr-only" htmlFor="project-search">
            Search projects
          </label>
          <input
            id="project-search"
            type="text"
            placeholder="Search by title or description..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            className="search-input"
          />
          {searchTerm.trim() !== '' && (
            <button
              type="button"
              onClick={onClearFilters}
              className="clear-btn"
              aria-label="Clear all filters"
            >
              Reset
            </button>
          )}
        </div>

        <label className="filter-field">
          <span>Category</span>
          <select
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value="All">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>Sort by</span>
          <select
            value={sortOption}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="alphabetical">A to Z</option>
          </select>
        </label>
      </div>

      <div className="filter-summary">
        <p>{resultsCount} project(s) match your current filters.</p>
        {hasActiveFilters && (
          <button type="button" className="ghost-btn" onClick={onClearFilters}>
            Clear filters
          </button>
        )}
      </div>
    </section>
  );
};

export default FilterBar;
