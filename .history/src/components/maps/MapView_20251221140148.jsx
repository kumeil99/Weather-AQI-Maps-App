import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMapEvents
} from "react-leaflet";
import { useEffect, useRef, useState } from "react";
import { getAQIIcon } from "./aqiIcons";

/* ================================
   CLICK HANDLER (PICKUP ONLY)
================================ */
const ClickHandler = ({ pickup, setPickup }) => {
  useMapEvents({
    click(e) {
      if (!pickup) {
        setPickup({
          lat: e.latlng.lat,
          lon: e.latlng.lng
        });
      }
    }
  });
  return null;
};

/* ================================
   MAP VIEW
================================ */
const MapView = ({
  center,
  markers,
  pickup,
  drop,
  setPickup,
  setRouteInfo
}) => {
  const mapRef = useRef(null);
  const [routeCoords, setRouteCoords] = useState([]);

  /* ✅ FIX: invalidateSize ONLY ONCE */
  useEffect(() => {
    if (mapRef.current) {
      setTimeout(() => {
        mapRef.current.invalidateSize();
      }, 200);
    }
  }, []);

  /* 🛣️ ROUTING */
  useEffect(() => {
    if (!pickup || !drop) return;

    const fetchRoute = async () => {
      const url = `https://router.project-osrm.org/route/v1/driving/${pickup.lon},${pickup.lat};${drop.lon},${drop.lat}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();
      if (!data.routes?.length) return;

      const route = data.routes[0];

      setRouteCoords(
        route.geometry.coordinates.map(([lon, lat]) => [lat, lon])
      );

      setRouteInfo({
        distanceKm: (route.distance / 1000).toFixed(2),
        durationMin: Math.round(route.duration / 60)
      });
    };

    fetchRoute();
  }, [pickup, drop, setRouteInfo]);

  return (
    <div className="h-[80vh] w-full">
      <MapContainer
        center={[center.lat, center.lon]}
        zoom={6}
        className="h-full w-full"
        whenCreated={(map) => (mapRef.current = map)}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {markers.map((m, i) => (
          <Marker
            key={i}
            position={[m.lat, m.lon]}
            {...(m.aqi ? { icon: getAQIIcon(m.aqi) } : {})}
          >
            <Popup>{m.label}</Popup>
          </Marker>
        ))}

        {pickup && (
          <Marker position={[pickup.lat, pickup.lon]}>
            <Popup>Pickup</Popup>
          </Marker>
        )}

        {drop && (
          <Marker position={[drop.lat, drop.lon]}>
            <Popup>Airport</Popup>
          </Marker>
        )}

        {routeCoords.length > 0 && (
          <Polyline positions={routeCoords} />
        )}

        <ClickHandler pickup={pickup} setPickup={setPickup} />
      </MapContainer>
    </div>
  );
};

export default MapView;
