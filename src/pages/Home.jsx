import React from "react";
import WeatherCard from "../components/WeatherCard";
import Forecast from "../components/Forecast";
import Loader from "../components/Loader";
import SearchHistory from "../components/SearchHistory";
import CityShortcuts from "../components/CityShortcuts";
import WeatherRadar from "../components/WeatherRadar";
import TemperatureRadar from "../components/TemperatureRadar";
import LiveWeatherMap from "../components/LiveWeatherMap";
import HourlyForecast from "../components/HourlyForecast";

const Home = ({ weather, forecast, fullForecast, loading, error, handleSearch, searchHistory }) => {
  return (
    <div className="flex flex-col gap-8 w-full max-w-7xl mx-auto pb-10">
      
      {/* Top Shortcuts */}
      <CityShortcuts onSelectCity={handleSearch} />

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start w-full">
        
        {/* Left Column (Weather Data + Maps) */}
        <div className="lg:col-span-2 flex flex-col gap-8 w-full items-center">
          
          {loading && <Loader />}
          
          {error && (
            <div className="mt-4 bg-red-500 bg-opacity-20 border border-red-500 p-4 rounded-xl w-full max-w-sm">
              <p className="font-semibold text-red-200">{error}</p>
            </div>
          )}

          {!loading && !error && weather && (
            <div className="w-full flex flex-col items-center gap-8">
              <div className="w-full flex flex-col md:flex-row gap-8 justify-start items-start">
                <div className="w-full md:w-1/3 lg:w-1/4 flex-shrink-0">
                  <Forecast data={forecast} />
                </div>
                <div className="flex-1 w-full flex justify-center items-start">
                  <WeatherCard data={weather} />
                </div>
              </div>
              
              <LiveWeatherMap weather={weather} />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            <WeatherRadar />
            <TemperatureRadar />
          </div>
        </div>

        {/* Right Column (Hourly + History) */}
        <div className="lg:col-span-1 flex flex-col gap-8 w-full">
          <div className="w-full flex flex-col gap-8 sticky top-24">
            {fullForecast && fullForecast.length > 0 && (
              <HourlyForecast data={fullForecast} />
            )}
            <SearchHistory history={searchHistory} onSelectCity={handleSearch} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
