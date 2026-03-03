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

const ClickHandler = ({ setPickup, setDrop, pickup, drop }) => {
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
  setRouteInfo // ✅ NEW
}) => {
  const mapRef = useRef(null);
  const [routeCoords, setRouteCoords] = useState([]);

  // 🔁 Recenter map
  useEffect(() => {
    if (mapRef.current && center?.lat && center?.lon) {
      mapRef.current.setView([center.lat, center.lon], 6);
    }
  }, [center]);

  // 🔁 Recalculate route when pickup OR drop changes
useEffect(() => {
  if (pickup && drop) {
    fetchRoute(pickup, drop);
  }
}, [pickup, drop]);


  // 🛣️ OSRM ROUTING (NEW)
  useEffect(() => {
    if (!pickup || !drop) return;

    const fetchRoute = async () => {
      const url = `https://router.project-osrm.org/route/v1/driving/${pickup.lon},${pickup.lat};${drop.lon},${drop.lat}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();

      const route = data.routes[0];
      const coords = route.geometry.coordinates.map(
        ([lon, lat]) => [lat, lon]
      );

      setRouteCoords(coords);

      // ✅ Send real distance & duration to parent
      setRouteInfo({
        distanceKm: (route.distance / 1000).toFixed(2),
        durationMin: Math.round(route.duration / 60),
      });
    };

    fetchRoute();
  }, [pickup, drop]);

  if (!center) return null;

  return (
    <MapContainer
      center={[center.lat, center.lon]}
      zoom={6}
      className="h-[400px] w-full"
      whenCreated={(map) => (mapRef.current = map)}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {markers.map((m, i) => {
        const icon = m.aqi ? getAQIIcon(m.aqi) : null;
        return (
          <Marker key={i} position={[m.lat, m.lon]} {...(icon ? { icon } : {})}>
            <Popup>{m.label}</Popup>
          </Marker>
        );
      })}

      {pickup && <Marker position={[pickup.lat, pickup.lon]}><Popup>Pickup</Popup></Marker>}
      {drop && <Marker position={[drop.lat, drop.lon]}><Popup>Drop</Popup></Marker>}

      {/* 🛣️ ROAD POLYLINE */}
      {routeCoords.length > 0 && (
        <Polyline positions={routeCoords} />
      )}

      <ClickHandler
        setPickup={setPickup}
        setDrop={setDrop}
        pickup={pickup}
        drop={drop}
      />
    </MapContainer>
  );
};

export default MapView;
