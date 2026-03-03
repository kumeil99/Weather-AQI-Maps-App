// Placeholder: Will implement later
// src/hooks/useAQI.js
import { useState } from "react";
import { fetchAQIByCoords } from "../api/aqi.api.js";

export const useAQI = () => {
  const [aqi, setAqi] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getAQI = async (lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchAQIByCoords(lat, lon);
      setAqi(data);
    } catch (err) {
      setError(err.message);
      setAqi(null);
    } finally {
      setLoading(false);
    }
  };

  return { aqi, loading, error, getAQI };
};


