import React from 'react';

const WeatherCard = ({ data }) => {
  if (!data) return null;

  const { name, main, weather, wind, sys } = data;

  return (
    <div className="weather-card">
      <h3 className="city-name">{name}, {sys?.country}</h3>

      <div className="weather-main">
        {weather && weather[0] && (
          <img 
            src={`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`} 
            alt={weather[0].description} 
            className="weather-icon" 
          />
        )}
        <h1 className="temp">{Math.round(main?.temp)}°C</h1>
      </div>

      <p className="weather-desc">{weather && weather[0]?.description}</p>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{main?.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{wind?.speed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Feels Like</span>
          <span className="detail-value">{Math.round(main?.feels_like)}°C</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;