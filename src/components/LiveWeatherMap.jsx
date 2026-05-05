import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import "leaflet/dist/leaflet.css";

// Helper to re-center map when weather coordinates change
function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

const LiveWeatherMap = ({ weather }) => {
  const [timeState, setTimeState] = useState('Now');
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      const states = ['Now', 'Today', 'Tomorrow'];
      let i = states.indexOf(timeState);
      interval = setInterval(() => {
        i = (i + 1) % states.length;
        setTimeState(states[i]);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, timeState]);

  if (!weather || !weather.coord) return null;

  const { lat, lon } = weather.coord;
  
  // Custom Icon representing current weather
  const weatherIcon = L.icon({
    iconUrl: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`,
    iconSize: [80, 80],
    iconAnchor: [40, 80],
    popupAnchor: [0, -80],
  });

  // Calculate simulated opacity based on timeState for visual animation
  const radarOpacity = timeState === 'Now' ? 0.8 : (timeState === 'Today' ? 0.5 : 0.2);

  return (
    <div className="bg-gray-800 bg-opacity-70 rounded-3xl p-6 shadow-2xl w-full flex flex-col border border-gray-700 relative overflow-hidden">
      <div className="flex justify-between items-center mb-4 z-10">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
          🌍 Live Weather Map
        </h3>
      </div>
      
      <div className="w-full h-[400px] rounded-2xl overflow-hidden relative z-0 border border-gray-600 shadow-inner">
        <MapContainer center={[lat, lon]} zoom={10} style={{ height: "100%", width: "100%", background: '#1a1a1a' }} zoomControl={false}>
          <ChangeView center={[lat, lon]} zoom={10} />
          
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          
          <TileLayer
            url={`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=4eddeec750891a6ac1915550e3aaf9c0`}
            opacity={radarOpacity}
            className="transition-opacity duration-1000"
          />
          
          <Marker position={[lat, lon]} icon={weatherIcon}>
            <Popup>
              <strong className="text-lg">{weather.name}</strong><br/>
              <span className="capitalize">{weather.weather[0].description}</span>
            </Popup>
          </Marker>
        </MapContainer>

        {/* Animation Overlay Indicator */}
        {timeState !== 'Now' && (
           <div className="absolute inset-0 bg-blue-900 bg-opacity-20 flex items-center justify-center pointer-events-none z-[1000] transition-opacity duration-1000">
             <span className="bg-black bg-opacity-70 px-6 py-3 rounded-2xl text-blue-200 font-bold backdrop-blur-md text-xl shadow-2xl border border-blue-500/50">
               Simulating Forecast: {timeState}
             </span>
           </div>
        )}
      </div>

      <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4 z-10">
        <div className="bg-gray-900 rounded-full p-1 flex gap-1 shadow-inner border border-gray-700">
          {['Now', 'Today', 'Tomorrow'].map((t) => (
            <button
              key={t}
              onClick={() => { setTimeState(t); setIsPlaying(false); }}
              className={`px-6 py-2 text-sm font-semibold rounded-full transition-all ${
                timeState === t ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-all shadow-lg border border-transparent ${
            isPlaying ? 'bg-red-500/20 text-red-400 hover:bg-red-500/40 border-red-500/50' : 'bg-green-500 text-white hover:bg-green-600'
          }`}
        >
          {isPlaying ? '⏸ Stop Animation' : '▶ Play Animation'}
        </button>
      </div>
    </div>
  );
};

export default LiveWeatherMap;
