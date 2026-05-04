const WeatherCard = ({ data }) => {
  if (!data) return null;

  const icon = data.weather[0].icon;

  return (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl w-72 mx-auto mt-6 text-center">
      <h2 className="text-xl font-semibold">{data.name}</h2>

      <img
        className="mx-auto"
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt="weather"
      />

      <p className="text-lg">🌡️ {data.main.temp}°C</p>
      <p>💧 Humidity: {data.main.humidity}%</p>
      <p className="font-medium">{data.weather[0].main}</p>
    </div>
  );
};

export default WeatherCard;