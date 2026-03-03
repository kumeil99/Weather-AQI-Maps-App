<div className="relative">
  <MapView
    center={center}
    markers={markers}
    pickup={pickup}
    drop={drop}
    setPickup={setPickup}
    setDrop={setDrop}
    setRouteInfo={setRouteInfo}
  />

  <div className="absolute top-4 right-4 z-[1000] w-80 space-y-3">
    <AirportSelector setPickup={setPickup} setDrop={setDrop} />
    <CabSelector pickup={pickup} drop={drop} routeInfo={routeInfo} onBook={handleBook} />
  </div>

  {/* Ride History */}
  <div className="mt-4">
    <h2 className="font-bold">Rides:</h2>
    {rides.length === 0 ? <p>No rides booked yet.</p> :
      rides.map(r => (
        <div key={r.id} className="border p-2 my-1 rounded bg-gray-50 text-sm">
          <div className="font-semibold">{r.cabType}</div>
          <div>From ({r.pickup.lat.toFixed(2)}, {r.pickup.lon.toFixed(2)}) → ({r.drop.lat.toFixed(2)}, {r.drop.lon.toFixed(2)})</div>
          <div>Distance: {r.distance} km</div>
          <div>Fare: Rs {r.fare}</div>
        </div>
      ))
    }
  </div>
</div>
