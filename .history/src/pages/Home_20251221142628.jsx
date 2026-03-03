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
    getCurrentLocation().then(({ lat, lon }) => {
      setCenter({ lat, lon });
      setMarkers([{ lat, lon, label: "You" }]);
      getAQI(lat, lon);
    });
  }, []);

  const handleSearch = async () => {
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
    alert("Ride booked");
  };

  return (
    <div className="min-h-screen bg-gray-100 text-black">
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

            <div className="mt-4">
              <h2 className="font-bold">Ride History</h2>
              {rides.map((r) => (
                <div key={r.id} className="border p-2 bg-white mt-2">
                  {r.cabType} – Rs {r.fare}
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "Weather" && (
          <div className="text-black">
            {weatherData && <WeatherCard weather={weatherData} />}
          </div>
        )}

        {activeTab === "AQI" && (
          <div className="text-black">
            {aqi && <AQICard aqi={aqi} />}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
