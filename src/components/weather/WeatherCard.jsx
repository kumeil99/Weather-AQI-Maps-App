// src/components/weather/WeatherCard.jsx
import React from "react";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const { name, main, weather: details, wind, clouds } = weather;

  return (
    <div className="p-4 border rounded shadow bg-white">
      <h2 className="text-2xl font-bold">{name}</h2>

      <p className="text-lg">Temp: {main.temp} °C</p>
      <p>Feels like: {main.feels_like} °C</p>
      <p>Humidity: {main.humidity} %</p>
      <p>Wind: {wind.speed} m/s</p>
      <p>Clouds: {clouds.all} %</p>
      <p>Weather: {details[0].description}</p>

      <img
        src={`https://openweathermap.org/img/wn/${details[0].icon}@2x.png`}
        alt={details[0].description}
      />
    </div>
  );
};

export default WeatherCard;
