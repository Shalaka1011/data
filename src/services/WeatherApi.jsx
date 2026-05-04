const API_KEY = "4eddeec750891a6ac1915550e3aaf9c0"; // <-- paste your OpenWeather key

// 🌆 Get weather by city
export const getWeatherByCity = async (city) => {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "City not found");
    }

    return data;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
};

// 🌍 Get weather by coordinates (GPS)
export const getWeatherByCoords = async (lat, lon) => {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Location not found");
    }

    return data;
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
};

// 📅 Get 5-day forecast
export const getForecast = async (city) => {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Forecast not found");
    }

    // Take one data per day (every 8 items = 24 hrs)
    const dailyData = data.list.filter((_, index) => index % 8 === 0);

    return dailyData.slice(0, 5);
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
};