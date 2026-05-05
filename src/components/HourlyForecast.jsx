import React from 'react';

const HourlyForecast = ({ data }) => {
  if (!data || data.length === 0) return null;

  // Take the first 8 items for a ~24-hour forecast (3-hour intervals)
  const hourlyData = data.slice(0, 8);

  return (
    <div className="bg-gray-800 bg-opacity-70 text-white p-6 rounded-[20px] shadow-xl w-full">
      <h3 className="text-xl font-bold mb-4 text-left">24-Hour Forecast</h3>
      
      <div className="flex overflow-x-auto gap-4 pb-2 custom-scrollbar">
        {hourlyData.map((item, index) => {
          const icon = item.weather[0].icon;
          // Format time to like "3 PM"
          const time = new Date(item.dt_txt).toLocaleTimeString([], { hour: 'numeric', hour12: true });

          return (
            <div
              key={index}
              className="bg-gray-700 hover:bg-gray-600 transition-colors p-4 rounded-2xl flex flex-col items-center min-w-[80px] flex-shrink-0"
            >
              <p className="text-sm font-medium text-gray-300">{time}</p>
              <img
                className="w-12 h-12 my-1"
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt="weather icon"
              />
              <p className="font-bold text-lg">{Math.round(item.main.temp)}°</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HourlyForecast;
