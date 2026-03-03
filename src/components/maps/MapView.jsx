import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMapEvents
} from "react-leaflet";
import { useEffect, useRef, useState } from "react";

const ClickHandler = ({ pickup, drop, setPickup, setDrop }) => {
  useMapEvents({
    click(e) {
      if (!pickup) {
        setPickup({ lat: e.latlng.lat, lon: e.latlng.lng });
      } else if (!drop) {
        setDrop({ lat: e.latlng.lat, lon: e.latlng.lng });
      }
    }
  });
  return null;
};

const MapView = ({
  center,
  markers,
  pickup,
  drop,
  setPickup,
  setDrop,
  setRouteInfo
}) => {
  const mapRef = useRef(null);
  const [routeCoords, setRouteCoords] = useState([]);

  useEffect(() => {
    if (mapRef.current) {
      setTimeout(() => mapRef.current.invalidateSize(), 200);
    }
  }, []);

  useEffect(() => {
    if (!pickup || !drop) return;

    const fetchRoute = async () => {
      const url = `https://router.project-osrm.org/route/v1/driving/${pickup.lon},${pickup.lat};${drop.lon},${drop.lat}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();
      if (!data.routes?.length) return;

      const route = data.routes[0];
      setRouteCoords(route.geometry.coordinates.map(([lon, lat]) => [lat, lon]));

      setRouteInfo({
        distanceKm: (route.distance / 1000).toFixed(2),
        durationMin: Math.round(route.duration / 60)
      });
    };

    fetchRoute();
  }, [pickup, drop, setRouteInfo]);

  return (
    <div className="h-[70vh] w-full">
      <MapContainer
        center={[center.lat, center.lon]}
        zoom={6}
        className="h-full w-full"
        whenCreated={(map) => (mapRef.current = map)}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {markers.map((m, i) => (
          <Marker key={i} position={[m.lat, m.lon]}>
            <Popup>{m.label}</Popup>
          </Marker>
        ))}

        {pickup && (
          <Marker position={[pickup.lat, pickup.lon]}>
            <Popup>📍 Pickup</Popup>
          </Marker>
        )}

        {drop && (
          <Marker position={[drop.lat, drop.lon]}>
            <Popup>🏁 Drop</Popup>
          </Marker>
        )}

        {routeCoords.length > 0 && (
          <Polyline positions={routeCoords} />
        )}

        <ClickHandler
          pickup={pickup}
          drop={drop}
          setPickup={setPickup}
          setDrop={setDrop}
        />
      </MapContainer>
    </div>
  );
};

export default MapView;
