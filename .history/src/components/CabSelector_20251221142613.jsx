import { useState, useMemo } from "react";

const CabSelector = ({ pickup, drop, routeInfo, onBook }) => {
  const [cabType, setCabType] = useState("Standard");

  if (!pickup || !drop || !routeInfo) {
    return (
      <div className="p-4 bg-white border rounded shadow text-black">
        Select pickup & drop on map
      </div>
    );
  }

  const fare = useMemo(() => {
    const base = 200;
    const perKm = 35;
    let price = base + routeInfo.distanceKm * perKm;

    if (cabType === "Shared") price *= 0.6;
    if (cabType === "Premium") price *= 1.4;

    return Math.round(price);
  }, [routeInfo, cabType]);

  return (
    <div className="p-4 bg-white border rounded shadow text-black space-y-2">
      <div>
        Distance: <b>{routeInfo.distanceKm} km</b><br />
        ETA: <b>{routeInfo.durationMin} min</b>
      </div>

      <select
        className="border p-2 w-full"
        value={cabType}
        onChange={(e) => setCabType(e.target.value)}
      >
        <option>Standard</option>
        <option>Premium</option>
        <option>Shared</option>
      </select>

      <div className="font-bold">Fare: Rs {fare}</div>

      <button
        className="w-full bg-blue-600 text-white py-2 rounded"
        onClick={() =>
          onBook({
            id: Date.now(),
            pickup,
            drop,
            cabType,
            distance: routeInfo.distanceKm,
            fare
          })
        }
      >
        Book Ride
      </button>
    </div>
  );
};

export default CabSelector;
