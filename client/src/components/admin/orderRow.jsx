import { memo, useState } from "react";
import { motion } from "framer-motion";
import { FiNavigation } from "react-icons/fi";
import { Link } from "react-router-dom";
import StatusBadge from "../common/StatusBadge";
import StatusController from "./StatusController";
import { Spinner } from "../common/Loader";

const formatDate = (dateString) => {
  if (!dateString) return "—";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const OrderRow = memo(
  ({ order, onStatusUpdate, onStartSimulation, isSimulating }) => {
    const [simLoading, setSimLoading] = useState(false);
    const status = order.status || "PLACED";
    const customerName = order.customer_name ?? order.customerName ?? "—";
    const createdAt = order.created_at ?? order.createdAt;

    const handleSimulate = async () => {
      setSimLoading(true);
      try {
        await onStartSimulation(order.id);
      } finally {
        setSimLoading(false);
      }
    };

    return (
      <tr className="group border-b border-slate-100 transition-colors hover:bg-slate-50/90 dark:border-slate-800/80 dark:hover:bg-slate-900/60">
        <td className="whitespace-nowrap px-4 py-3.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
          <Link
            to={`/orders/${order.id}`}
            className="hover:text-blue-600 hover:underline dark:hover:text-blue-400"
          >
            #{order.id}
          </Link>
        </td>
        <td className="whitespace-nowrap px-4 py-3.5 text-sm font-medium text-slate-700 dark:text-slate-200">
          {customerName}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5">
          <StatusBadge status={status} />
        </td>
        <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-500 dark:text-slate-400">
          {formatDate(createdAt)}
        </td>
        <td className="whitespace-nowrap px-4 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <StatusController
              orderId={order.id}
              currentStatus={status}
              onStatusUpdate={onStatusUpdate}
            />
            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={handleSimulate}
              disabled={isSimulating || simLoading || status === "DELIVERED"}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              {simLoading ? (
                <Spinner size="sm" className="text-white" />
              ) : (
                <FiNavigation className="h-3.5 w-3.5" />
              )}
              {simLoading
                ? "Starting..."
                : isSimulating
                ? "Simulating"
                : "Start Simulation"}
            </motion.button>
          </div>
        </td>
      </tr>
    );
  }
);

OrderRow.displayName = "OrderRow";

export default OrderRow;
