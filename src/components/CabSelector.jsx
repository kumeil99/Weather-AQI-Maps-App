import { useState, useMemo } from "react";

const CabSelector = ({ pickup, drop, routeInfo, onBook }) => {
  const [cabType, setCabType] = useState("Standard");

  // ✅ ALWAYS run hooks
  const fare = useMemo(() => {
    if (!routeInfo) return 0;

    const baseFare = 200;
    const perKm = 35;

    let price = baseFare + Number(routeInfo.distanceKm) * perKm;
    if (cabType === "Shared") price *= 0.6;
    if (cabType === "Premium") price *= 1.4;

    return Math.round(price);
  }, [routeInfo, cabType]);

  // ✅ CONDITIONAL UI AFTER hooks
  if (!pickup || !drop || !routeInfo) {
    return (
      <div className="p-4 border rounded bg-white shadow">
        <p className="text-sm text-gray-600">
          Select pickup & destination to see ride details
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 border rounded bg-white shadow space-y-2">
      <h2 className="font-bold">Ride Details</h2>

      <div className="text-sm text-black">
        Distance: <b>{routeInfo.distanceKm} km</b><br />
        ETA: <b>{routeInfo.durationMin} min</b>
      </div>

      <select
        className="border p-2 rounded w-full"
        value={cabType}
        onChange={(e) => setCabType(e.target.value)}
      >
        <option>Standard</option>
        <option>Premium</option>
        <option>Shared</option>
      </select>

      <div className="font-semibold text-black">Fare: Rs {fare}</div>

      <button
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
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Book Ride
      </button>
    </div>
  );
};

export default CabSelector;
