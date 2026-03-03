// Placeholder: Will implement later
// src/api/weather.api.js
import { WEATHER_BASE_URL, WEATHER_API_KEY } from "./api.config.js";

// Fetch weather for a given city
export const fetchWeatherByCity = async (city) => {
  try {
    const response = await fetch(
      `${WEATHER_BASE_URL}/weather?q=${city}&units=metric&appid=${WEATHER_API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();
    return data; // Will normalize later
  } catch (error) {
    console.error("Weather API Error:", error);
    throw error;
  }
};
