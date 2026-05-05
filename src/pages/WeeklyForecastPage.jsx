import React from 'react';

const WeeklyForecastPage = ({ fullForecast, cityName }) => {
  if (!fullForecast || fullForecast.length === 0) {
    return (
      <div className="flex justify-center items-center h-64 text-xl">
        No forecast data available. Please search for a city first.
      </div>
    );
  }

  // Group forecast by day
  const dailyData = {};
  
  fullForecast.forEach(item => {
    const date = item.dt_txt.split(' ')[0]; // Extract YYYY-MM-DD
    if (!dailyData[date]) {
      dailyData[date] = {
        date,
        min: item.main.temp_min,
        max: item.main.temp_max,
        icons: [item.weather[0].icon],
        descriptions: [item.weather[0].main] // Sunny, Rain, Clouds, etc.
      };
    } else {
      dailyData[date].min = Math.min(dailyData[date].min, item.main.temp_min);
      dailyData[date].max = Math.max(dailyData[date].max, item.main.temp_max);
      dailyData[date].icons.push(item.weather[0].icon);
      dailyData[date].descriptions.push(item.weather[0].main);
    }
  });

  const weeklyList = Object.values(dailyData).map(day => {
    // Pick the icon/description from the middle of the day for a better representation
    const midIndex = Math.floor(day.icons.length / 2);
    return {
      date: day.date,
      min: day.min,
      max: day.max,
      icon: day.icons[midIndex],
      description: day.descriptions[midIndex]
    };
  }).slice(0, 5); // Take 5 days

  return (
    <div className="w-full max-w-4xl mx-auto pb-10 px-4">
      <h2 className="text-3xl font-extrabold mb-8 text-center">
        Weekly Forecast for <span className="text-blue-400">{cityName}</span>
      </h2>

      <div className="flex flex-col gap-4">
        {weeklyList.map((item, index) => {
          // Format date to "Monday", "Tuesday" etc.
          const dateObj = new Date(item.date);
          const dayName = dateObj.toLocaleDateString(undefined, { weekday: 'long' });

          return (
            <div 
              key={index} 
              className="bg-gray-800 bg-opacity-60 backdrop-blur-md p-6 rounded-[20px] shadow-lg flex items-center justify-between hover:bg-gray-700 transition-colors"
            >
              <div className="flex-1 text-left">
                <h3 className="text-xl font-bold">{dayName}</h3>
                <p className="text-gray-400 text-sm mt-1">{dateObj.toLocaleDateString()}</p>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center">
                <img
                  className="w-16 h-16"
                  src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`}
                  alt={item.description}
                />
                <p className="font-medium text-lg capitalize">{item.description}</p>
              </div>

              <div className="flex-1 text-right flex flex-col items-end">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-xs text-blue-200">Min</p>
                    <p className="text-xl font-semibold text-blue-100">{Math.round(item.min)}°</p>
                  </div>
                  <div className="w-px h-8 bg-gray-600"></div>
                  <div className="text-center">
                    <p className="text-xs text-red-200">Max</p>
                    <p className="text-xl font-bold text-red-100">{Math.round(item.max)}°</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeeklyForecastPage;
