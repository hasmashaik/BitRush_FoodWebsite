import React from 'react';
import { FiFilter } from 'react-icons/fi';

const PriceFilter = ({ selectedPrice, onPriceSelect }) => {
  const priceRanges = [
    { label: "₹200-300", value: "200-300" },
    { label: "₹300-400", value: "300-400" },
    { label: "₹400-500", value: "400-500" },
    { label: "₹500-600", value: "500-600" },
    { label: "₹600-700", value: "600-700" },
    { label: "₹700-800", value: "700-800" },
    { label: "₹800+", value: "800-plus" },
    { label: "All Prices", value: "" }
  ];

  return (
    <div className="price-filter-container">
      <div className="price-filter-title">
        <FiFilter /> Filter by Price Range
      </div>
      <div className="price-filter-grid">
        {priceRanges.map((range) => (
          <button
            key={range.value}
            className={`price-filter-btn ${selectedPrice === range.value ? 'active' : ''}`}
            onClick={() => onPriceSelect(range.value)}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PriceFilter;