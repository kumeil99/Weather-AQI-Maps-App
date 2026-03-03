import { PICKUP_STATIONS } from "../data/pickupStations";

const PickupSelector = ({ setPickup }) => {
  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-bold mb-2">📍 Select Pickup Station</h3>

      <div className="space-y-2">
        {PICKUP_STATIONS.map((p) => (
          <button
            key={p.id}
            onClick={() =>
              setPickup({ lat: p.lat, lon: p.lon, label: p.name })
            }
            className="w-full border px-3 py-2 rounded
                       hover:bg-blue-600 hover:text-white transition text-sm"
          >
            {p.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PickupSelector;
