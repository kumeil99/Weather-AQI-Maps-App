import { AIRPORTS } from "../data/airports";

const AirportSelector = ({ center, setPickup, setDrop }) => {
  const handleAirportSelect = (airport) => {
    setPickup(null); // user will choose
  setDrop({
    lat: airport.lat,
    lon: airport.lon
  });
};

    setTimeout(() => {
      setPickup(null);
      setDrop({ lat: airport.lat, lon: airport.lon });
    }, 0);
  };

  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-bold mb-2">✈️ Quick Airport Routes</h3>

      <div className="grid grid-cols-2 gap-2">
        {AIRPORTS.map((a) => (
          <button
            key={a.code}
            onClick={() => handleAirportSelect(a)}
            className="border border-blue-500 text-blue-600
                       hover:bg-blue-600 hover:text-white
                       px-3 py-2 rounded text-sm"
          >
            {a.code}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AirportSelector;
