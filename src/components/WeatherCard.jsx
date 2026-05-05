const WeatherCard = ({ data }) => {
  if (!data) return null;

  const icon = data.weather[0].icon;

  return (
    <div className="bg-gradient-to-br from-[#1E90FF] to-[#87CEFA] text-white p-8 rounded-[30px] shadow-2xl w-full max-w-md mx-auto mt-6 text-center">
      <h2 className="text-3xl font-bold mb-2">{data.name}</h2>

      <img
        className="mx-auto w-32 h-32 object-cover drop-shadow-lg"
        src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
        alt="weather"
      />

      <p className="text-5xl font-extrabold my-4">{Math.round(data.main.temp)}°C</p>
      <div className="text-lg flex justify-center gap-6 mb-6">
        <p>💧 Humidity: {data.main.humidity}%</p>
        <p className="font-medium capitalize">{data.weather[0].description}</p>
      </div>

      {/* Low & High Temperature Options */}
      <div className="flex flex-col gap-3 mt-4">
        <div className="bg-blue-500 bg-opacity-80 p-3 rounded-[15px] shadow-md flex justify-between items-center">
          <div className="text-left">
            <span className="text-xs text-blue-100 font-bold block">Low Temperature</span>
            <span className="font-semibold">{data.name}</span>
          </div>
          <span className="text-lg font-bold">{data.main.temp_min}°C</span>
        </div>

        <div className="bg-blue-700 bg-opacity-80 p-3 rounded-[15px] shadow-md flex justify-between items-center">
          <div className="text-left">
            <span className="text-xs text-blue-100 block">High Temperature</span>
            <span className="font-semibold">{data.name}</span>
          </div>
          <span className="text-lg font-bold">{data.main.temp_max}°C</span>
        </div>

        {/* Sunrise & Sunset Options */}
        <div className="bg-blue-500 bg-opacity-80 p-3 rounded-[15px] shadow-md flex justify-between items-center">
          <div className="text-left">
            <span className="text-xs text-blue-100 block">Sunrise</span>
            <span className="font-semibold">{data.name}</span>
          </div>
          <span className="text-lg font-bold">
            {new Date(data.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <div className="bg-blue-500 bg-opacity-80 p-3 rounded-[15px] shadow-md flex justify-between items-center">
          <div className="text-left">
            <span className="text-xs text-blue-100 block">Sunset</span>
            <span className="font-semibold">{data.name}</span>
          </div>
          <span className="text-lg font-bold">
            {new Date(data.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;