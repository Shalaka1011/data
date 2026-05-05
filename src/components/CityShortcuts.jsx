import React, { useEffect, useState } from 'react';
import { getWeatherByCity } from '../services/weatherApi';

const shortcutCities = ["Mumbai", "Delhi", "Bengaluru", "New York", "London"];

const CityShortcuts = ({ onSelectCity }) => {
  const [citiesData, setCitiesData] = useState([]);

  useEffect(() => {
    const fetchCities = async () => {
      const results = [];
      for (const city of shortcutCities) {
        try {
          const data = await getWeatherByCity(city);
          results.push(data);
        } catch (err) {
          console.error("Failed to fetch shortcut city:", city);
        }
      }
      setCitiesData(results);
    };

    fetchCities();
  }, []);

  if (citiesData.length === 0) return null;

  return (
    <div className="w-full flex gap-4 overflow-x-auto py-4 px-2 no-scrollbar">
      {citiesData.map((data, index) => (
        <button
          key={index}
          onClick={() => onSelectCity(data.name)}
          className="flex-shrink-0 bg-gray-800 bg-opacity-60 backdrop-blur-md hover:bg-blue-600 transition-colors p-3 rounded-2xl flex items-center gap-3 shadow-sm border border-gray-700 hover:border-blue-400"
        >
          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}.png`}
            alt="icon"
            className="w-10 h-10 drop-shadow-md"
          />
          <div className="text-left">
            <p className="text-sm font-semibold text-white">{data.name}</p>
            <p className="text-xs text-blue-200">{data.weather[0].main}</p>
          </div>
          <span className="text-lg font-bold text-white ml-2">{Math.round(data.main.temp)}°</span>
        </button>
      ))}
    </div>
  );
};

export default CityShortcuts;
