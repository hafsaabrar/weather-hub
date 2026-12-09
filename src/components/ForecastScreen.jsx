import React, { useEffect, useState } from 'react';

const convertTemp = (tempC, unit) => {
  if (typeof tempC !== 'number') return '--';
  return unit === 'F'
    ? `${Math.round((tempC * 9) / 5 + 32)}°F`
    : `${Math.round(tempC)}°C`;
};

const ForecastScreen = ({ city, apiKey, unit }) => {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!city) return;
    setLoading(true);
    setErrorMsg('');

    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${apiKey}`
    )
      .then((res) => {
        if (!res.ok) throw new Error('Could not load forecast for this city.');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data.list)) {
          const dailyItems = data.list
            .filter((_, idx) => idx % 8 === 0)
            .slice(0, 5);
          setForecast(dailyItems);
        } else {
          setForecast([]);
        }
      })
      .catch((err) => {
        setErrorMsg(err.message);
        setForecast([]);
      })
      .finally(() => setLoading(false));
  }, [city, apiKey]);

  if (loading) {
    return <p className="status-msg">Loading 5-day forecast...</p>;
  }

  if (errorMsg) {
    return <p className="error-msg">{errorMsg}</p>;
  }

  return (
    <div className="forecast-screen">
      <h3 className="forecast-title">{city} — 5-Day Forecast</h3>

      <div className="forecast-list">
        {forecast.map((item, idx) => {
          const dateText = new Date(item.dt * 1000).toLocaleDateString(
            'en-US',
            {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            }
          );
          const desc = item.weather?.[0]?.description || '';
          const icon = item.weather?.[0]?.icon || '01d';

          return (
            <div key={item.dt || idx} className="forecast-item">
              <span className="forecast-date">{dateText}</span>
              <img
                src={`https://openweathermap.org/img/wn/${icon}.png`}
                alt={desc}
                className="forecast-icon"
              />
              <span className="forecast-desc">{desc}</span>
              <span className="forecast-temp">
                {convertTemp(item.main?.temp, unit)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastScreen;