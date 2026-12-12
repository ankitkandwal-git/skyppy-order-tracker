import { memo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { FiNavigation } from "react-icons/fi";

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

const MapController = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.panTo(position, { animate: true, duration: 0.8 });
    }
  }, [map, position]);

  return null;
};

const RideMap = memo(({ location }) => {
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
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FiNavigation className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Live Rider Map
          </h3>
        </div>
        {!hasLocation && (
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Waiting for rider GPS signal...
          </span>
        )}
      </div>

      <div className="h-[320px] w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 sm:h-[420px]">
        <MapContainer
          center={position || DEFAULT_CENTER}
          zoom={14}
          scrollWheelZoom
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {position && (
            <>
              <MapController position={position} />
              <Marker ref={markerRef} position={position}>
                <Popup>
                  <div className="text-xs font-medium">
                    <p className="font-bold">Rider Location</p>
                    <p>
                      {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
                    </p>
                  </div>
                </Popup>
              </Marker>
            </>
          )}
        </MapContainer>
      </div>
    </motion.section>
  );
});

RideMap.displayName = "RideMap";

export default RideMap;
