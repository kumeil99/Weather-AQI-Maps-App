import { useState, useMemo } from "react";

const CabSelector = ({ pickup, drop, routeInfo, onBook }) => {
  const [cabType, setCabType] = useState("Standard");

  if (!pickup || !drop || !routeInfo) {
    return (
      <div className="p-4 border rounded bg-white shadow">
        <p className="text-sm text-gray-500">
          Select pickup & drop to see ride details
        </p>
      </div>
    );
  }

  // ✅ SAFE fare calculation
  const fare = useMemo(() => {
    const baseFare = 200;
    const perKm = 35;
    let total = baseFare + routeInfo.distanceKm * perKm;

    if (cabType === "Shared") total *= 0.6;
    if (cabType === "Premium") total *= 1.4;

    return Math.round(total);
  }, [cabType, routeInfo.distanceKm]);

  const handleBook = () => {
    onBook({
      id: Date.now(),
      pickup,
      drop,
      cabType,
      distance: routeInfo.distanceKm,
      duration: routeInfo.durationMin,
      fare
    });
  };

  return (
    <div className="p-4 border rounded bg-white shadow space-y-2">
      <h2 className="font-bold">🚕 Select Cab</h2>

      <div className="text-sm">
        Distance: <b>{routeInfo.distanceKm} km</b><br />
        ETA: <b>{routeInfo.durationMin} min</b>
      </div>

      <select
        className="border p-2 rounded w-full"
        value={cabType}
        onChange={(e) => setCabType(e.target.value)}
      >
        <option value="Standard">Standard</option>
        <option value="Premium">Premium</option>
        <option value="Shared">Shared</option>
      </select>

      <div className="font-semibold">Fare: Rs {fare}</div>

      <button
        onClick={handleBook}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Book Ride
      </button>
    </div>
  );
};

export default CabSelector;
