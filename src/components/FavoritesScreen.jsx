import React from 'react';

const FavoriteScreen = ({ favorites, onSelectCity }) => {
  return (
    <div className="favorites-screen">
      <h3 className="forecast-title">Saved Cities</h3>
      {favorites.length === 0 ? (
        <p className="status-msg">no saved city.</p>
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

export default FavoriteScreen;