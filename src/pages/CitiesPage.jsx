import React, { useState, useEffect } from 'react';
import { getWeatherForCities } from '../services/weatherApi';
import Loader from '../components/Loader';

const CitiesPage = ({ favoriteCities, setFavoriteCities, onSelectCity }) => {
  const [citiesWeather, setCitiesWeather] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newCity, setNewCity] = useState('');

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      const data = await getWeatherForCities(favoriteCities);
      setCitiesWeather(data);
      setLoading(false);
    };

    if (favoriteCities.length > 0) {
      fetchWeather();
    } else {
      setCitiesWeather([]);
    }
  }, [favoriteCities]);

  const handleAddCity = (e) => {
    e.preventDefault();
    const city = newCity.trim();
    if (!city) return;
    
    // Check if city already exists (case-insensitive)
    if (!favoriteCities.some(c => c.toLowerCase() === city.toLowerCase())) {
      setFavoriteCities([...favoriteCities, city]);
    }
    setNewCity('');
  };

  const handleRemoveCity = (e, cityToRemove) => {
    e.stopPropagation();
    setFavoriteCities(favoriteCities.filter(c => c.toLowerCase() !== cityToRemove.toLowerCase()));
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-10 px-4">
      <h2 className="text-3xl font-extrabold mb-8 text-center">Favorite Cities</h2>

      <form onSubmit={handleAddCity} className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="Add a city to favorites..."
          value={newCity}
          onChange={(e) => setNewCity(e.target.value)}
          className="px-6 py-3 w-full max-w-md rounded-l-full bg-gray-800 text-white focus:outline-none border border-gray-700"
        />
        <button 
          type="submit" 
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-r-full font-bold transition-colors"
        >
          Add
        </button>
      </form>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {citiesWeather.map((weather, index) => (
            <div 
              key={index}
              onClick={() => onSelectCity(weather.name)}
              className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 p-6 rounded-[20px] shadow-lg cursor-pointer hover:border-blue-500 transition-all flex flex-col items-center group relative"
            >
              <button 
                onClick={(e) => handleRemoveCity(e, weather.name)}
                className="absolute top-3 right-3 text-gray-400 hover:text-red-400 bg-gray-800 hover:bg-gray-700 rounded-full w-8 h-8 flex items-center justify-center opacity-70 hover:opacity-100 transition-all shadow-md"
                title="Remove from favorites"
              >
                ✕
              </button>

              <h3 className="text-xl font-bold text-white mb-2">{weather.name}</h3>
              <img
                className="w-16 h-16"
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
              />
              <p className="text-3xl font-extrabold text-white my-2">{Math.round(weather.main.temp)}°C</p>
              <p className="text-gray-400 capitalize">{weather.weather[0].description}</p>
              
              <div className="flex gap-4 mt-4 text-sm text-gray-300">
                <p>H: {Math.round(weather.main.temp_max)}°</p>
                <p>L: {Math.round(weather.main.temp_min)}°</p>
              </div>
            </div>
          ))}

          {favoriteCities.length === 0 && (
            <div className="col-span-full text-center text-gray-400 py-10">
              No favorite cities added yet.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CitiesPage;
