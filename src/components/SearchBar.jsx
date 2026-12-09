import React, { useState } from 'react';

const QUICK_CITIES = ['Lahore', 'Islamabad', 'Karachi', 'Rawalpindi'];

const SearchBar = ({ onSearch, currentCity }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSearch(input.trim());
    setInput('');
  };

  return (
    <div className="search-section">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          className="search-input"
          placeholder="Search city..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      <div className="quick-cities">
        {QUICK_CITIES.map((cityName) => (
          <button
            type="button"
            key={cityName}
            onClick={() => onSearch(cityName)}
            className={`quick-city-btn ${
              currentCity.toLowerCase() === cityName.toLowerCase() ? 'active' : ''
            }`}
          >
            {cityName}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;