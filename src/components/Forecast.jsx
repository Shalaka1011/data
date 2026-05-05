const Forecast = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible justify-start md:items-center mt-6 gap-4 w-full pb-4 md:pb-0">
      {data.map((item, index) => {
        const icon = item.weather[0].icon;

        return (
          <div
            key={index}
            className="bg-blue-700 bg-opacity-80 text-white p-4 rounded-[20px] shadow-xl w-32 md:w-full max-w-[160px] text-center flex-shrink-0"
          >
            <p className="text-sm font-medium">
              {new Date(item.dt_txt).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
            </p>

            <img
              className="mx-auto"
              src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
              alt="icon"
            />

            <p className="font-bold text-lg">{Math.round(item.main.temp)}°C</p>
          </div>
        );
      })}
    </div>
  );
};

export default Forecast;