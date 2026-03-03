import { useState, useEffect } from "react";
import MapView from "../components/maps/MapView";
import CabSelector from "../components/CabSelector";
import Navbar from "../components/Navbar";
import WeatherCard from "../components/weather/WeatherCard";
import AQICard from "../components/aqi/AQICard";

import { useWeather } from "../hooks/useWeather";
import { useAQI } from "../hooks/useAQI";
import { getCurrentLocation } from "../utils/getCurrentLocation";
import AirportSelector from "../components/AirportSelector";
import PickupSelector from "../components/PickupSelector";


const Home = () => {
  const [city, setCity] = useState("");
  const [center, setCenter] = useState({ lat: 34.0, lon: 71.5 });
  const [markers, setMarkers] = useState([]);
  const [rides, setRides] = useState([]);
  const [pickup, setPickup] = useState(null);
  const [drop, setDrop] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [activeTab, setActiveTab] = useState("Cab Booking");

  const { weatherData, fetchWeather } = useWeather();
  const { aqi, getAQI } = useAQI();


    useEffect(() => {
  const saved = localStorage.getItem("rides");
  if (saved) {
    setRides(JSON.parse(saved));
  }
}, []);

useEffect(() => {
  localStorage.setItem("rides", JSON.stringify(rides));
}, [rides]);

  useEffect(() => {
    const loadLocation = async () => {
      try {
        const { lat, lon } = await getCurrentLocation();
        setCenter({ lat, lon });
        setMarkers([{ lat, lon, label: "Current Location" }]);
        getAQI(lat, lon);
      } catch {
        console.log("Location permission denied");
      }
    };
    loadLocation();
  }, []);




  const handleSearch = async () => {
    if (!city.trim()) return;
    const data = await fetchWeather(city);
    if (!data?.coord) return;

    const { lat, lon } = data.coord;
    setCenter({ lat, lon });
    setMarkers([{ lat, lon, label: city }]);
    getAQI(lat, lon);
  };

  const handleBook = (ride) => {
    setRides([...rides, ride]);
    alert("Ride booked successfully!");
    setPickup(null);
    setDrop(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Navbar
        city={city}
        setCity={setCity}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSearch={handleSearch}
      />

      <div className="p-4">
        {activeTab === "Cab Booking" && (
        
        )}

        {activeTab === "Weather" && weatherData && (
          <WeatherCard weather={weatherData} />
        )}

        {activeTab === "AQI" && aqi && <AQICard aqi={aqi} />}
      </div>
    </div>
  );
};

export default Home;
