import { useState } from "react";

const CabSelector = ({ pickup, drop, onBook }) => {
  const [cabType, setCabType] = useState("Standard");

  const handleBook = () => {
  if (!pickup || !drop || !selectedCab) {
    alert("Please select pickup, drop, and cab type!");
    return;
  }

  const newRide = {
    id: Date.now(), // unique ID
    pickup,
    drop,
    cabType: selectedCab,
    time: new Date().toLocaleString(),
  };

  setRides([...rides, newRide]);
  setPickup(null);
  setDrop(null);
  setSelectedCab(null); // reset cab selector
};

  return (
    <div className="p-4 border rounded-md mt-4 bg-gray-50">
      <h2 className="font-bold mb-2">Select Cab</h2>
      <select
        className="border p-2 rounded w-full mb-2"
        value={cabType}
        onChange={(e) => setCabType(e.target.value)}
      >
        <option value="Standard">Standard</option>
        <option value="Premium">Premium</option>
        <option value="Shared">Shared</option>
      </select>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={handleBook}
      >
        Book Ride
      </button>
    </div>
  );
};

export default CabSelector;
