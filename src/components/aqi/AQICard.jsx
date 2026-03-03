// src/components/aqi/AQICard.jsx
import React from "react";
import { getAQICategory } from "../../utils/aqiHelper.js";

const AQICard = ({ aqi }) => {
  if (!aqi) return null;

  const { label, color } = getAQICategory(aqi.main.aqi);

  return (
    <div
      className="p-6 rounded-lg shadow-md mt-4"
      style={{ backgroundColor: color }}
    >
      <h2 className="text-xl font-bold mb-2">Air Quality Index</h2>
      <p><strong>AQI Level:</strong> {aqi.main.aqi}</p>
      <p><strong>Status:</strong> {label}</p>

      <div className="mt-3 text-sm">
        <p>PM2.5: {aqi.components.pm2_5}</p>
        <p>PM10: {aqi.components.pm10}</p>
        <p>CO: {aqi.components.co}</p>
      </div>
    </div>
  );
};

export default AQICard;
