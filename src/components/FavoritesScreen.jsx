import React from 'react';

const FavoritesScreen = ({ favorites, onSelectCity, onRemoveCity }) => {
  return (
    <div className="favorites-screen">
      <h3 className="forecast-title">Saved Cities</h3>

      {favorites.length === 0 ? (
        <p className="status-msg">No saved cities yet.</p>
      ) : (
        <div className="favorites-list">
          {favorites.map((cityName) => (
            <div key={cityName} className="favorite-item">
              <span>{cityName}</span>
              <div className="fav-item-actions">
                <button
                  type="button"
                  className="view-btn"
                  onClick={() => onSelectCity(cityName)}
                >
                  Open
                </button>
                <button
                  type="button"
                  className="remove-fav-btn"
                  onClick={() => onRemoveCity(cityName)}
                  aria-label={`Remove ${cityName}`}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesScreen;