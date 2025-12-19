import React from 'react';
import { FiSearch, FiMapPin } from 'react-icons/fi';

const SearchBar = () => {
  return (
    <div className="search-section">
      <div className="search-container-advanced">
        <div className="search-bar-container">
          <FiSearch className="search-icon-absolute" />
          <input 
            type="text" 
            className="advanced-search-input"
            placeholder="Search for restaurant, item or more..."
          />
        </div>
        
        <div className="search-bar-container">
          <FiMapPin className="search-icon-absolute" />
          <input 
            type="text" 
            className="location-search-input"
            placeholder="Enter your delivery location"
          />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;