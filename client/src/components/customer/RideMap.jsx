import { useEffect, useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const DEFAULT_CENTER = [28.6139, 77.209];

const MapRecenter = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.panTo(position, { animate: true, duration: 0.8 });
    }
  }, [map, position]);

  return null;
};

const RideMap = ({ location }) => {
  const markerRef = useRef(null);

  const hasLocation =
    location &&
    typeof location.latitude === "number" &&
    typeof location.longitude === "number";

  const position = hasLocation
    ? [location.latitude, location.longitude]
    : null;

  useEffect(() => {
    if (markerRef.current && position) {
      markerRef.current.setLatLng(position);
    }
  }, [position]);

  return (
    <section className="card map-card">
      <div className="map-header">
        <h3 className="card-title" style={{ margin: 0 }}>
          Rider Location Map
        </h3>
        {!hasLocation && (
          <span className="map-waiting">Waiting for rider GPS signal...</span>
        )}
      </div>

      <div className="map-container">
        <MapContainer
          center={position || DEFAULT_CENTER}
          zoom={14}
          scrollWheelZoom
          className="leaflet-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {position && (
            <>
              <MapRecenter position={position} />
              <Marker ref={markerRef} position={position}>
                <Popup>
                  Rider Location
                  <br />
                  {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
                </Popup>
              </Marker>
            </>
          )}
        </MapContainer>
      </div>
    </section>
  );
};

export default RideMap;
