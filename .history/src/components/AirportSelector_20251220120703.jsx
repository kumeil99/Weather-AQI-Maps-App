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
            className="border border-blue-500 text-blue-600 bg-white
           hover:bg-blue-600 hover:text-white
           transition px-3 py-2 rounded text-sm font-medium">

            {a.code} – {a.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AirportSelector;
