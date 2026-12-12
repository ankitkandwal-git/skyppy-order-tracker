import { memo, useState } from "react";
import { motion } from "framer-motion";
import { FiCheck, FiCheckCircle, FiPackage, FiTruck } from "react-icons/fi";
import { Spinner } from "../common/Loader";

const NEXT_ACTION = {
  PLACED: {
    label: "Accept",
    nextStatus: "ACCEPTED",
    icon: FiCheck,
    classes:
      "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm shadow-blue-600/20",
  },
  ACCEPTED: {
    label: "Pick Up",
    nextStatus: "PICKED_UP",
    icon: FiPackage,
    classes:
      "bg-amber-500 text-white hover:bg-amber-600 focus:ring-amber-500 shadow-sm shadow-amber-500/20",
  },
  PICKED_UP: {
    label: "Deliver",
    nextStatus: "DELIVERED",
    icon: FiTruck,
    classes:
      "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500 shadow-sm shadow-emerald-600/20",
  },
};

const StatusController = memo(({ orderId, currentStatus, onStatusUpdate }) => {
  const [loading, setLoading] = useState(false);
  const action = NEXT_ACTION[currentStatus];

  if (!action) {
    return (
      <span
        aria-disabled="true"
        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
      >
        <FiCheckCircle className="h-3.5 w-3.5 text-emerald-500" />
        Completed
      </span>
    );
  }

  const Icon = action.icon;

  const handleClick = async () => {
    setLoading(true);
    try {
      await onStatusUpdate(orderId, action.nextStatus);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-slate-900 ${action.classes}`}
    >
      {loading ? <Spinner size="sm" className="text-white" /> : <Icon className="h-3.5 w-3.5" />}
      {loading ? "Updating..." : action.label}
    </motion.button>
  );
});

StatusController.displayName = "StatusController";

export default StatusController;
