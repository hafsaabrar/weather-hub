import React, { useEffect, useState } from 'react';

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

  if (loading) return <p className="status-msg">Forecast load ho raha hai...</p>;

  return (
    <div className="forecast-screen">
      <h3 className="forecast-title">{city} ka 5-Day Forecast</h3>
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

export default ForecastScreen;