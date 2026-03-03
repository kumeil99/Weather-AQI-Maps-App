// Placeholder: Will implement later
// src/api/aqi.api.js
import { WEATHER_API_KEY, WEATHER_BASE_URL } from "./api.config.js";

export const fetchAQIByCoords = async (lat, lon) => {
  try {
    const response = await fetch(
      `${WEATHER_BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch AQI data");
    }

    const data = await response.json();
    return data.list[0]; // returns main & components
  } catch (error) {
    console.error("AQI API Error:", error);
    throw error;
  }
};
