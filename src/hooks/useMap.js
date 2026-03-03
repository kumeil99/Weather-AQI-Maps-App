import { useState } from "react";

export const useMap = (initialCenter, initialZoom = 8) => {
  const [center, setCenter] = useState(initialCenter);
  const [zoom, setZoom] = useState(initialZoom);
  const [markers, setMarkers] = useState([]);

  const setMapCenter = (lat, lon) => {
    setCenter({ lat, lon });
  };

  const addMarker = (lat, lon, label, weather = null, aqi = null) => {
    setMarkers([
      {
        lat,
        lon,
        label,
        weather,
        aqi,
      },
    ]);
  };

  return {
    center,
    zoom,
    markers,
    setMapCenter,
    addMarker,
  };
};
