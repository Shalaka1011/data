const Forecast = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="flex justify-center flex-wrap mt-6 gap-4">
      {data.map((item, index) => {
        const icon = item.weather[0].icon;

        return (
          <div
            key={index}
            className="bg-white/70 p-4 rounded-xl shadow-lg w-28 text-center"
          >
            <p className="text-sm">
              {new Date(item.dt_txt).toLocaleDateString()}
            </p>

            <img
              className="mx-auto"
              src={`https://openweathermap.org/img/wn/${icon}.png`}
              alt="icon"
            />

            <p>{item.main.temp}°C</p>
          </div>
        );
      })}
    </div>
  );
};

export default Forecast;