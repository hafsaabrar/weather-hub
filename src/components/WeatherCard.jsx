import React from 'react';

const formatTemp = (tempC, unit) => {
  if (typeof tempC !== 'number') return '--';
  if (unit === 'F') {
    return `${Math.round((tempC * 9) / 5 + 32)}°F`;
  }
  return `${Math.round(tempC)}°C`;
};

const WeatherCard = ({ data, unit, isFavorite, onToggleFavorite }) => {
  if (!data) return null;

  const { name, main, weather, wind, sys } = data;
  const iconCode = weather && weather[0] ? weather[0].icon : '01d';
  const description =
    weather && weather[0] ? weather[0].description : 'Clear sky';

  const windSpeed =
    typeof wind?.speed === 'number'
      ? unit === 'F'
        ? `${(wind.speed * 2.237).toFixed(1)} mph`
        : `${wind.speed} m/s`
      : '--';

  return (
    <div className="weather-card">
      <div className="card-header">
        <div>
          <h3 className="city-name">
            {name}
            {sys?.country ? `, ${sys.country}` : ''}
          </h3>
          <p className="weather-desc">{description}</p>
        </div>

        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'saved' : ''}`}
          onClick={onToggleFavorite}
        >
          {isFavorite ? '★ Saved' : '☆ Save'}
        </button>
      </div>

      <div className="weather-main">
        <img
          src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`}
          alt={description}
          className="weather-icon"
        />
        <h1 className="temp">{formatTemp(main?.temp, unit)}</h1>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{main?.humidity ?? '--'}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{windSpeed}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Feels Like</span>
          <span className="detail-value">
            {formatTemp(main?.feels_like, unit)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;