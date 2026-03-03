import { useState, useMemo } from "react";

const CabSelector = ({ pickup, drop, routeInfo, onBook }) => {
  const [cabType, setCabType] = useState("Standard");

  const fare = useMemo(() => {
    if (!routeInfo) return 0;

    let base = 200;
    let perKm = 35;
    let price = base + Number(routeInfo.distanceKm) * perKm;

    if (cabType === "Shared") price *= 0.6;
    if (cabType === "Premium") price *= 1.4;

    return Math.round(price);
  }, [routeInfo, cabType]);

  if (!pickup || !drop || !routeInfo) {
    return (
      <div className="bg-white p-4 rounded shadow">
        <p className="text-sm text-gray-500">
          Click map to set pickup & drop
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded shadow space-y-2">
      <div className="text-sm">
        Distance: <b>{routeInfo.distanceKm} km</b><br />
        ETA: <b>{routeInfo.durationMin} min</b>
      </div>

      <select
        value={cabType}
        onChange={(e) => setCabType(e.target.value)}
        className="border p-2 w-full rounded"
      >
        <option>Standard</option>
        <option>Premium</option>
        <option>Shared</option>
      </select>

      <div className="font-semibold">Fare: Rs {fare}</div>

      <button
        className="bg-blue-600 text-white w-full py-2 rounded"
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
