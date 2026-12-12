import { memo } from "react";
import { motion } from "framer-motion";
import { FiClock, FiCompass, FiMapPin } from "react-icons/fi";

const formatTime = (timestamp) => {
  if (!timestamp) return "Waiting for update...";
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

const formatCoord = (value) => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "—";
  }
  return Number(value).toFixed(6);
};

const SOCKET_BADGE = {
  connected: {
    label: "Connected",
    dot: "bg-emerald-500",
    classes:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  reconnecting: {
    label: "Reconnecting",
    dot: "bg-amber-500 animate-pulse",
    classes:
      "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/60 dark:text-amber-300",
  },
  disconnected: {
    label: "Disconnected",
    dot: "bg-rose-500",
    classes:
      "bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/60 dark:text-rose-300",
  },
};

const LiveStatus = memo(({ location, lastUpdated, socketStatus }) => {
  const badge = SOCKET_BADGE[socketStatus] || SOCKET_BADGE.disconnected;

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          Live Rider Telemetry
        </h3>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${badge.classes}`}
        >
          <span className={`h-2 w-2 rounded-full ${badge.dot}`} />
          {badge.label}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <FiMapPin className="h-3.5 w-3.5 text-blue-500" />
            <span>Latitude</span>
          </div>
          <p className="mt-1.5 font-mono text-base font-semibold text-slate-900 dark:text-slate-100">
            {formatCoord(location?.latitude)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <FiCompass className="h-3.5 w-3.5 text-indigo-500" />
            <span>Longitude</span>
          </div>
          <p className="mt-1.5 font-mono text-base font-semibold text-slate-900 dark:text-slate-100">
            {formatCoord(location?.longitude)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <FiClock className="h-3.5 w-3.5 text-emerald-500" />
            <span>Last Updated</span>
          </div>
          <p className="mt-1.5 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            {formatTime(lastUpdated)}
          </p>
        </div>
      </div>
    </motion.section>
  );
});

LiveStatus.displayName = "LiveStatus";

export default LiveStatus;
