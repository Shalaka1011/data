import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import Loader from "./components/Loader";

import {
  getWeatherByCity,
  getWeatherByCoords,
  getForecast,
} from "./services/weatherApi";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        try {
          setLoading(true);
          const data = await getWeatherByCoords(
            pos.coords.latitude,
            pos.coords.longitude
          );
          setWeather(data);
          setLoading(false);
        } catch {
          setLoading(false);
        }
      });
    }
  }, []);

  const handleSearch = async (city) => {
    try {
      setLoading(true);
      setError("");

      const data = await getWeatherByCity(city);
      setWeather(data);

      const forecastData = await getForecast(city);
      setForecast(forecastData);

      setLoading(false);
    } catch {
      setLoading(false);
      setWeather(null);
      setForecast([]);
      setError("City not found");
    }
  };

  const getBackground = () => {
    if (!weather) return "bg-gradient-to-r from-gray-800 to-gray-900";

    const condition = weather.weather[0].main.toLowerCase();

    if (condition.includes("clear"))
      return "bg-[url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b')] bg-cover";
    if (condition.includes("cloud"))
      return "bg-[url('https://images.unsplash.com/photo-1501630834273-4b5604d2ee31')] bg-cover";
    if (condition.includes("rain"))
      return "bg-[url('https://images.unsplash.com/photo-1501696461415-6bd6660c6742')] bg-cover";

    return "bg-gradient-to-r from-gray-800 to-gray-900";
  };

  return (
    <div className={`min-h-screen text-white text-center p-6 ${getBackground()}`}>
      <h1 className="text-3xl font-bold">🌦️ Weather App</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <Loader />}

      {error && <p className="mt-4 font-semibold">{error}</p>}

      <WeatherCard data={weather} />
      <Forecast data={forecast} />
    </div>
  );
}

export default App;