import { useState } from "react";

const Navbar = ({ city, setCity, activeTab, setActiveTab, onSearch }) => {
  return (
    <div className="bg-blue-600 text-white p-4 flex flex-col md:flex-row items-center justify-between gap-4">
      
      {/* City Search */}
      <div className="flex gap-2 w-full md:w-auto">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          className="p-2 rounded text-black flex-1"
        />
        <button
          onClick={onSearch}
          className="bg-green-500 hover:bg-green-600 px-4 rounded"
        >
          Search
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {["Weather", "AQI", "Cab Booking"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded ${
              activeTab === tab ? "bg-white text-blue-600 font-bold" : "bg-blue-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
