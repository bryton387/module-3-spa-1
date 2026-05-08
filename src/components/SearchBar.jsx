import React from 'react';

const SearchBar = ({ searchTerm, onSearchChange, onClearSearch }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search projects..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      {searchTerm.trim() !== '' && (
        <button onClick={onClearSearch} className="clear-btn">
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
