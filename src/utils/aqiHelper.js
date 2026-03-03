// Placeholder: Will implement later
// src/utils/aqiHelper.js

export const getAQICategory = (aqi) => {
  switch(aqi) {
    case 1: return { label: "Good", color: "green" };
    case 2: return { label: "Fair", color: "lime" };
    case 3: return { label: "Moderate", color: "yellow" };
    case 4: return { label: "Poor", color: "orange" };
    case 5: return { label: "Very Poor", color: "red" };
    default: return { label: "Unknown", color: "gray" };
  }
};
