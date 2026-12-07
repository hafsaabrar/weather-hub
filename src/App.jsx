import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import './App.css';

const ForecastScreen = ({ city, apiKey }) => {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!city) return;
    setLoading(true);

    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.list) {
          const dailyData = data.list.filter((item, index) => index % 8 === 0);
          setForecast(dailyData);
        }
      })
      .catch(() => setForecast([]))
      .finally(() => setLoading(false));
  }, [city, apiKey]);

  if (loading) return <p className="status-msg">Loading forecast...</p>;

  return (
    <div className="forecast-screen">
      <h3 className="forecast-title">{city} 5-Day Forecast</h3>
      <div className="forecast-list">
        {forecast.map((item, index) => {
          const date = new Date(item.dt * 1000).toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
          });
          return (
            <div key={index} className="forecast-item">
              <span className="forecast-date">{date}</span>
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                alt="weather icon"
                className="forecast-icon"
              />
              <span className="forecast-desc">{item.weather[0].description}</span>
              <span className="forecast-temp">{Math.round(item.main.temp)}°C</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const FavoriteScreen = ({ favorites, onSelectCity }) => {
  return (
    <div className="favorites-screen">
      <h3 className="forecast-title">Saved Cities</h3>
      {favorites.length === 0 ? (
        <p className="status-msg">No saved cities yet.</p>
      ) : (
        <div className="favorites-list">
          {favorites.map((city, index) => (
            <div key={index} className="favorite-item">
              <span>{city}</span>
              <button className="view-btn" onClick={() => onSelectCity(city)}>
                View Weather
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const App = () => {
  const [city, setCity] = useState('Lahore');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('now');
  const [favorites, setFavorites] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const API_KEY = "2b05ee7685f4f662862c15bc0618ed01";

  const fetchWeather = async (searchCity) => {
    if (!searchCity) return;
    setLoading(true);
    setError('');

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(searchCity)}&units=metric&appid=${API_KEY}`
      );

      if (!res.ok) {
        throw new Error('City not found. Please enter a valid city name.');
      }

      const data = await res.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('Lahore');
  }, []);

  const handleSearch = (searchedCity) => {
    setCity(searchedCity);
    fetchWeather(searchedCity);
    setActiveTab('now');
  };

  const toggleFavorite = () => {
    if (!weatherData) return;
    const cityName = weatherData.name;
    if (favorites.includes(cityName)) {
      setFavorites(favorites.filter((c) => c !== cityName));
    } else {
      setFavorites([...favorites, cityName]);
    }
  };

  const isFavorite = weatherData ? favorites.includes(weatherData.name) : false;

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : ''}`}>
      <div className="app-container">
        <div className="app-header">
          <h1 className="app-title">Weather App</h1>
          <button 
            className="theme-toggle-btn" 
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <SearchBar onSearch={handleSearch} />

        <div className="nav-tabs">
          <button
            className={`tab-btn ${activeTab === 'now' ? 'active' : ''}`}
            onClick={() => setActiveTab('now')}
          >
            Now
          </button>
          <button
            className={`tab-btn ${activeTab === 'forecast' ? 'active' : ''}`}
            onClick={() => setActiveTab('forecast')}
          >
            Forecast
          </button>
          <button
            className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            Saved ({favorites.length})
          </button>
        </div>

        {loading && <p className="status-msg">Loading weather data...</p>}
        {error && <p className="error-msg">{error}</p>}

        {!loading && !error && activeTab === 'now' && weatherData && (
          <div className="weather-card">
            <div className="card-header">
              <h3 className="city-name">{weatherData.name}, {weatherData.sys?.country}</h3>
              <button className="fav-btn" onClick={toggleFavorite}>
                {isFavorite ? '★ Saved' : '☆ Save'}
              </button>
            </div>

            <div className="weather-main">
              {weatherData.weather && weatherData.weather[0] && (
                <img
                  src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                  alt={weatherData.weather[0].description}
                  className="weather-icon"
                />
              )}
              <h1 className="temp">{Math.round(weatherData.main?.temp)}°C</h1>
            </div>

            <p className="weather-desc">{weatherData.weather && weatherData.weather[0]?.description}</p>

            <div className="weather-details">
              <div className="detail-item">
                <span className="detail-label">Humidity</span>
                <span className="detail-value">{weatherData.main?.humidity}%</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Wind</span>
                <span className="detail-value">{weatherData.wind?.speed} m/s</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Feels Like</span>
                <span className="detail-value">{Math.round(weatherData.main?.feels_like)}°C</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'forecast' && (
          <ForecastScreen city={city} apiKey={API_KEY} />
        )}

        {activeTab === 'favorites' && (
          <FavoriteScreen
            favorites={favorites}
            onSelectCity={(selected) => handleSearch(selected)}
          />
        )}
      </div>
    </div>
  );
};

export default App;