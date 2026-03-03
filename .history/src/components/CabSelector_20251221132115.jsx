import { useState, useMemo } from "react";

const CabSelector = ({ pickup, drop, routeInfo, onBook }) => {
  const [cabType, setCabType] = useState("Standard");

  if (!pickup || !drop || !routeInfo)
    return <div className="p-4 border rounded bg-white shadow text-sm text-gray-500">
      Select pickup & drop to see ride details
    </div>;

  const fare = useMemo(() => {
    let baseFare = 200 + Number(routeInfo.distanceKm) * 35;
    if (cabType === "Shared") baseFare *= 0.6;
    if (cabType === "Premium") baseFare *= 1.4;
    return Math.round(baseFare);
  }, [routeInfo, cabType]);

  return (
    <div className="p-4 border rounded bg-white shadow space-y-2">
      <h2 className="font-bold">Select Cab</h2>
      <div className="text-sm">
        Distance: <b>{routeInfo.distanceKm} km</b><br/>
        ETA: <b>{routeInfo.durationMin} min</b>
      </div>
      <select className="border p-2 rounded w-full" value={cabType} onChange={e => setCabType(e.target.value)}>
        <option>Standard</option>
        <option>Premium</option>
        <option>Shared</option>
      </select>
      <div className="font-semibold">Fare: Rs {fare}</div>
      <button
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        onClick={() => onBook({ id: Date.now(), pickup, drop, cabType, distance: routeInfo.distanceKm, fare })}
      >
        Book Ride
      </button>
    </div>
  );
};

export default CabSelector;
