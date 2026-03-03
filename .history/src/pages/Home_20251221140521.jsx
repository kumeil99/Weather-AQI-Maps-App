import { useState, useEffect } from "react";
import MapView from "../components/maps/MapView";
import CabSelector from "../components/CabSelector";
import AirportSelector from "../components/AirportSelector";
import Navbar from "../components/Navbar";

const Home = () => {
  const [center, setCenter] = useState({ lat: 34.0, lon: 71.5 });
  const [markers, setMarkers] = useState([]);
  const [pickup, setPickup] = useState(null);
  const [drop, setDrop] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [rides, setRides] = useState([]);

  /* Load rides */
  useEffect(() => {
    const saved = localStorage.getItem("rides");
    if (saved) setRides(JSON.parse(saved));
  }, []);

  /* Save rides */
  useEffect(() => {
    localStorage.setItem("rides", JSON.stringify(rides));
  }, [rides]);

  const handleBook = (ride) => {
    setRides([...rides, ride]);
    alert("Ride booked!");
    setPickup(null);
    setDrop(null);
    setRouteInfo(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="relative p-4">
        {/* 🗺 MAP */}
        <MapView
          center={center}
          markers={markers}
          pickup={pickup}
          drop={drop}
          setPickup={setPickup}
          setRouteInfo={setRouteInfo}
        />

        {/* 🧭 FLOATING PANEL */}
        <div className="absolute top-4 right-4 z-[1000] w-80 space-y-3">
          <AirportSelector setPickup={setPickup} setDrop={setDrop} />

          <CabSelector
            pickup={pickup}
            drop={drop}
            routeInfo={routeInfo}
            onBook={handleBook}
          />
        </div>

        {/* 📜 RIDE HISTORY */}
        <div className="mt-6">
          <h2 className="font-bold mb-2">Rides</h2>

          {rides.length === 0 && <p>No rides booked yet.</p>}

          {rides.map((r) => (
            <div
              key={r.id}
              className="border p-2 my-1 rounded bg-gray-50 text-sm"
            >
              <div className="font-semibold">{r.cabType}</div>
              <div>
                From ({r.pickup.lat.toFixed(2)}, {r.pickup.lon.toFixed(2)}) →
                ({r.drop.lat.toFixed(2)}, {r.drop.lon.toFixed(2)})
              </div>
              <div>Distance: {r.distance} km</div>
              <div>Fare: Rs {r.fare}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
