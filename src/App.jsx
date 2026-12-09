import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastScreen from './components/ForecastScreen';
import FavoritesScreen from './components/FavoritesScreen';
import './App.css';

const API_KEY = '2b05ee7685f4f662862c15bc0618ed01';

const App = () => {
  const [city, setCity] = useState(() => {
    return localStorage.getItem('weather-last-city') || 'Lahore';
  });

  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('now');

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('weather-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem('weather-unit') || 'C';
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('weather-dark-mode');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  useEffect(() => {
    localStorage.setItem('weather-last-city', city);
  }, [city]);

  useEffect(() => {
    localStorage.setItem('weather-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('weather-unit', unit);
  }, [unit]);

  useEffect(() => {
    localStorage.setItem('weather-dark-mode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const fetchWeather = useCallback(async (searchCity) => {
    if (!searchCity) return;
    setLoading(true);
    setError('');

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          searchCity
        )}&units=metric&appid=${API_KEY}`
      );

      if (!res.ok) {
        throw new Error('City not found. Please check the spelling.');
      }

      const data = await res.json();
      setWeatherData(data);
      if (data.name) {
        setCity(data.name);
      }
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather(city);
  }, [fetchWeather]);

  const handleSearch = (searchedCity) => {
    setCity(searchedCity);
    fetchWeather(searchedCity);
    setActiveTab('now');
  };

  const handleToggleFavorite = () => {
    if (!weatherData?.name) return;
    const cityName = weatherData.name;
    setFavorites((prev) =>
      prev.includes(cityName)
        ? prev.filter((item) => item !== cityName)
        : [cityName, ...prev]
    );
  };

  const handleRemoveFavorite = (cityName) => {
    setFavorites((prev) => prev.filter((item) => item !== cityName));
  };

  const isFavorite = weatherData ? favorites.includes(weatherData.name) : false;

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : ''}`}>
      <div className="app-container">
        <div className="app-header">
          <h1 className="app-title">Weather App</h1>

          <div className="header-controls">
            <button
              type="button"
              className="unit-btn"
              onClick={() => setUnit((prev) => (prev === 'C' ? 'F' : 'C'))}
              title="Toggle Celsius / Fahrenheit"
            >
              °{unit}
            </button>

            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setIsDarkMode((prev) => !prev)}
            >
              {isDarkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>

        <SearchBar onSearch={handleSearch} currentCity={city} />

        <div className="nav-tabs">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'now' ? 'active' : ''}`}
            onClick={() => setActiveTab('now')}
          >
            Now
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'forecast' ? 'active' : ''}`}
            onClick={() => setActiveTab('forecast')}
          >
            5-Day Forecast
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            Saved ({favorites.length})
          </button>
        </div>

        {loading && <p className="status-msg">Loading weather...</p>}
        {error && <p className="error-msg">{error}</p>}

        {!loading && !error && activeTab === 'now' && (
          <WeatherCard
            data={weatherData}
            unit={unit}
            isFavorite={isFavorite}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activeTab === 'forecast' && (
          <ForecastScreen city={city} apiKey={API_KEY} unit={unit} />
        )}

        {activeTab === 'favorites' && (
          <FavoritesScreen
            favorites={favorites}
            onSelectCity={handleSearch}
            onRemoveCity={handleRemoveFavorite}
          />
        )}
      </div>
    </div>
  );
};

export default App;