import { AIRPORTS } from "../data/airports";

const AirportSelector = ({ center, setPickup, setDrop }) => {

  const handleAirportSelect = (airport) => {
  setPickup(null);
  setDrop(null);

  setTimeout(() => {
    setPickup({ lat: center.lat, lon: center.lon });
    setDrop({ lat: airport.lat, lon: airport.lon });
  }, 0);
};


  return (
    <div className="bg-white shadow rounded p-4 mt-4">
      <h3 className="font-bold mb-2">✈️ Quick Airport Routes</h3>

      <div className="grid grid-cols-2 gap-2">
        {AIRPORTS.map((a) => (
          <button
            key={a.code}
            onClick={() => handleAirportSelect(a)}
            className="border p-2 rounded hover:bg-blue-100 text-sm"
          >
            {a.code} – {a.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AirportSelector;
