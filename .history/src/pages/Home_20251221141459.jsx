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

  /* Load saved rides */
  useEffect(() => {
    const saved = localStorage.getItem("rides");
    if (saved) setRides(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("rides", JSON.stringify(rides));
  }, [rides]);

  /* Current location */
  useEffect(() => {
    const loadLocation = async () => {
      try {
        const { lat, lon } = await getCurrentLocation();
        setCenter({ lat, lon });
        setMarkers([{ lat, lon, label: "Current Location" }]);
        getAQI(lat, lon);
      } catch {
        console.log("Location denied");
      }
    };
    loadLocation();
  }, []);

  /* City search */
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
    alert("Ride booked!");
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
            <div className="relative">
              <MapView
                center={center}
                markers={markers}
                pickup={pickup}
                drop={drop}
                setPickup={setPickup}
                setDrop={setDrop}
                setRouteInfo={setRouteInfo}
              />

              <div className="absolute top-4 right-4 z-[1000] w-80">
                <CabSelector
                  pickup={pickup}
                  drop={drop}
                  routeInfo={routeInfo}
                  onBook={handleBook}
                />
              </div>
            </div>

            {/* Ride History */}
            <div className="mt-6">
              <h2 className="font-bold mb-2">Ride History</h2>

              {rides.length === 0 && <p>No rides yet.</p>}

              {rides.map((r) => (
                <div
                  key={r.id}
                  className="border p-2 mb-2 rounded bg-white text-sm"
                >
                  <div className="font-semibold">{r.cabType}</div>
                  <div>
                    Distance: {r.distance} km | Fare: Rs {r.fare}
                  </div>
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
