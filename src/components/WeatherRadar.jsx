import React, { useState } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import "leaflet/dist/leaflet.css";

const API_KEY = "4eddeec750891a6ac1915550e3aaf9c0";

const WeatherRadar = () => {
  const [timeState, setTimeState] = useState('Now');

  return (
    <div className="bg-gray-800 bg-opacity-70 rounded-3xl p-6 shadow-2xl w-full h-[500px] flex flex-col border border-gray-700 relative overflow-hidden">
      <div className="flex justify-between items-center mb-4 z-10">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
          📡 Weather Radar
        </h3>
        <div className="bg-gray-900 rounded-full p-1 flex gap-1 shadow-inner">
          {['Now', 'Today', 'Tomorrow'].map((t) => (
            <button
              key={t}
              onClick={() => setTimeState(t)}
              className={`px-4 py-1 text-sm font-semibold rounded-full transition-all ${
                timeState === t ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 rounded-2xl overflow-hidden relative z-0 border border-gray-600 shadow-inner">
        <MapContainer center={[20.5937, 78.9629]} zoom={4} style={{ height: "100%", width: "100%", background: '#1a1a1a' }} zoomControl={false}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {/* OpenWeatherMap Precipitation Layer */}
          <TileLayer
            url={`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${API_KEY}`}
            opacity={0.8}
          />
        </MapContainer>
        {/* Mock overlay for Today/Tomorrow to simulate changing data */}
        {timeState !== 'Now' && (
          <div className="absolute inset-0 bg-blue-900 bg-opacity-20 flex items-center justify-center pointer-events-none z-[1000]">
            <span className="bg-black bg-opacity-60 px-4 py-2 rounded-xl text-blue-200 font-bold backdrop-blur-sm">
              Simulating Forecast for {timeState}...
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherRadar;
