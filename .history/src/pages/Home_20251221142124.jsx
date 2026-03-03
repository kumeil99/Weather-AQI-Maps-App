import { useState, useEffect } from "react";
import MapView from "../components/maps/MapView";
import CabSelector from "../components/CabSelector";
import Navbar from "../components/Navbar";
import WeatherCard from "../components/weather/WeatherCard";
import AQICard from "../components/aqi/AQICard";

import { useWeather } from "../hooks/useWeather";
import { useAQI } from "../hooks/useAQI";
import { getCurrentLocation } from "../utils/getCurrentLocation";

const Home = () => {
  const [city, setCity] = useState("");
  const [center, setCenter] = useState({ lat: 34, lon: 71.5 });
  const [markers, setMarkers] = useState([]);
  const [pickup, setPickup] = useState(null);
  const [drop, setDrop] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [rides, setRides] = useState([]);
  const [activeTab, setActiveTab] = useState("Cab Booking");

  const { weatherData, fetchWeather } = useWeather();
  const { aqi, getAQI } = useAQI();

  useEffect(() => {
    const saved = localStorage.getItem("rides");
    if (saved) setRides(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("rides", JSON.stringify(rides));
  }, [rides]);

  useEffect(() => {
    getCurrentLocation().then(({ lat, lon }) => {
      setCenter({ lat, lon });
      setMarkers([{ lat, lon, label: "Current Location" }]);
      getAQI(lat, lon);
    });
  }, []);

  const handleSearch = async () => {
    if (!city.trim()) return;
    const data = await fetchWeather(city);
    if (!data?.coord) return;

    setCenter(data.coord);
    setMarkers([{ ...data.coord, label: city }]);
    getAQI(data.coord.lat, data.coord.lon);
  };

  const handleBook = (ride) => {
    setRides([...rides, ride]);
    setPickup(null);
    setDrop(null);
    setRouteInfo(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar
        city={city}
        setCity={setCity}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSearch={handleSearch}
      />

      <div className="p-4">
        {activeTab === "Cab Booking" && (
          <>
            <MapView
              center={center}
              markers={markers}
              pickup={pickup}
              drop={drop}
              setPickup={setPickup}
              setDrop={setDrop}
              setRouteInfo={setRouteInfo}
            />

            <div className="mt-4 max-w-sm">
              <CabSelector
                pickup={pickup}
                drop={drop}
                routeInfo={routeInfo}
                onBook={handleBook}
              />
            </div>

            <div className="mt-6">
              <h2 className="font-bold">Ride History</h2>
              {rides.map((r) => (
                <div key={r.id} className="bg-white p-2 mt-2 rounded text-sm">
                  {r.cabType} — {r.distance} km — Rs {r.fare}
                </div>
              ))}
            </div>
          </>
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
