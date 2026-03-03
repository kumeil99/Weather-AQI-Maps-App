import L from "leaflet";

export const getAQIIcon = (aqi) => {
  let color = "green";
  if (aqi > 150) color = "red";
  else if (aqi > 100) color = "orange";
  
  return L.icon({
    iconUrl: `/icons/marker-${color}.png`,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });
};
