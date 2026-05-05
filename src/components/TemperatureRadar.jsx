import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import "leaflet/dist/leaflet.css";

const API_KEY = "4eddeec750891a6ac1915550e3aaf9c0";

const TemperatureRadar = () => {
  return (
    <div className="bg-gray-800 bg-opacity-70 rounded-3xl p-6 shadow-2xl w-full h-[500px] flex flex-col border border-gray-700 relative overflow-hidden">
      <div className="flex justify-between items-center mb-4 z-10">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
          🔥 Temperature Heatmap
        </h3>
      </div>
      
      <div className="flex-1 rounded-2xl overflow-hidden relative z-0 border border-gray-600 shadow-inner">
        <MapContainer center={[20.5937, 78.9629]} zoom={4} style={{ height: "100%", width: "100%", background: '#1a1a1a' }} zoomControl={false}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {/* OpenWeatherMap Temperature Layer */}
          <TileLayer
            url={`https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${API_KEY}`}
            opacity={0.7}
          />
        </MapContainer>
      </div>
      {/* Legend */}
      <div className="mt-4 flex flex-col items-center">
        <div className="w-full max-w-sm h-3 rounded-full bg-gradient-to-r from-purple-600 via-blue-500 via-green-400 via-yellow-400 to-red-600" />
        <div className="w-full max-w-sm flex justify-between text-xs text-gray-400 mt-1 font-bold">
          <span>-40°C</span>
          <span>0°C</span>
          <span>40°C+</span>
        </div>
      </div>
    </div>
  );
};

export default TemperatureRadar;
