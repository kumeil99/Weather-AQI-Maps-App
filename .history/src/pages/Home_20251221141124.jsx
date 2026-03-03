import { useState, useEffect } from "react";
import MapView from "../components/maps/MapView";
import CabSelector from "../components/CabSelector";
import Navbar from "../components/Navbar";

const Home = () => {
  const [center] = useState({ lat: 34.0, lon: 71.5 });
  const [markers] = useState([]);
  const [pickup, setPickup] = useState(null);
  const [drop, setDrop] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("rides");
    if (saved) setRides(JSON.parse(saved));
  }, []);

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

        <div className="mt-6">
          <h2 className="font-bold">Ride History</h2>

          {rides.length === 0 && <p>No rides yet</p>}

          {rides.map((r) => (
            <div key={r.id} className="border p-2 my-1 bg-white rounded text-sm">
              <div>{r.cabType}</div>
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
