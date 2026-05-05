import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { getWeatherByCoords } from "../services/weatherApi";

// Fix for default Leaflet markers in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const talukas = [
  { name: "Pune City", lat: 18.5204, lon: 73.8567 },
  { name: "Haveli", lat: 18.4239, lon: 73.8647 },
  { name: "Khed", lat: 18.8475, lon: 73.8961 },
  { name: "Junnar", lat: 19.2064, lon: 73.8752 },
  { name: "Shirur", lat: 18.8285, lon: 74.3804 },
  { name: "Baramati", lat: 18.1517, lon: 74.5768 },
  { name: "Indapur", lat: 18.1154, lon: 75.0256 },
  { name: "Daund", lat: 18.4611, lon: 74.5794 },
  { name: "Bhor", lat: 18.1691, lon: 73.8443 },
  { name: "Velha", lat: 18.2931, lon: 73.6669 },
  { name: "Purandar", lat: 18.2743, lon: 74.0049 },
  { name: "Mulshi", lat: 18.5201, lon: 73.5186 },
  { name: "Maval", lat: 18.7505, lon: 73.4542 },
  { name: "Ambegaon", lat: 19.0345, lon: 73.8587 },
];

function ChangeView({ center }) {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
}

const PuneTalukas = () => {
  const [talukaWeather, setTalukaWeather] = useState({});
  const [selectedTaluka, setSelectedTaluka] = useState(talukas[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllWeather = async () => {
      setLoading(true);
      const results = {};
      for (const taluka of talukas) {
        try {
          const data = await getWeatherByCoords(taluka.lat, taluka.lon);
          results[taluka.name] = data;
        } catch (error) {
          console.error(`Failed to fetch weather for ${taluka.name}`);
        }
      }
      setTalukaWeather(results);
      setLoading(false);
    };

    fetchAllWeather();
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto pb-10">
      <h2 className="text-3xl font-extrabold mb-8 text-white drop-shadow-md text-left">
        Pune Talukas <span className="text-blue-400">Weather Explorer</span>
      </h2>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Taluka List */}
        <div className="flex-1 bg-gray-800 bg-opacity-70 backdrop-blur-md rounded-3xl p-6 shadow-2xl h-[700px] overflow-y-auto border border-gray-700">
          {loading ? (
            <div className="flex justify-center items-center h-full">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {talukas.map((taluka) => {
                const weather = talukaWeather[taluka.name];
                if (!weather) return null;

                const isSelected = selectedTaluka.name === taluka.name;

                return (
                  <div
                    key={taluka.name}
                    onClick={() => setSelectedTaluka(taluka)}
                    className={`cursor-pointer transition-all p-5 rounded-2xl shadow-md border-2 ${
                      isSelected 
                        ? "border-blue-500 bg-gradient-to-br from-blue-600 to-blue-800 transform scale-[1.02]" 
                        : "border-transparent bg-gray-700 hover:bg-gray-600"
                    }`}
                  >
                    <h3 className="text-xl font-bold mb-3">{taluka.name}</h3>
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-3xl font-bold">{Math.round(weather.main.temp)}°C</p>
                      <img
                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                        alt="icon"
                        className="w-16 h-16 drop-shadow-md"
                      />
                    </div>
                    <div className="flex justify-between text-xs text-blue-100 font-semibold bg-black bg-opacity-20 p-2 rounded-lg">
                      <span>🌅 {new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span>🌇 {new Date(weather.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Map Area */}
        <div className="w-full lg:w-[600px] h-[700px] rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-700 relative z-0 bg-gray-900">
          <MapContainer
            center={[selectedTaluka.lat, selectedTaluka.lon]}
            zoom={9}
            style={{ height: "100%", width: "100%" }}
          >
            <ChangeView center={[selectedTaluka.lat, selectedTaluka.lon]} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />
            {talukas.map((taluka) => (
              <Marker key={taluka.name} position={[taluka.lat, taluka.lon]}>
                <Popup>
                  <strong className="text-lg">{taluka.name}</strong><br />
                  <span className="text-blue-600 font-bold text-base">
                    {talukaWeather[taluka.name] ? `${Math.round(talukaWeather[taluka.name].main.temp)}°C` : 'Loading...'}
                  </span>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default PuneTalukas;
