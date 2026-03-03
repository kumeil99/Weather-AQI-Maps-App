// src/hooks/useWeather.js
import { useState, useEffect } from "react";

/*
  useWeather Hook
  ----------------
  Handles:
  - Fetching weather data for a given city
  - Loading and error states
  - Returns the weather data including coordinates for AQI
*/

export const useWeather = (initialCity = "Peshawar") => {
  const [city, setCity] = useState(initialCity);      // Current city input
  const [weatherData, setWeatherData] = useState(null); // Full weather response
  const [loading, setLoading] = useState(false);      // Loading state
  const [error, setError] = useState(null);           // Error state

  // -------------------------------
  // Main function to fetch weather
  // -------------------------------
  const fetchWeather = async (searchCity) => {
    setLoading(true);
    setError(null);
    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

      // ⚡ Fetch weather data from OpenWeatherMap
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${apiKey}&units=metric`
      );

      if (!res.ok) throw new Error("City not found or API error");

      const data = await res.json();

      // ⚡ Here we store full data including coordinates for AQI
      setWeatherData(data);

      // ✅ Return data immediately so Home.jsx can use coordinates for AQI
      return data;
      console.log("API KEY:", import.meta.env.VITE_WEATHER_API_KEY);

    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      throw err; // important to throw so Home.jsx knows
    } finally {
      setLoading(false);
    }
  };

  // -------------------------------
  // Optional: fetch initial city on mount
  // -------------------------------
  useEffect(() => {
    fetchWeather(city);
  }, []);

  return { city, setCity, weatherData, loading, error, fetchWeather };
  
};
