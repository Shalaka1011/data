import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PuneTalukas from "./pages/PuneTalukas";

import {
  getWeatherByCity,
  getWeatherByCoords,
  getFullForecast,
} from "./services/weatherApi";
import WeeklyForecastPage from "./pages/WeeklyForecastPage";
import CitiesPage from "./pages/CitiesPage";
import AboutPage from "./pages/AboutPage";

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [fullForecast, setFullForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = localStorage.getItem("weatherSearchHistory");
    return saved ? JSON.parse(saved) : [];
  });

  const [favoriteCities, setFavoriteCities] = useState(() => {
    const saved = localStorage.getItem("weatherFavoriteCities");
    return saved ? JSON.parse(saved) : ["Pune", "Mumbai", "Delhi"];
  });

  useEffect(() => {
    localStorage.setItem("weatherSearchHistory", JSON.stringify(searchHistory));
  }, [searchHistory]);

  useEffect(() => {
    localStorage.setItem("weatherFavoriteCities", JSON.stringify(favoriteCities));
  }, [favoriteCities]);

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

          if (data && data.name) {
            const fullData = await getFullForecast(data.name);
            setFullForecast(fullData);
            const dailyData = fullData.filter((_, index) => index % 8 === 0);
            setForecast(dailyData.slice(0, 5));
          }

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

      const fullForecastData = await getFullForecast(city);
      setFullForecast(fullForecastData);

      const dailyData = fullForecastData.filter((_, index) => index % 8 === 0);
      setForecast(dailyData.slice(0, 5));

      setSearchHistory((prev) => {
        const newHistory = [data.name, ...prev.filter((c) => c !== data.name)];
        return newHistory.slice(0, 5); // keep last 5
      });

      setLoading(false);
    } catch {
      setLoading(false);
      setWeather(null);
      setForecast([]);
      setError("City not found");
    }
  };

  const getBackground = () => {
    if (activeTab === "pune") return "bg-gradient-to-r from-gray-900 to-gray-800"; // static bg for Pune page
    if (!weather) return "bg-gradient-to-r from-gray-900 to-gray-800";

    const condition = weather.weather[0].main.toLowerCase();

    if (condition.includes("clear"))
      return "bg-[url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b')] bg-cover";
    if (condition.includes("cloud"))
      return "bg-[url('https://images.unsplash.com/photo-1501630834273-4b5604d2ee31')] bg-cover";
    if (condition.includes("rain"))
      return "bg-[url('https://images.unsplash.com/photo-1501696461415-6bd6660c6742')] bg-cover";

    return "bg-gradient-to-r from-gray-900 to-gray-800";
  };

  return (
    <div className={`min-h-screen text-white text-center flex flex-col transition-all ${getBackground()}`}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} onSearch={handleSearch} />

      <div className="flex-1 w-full px-4 md:px-8 mt-4">
        {activeTab === "home" && (
          <Home
            weather={weather}
            forecast={forecast}
            fullForecast={fullForecast}
            loading={loading}
            error={error}
            handleSearch={handleSearch}
            searchHistory={searchHistory}
          />
        )}
        {activeTab === "weekly" && (
          <WeeklyForecastPage fullForecast={fullForecast} cityName={weather?.name} />
        )}
        {activeTab === "cities" && (
          <CitiesPage
            favoriteCities={favoriteCities}
            setFavoriteCities={setFavoriteCities}
            onSelectCity={(city) => {
              handleSearch(city);
              setActiveTab("home");
            }}
          />
        )}
        {activeTab === "about" && <AboutPage />}
        {activeTab === "pune" && <PuneTalukas />}
      </div>
    </div>
  );
}

export default App;