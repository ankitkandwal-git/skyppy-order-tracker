import { memo } from "react";
import { motion } from "framer-motion";
import { FiCheck, FiClock, FiPackage, FiShoppingBag, FiTruck } from "react-icons/fi";
import StatusBadge from "../common/StatusBadge";

const TIMELINE_STEPS = [
  { key: "PLACED", label: "Placed", icon: FiShoppingBag },
  { key: "ACCEPTED", label: "Accepted", icon: FiCheck },
  { key: "PICKED_UP", label: "Picked Up", icon: FiPackage },
  { key: "DELIVERED", label: "Delivered", icon: FiTruck },
];

const OrderDetails = memo(({ order }) => {
  if (!order) return null;

  const status = order.status || "PLACED";
  const customerName = order.customer_name ?? order.customerName ?? "—";
  const currentIdx = Math.max(
    0,
    TIMELINE_STEPS.findIndex((s) => s.key === status)
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Order Summary
          </span>
          <h2 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Order #{order.id}
          </h2>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Customer Name
          </span>
          <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
            {customerName}
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Order ID
          </span>
          <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
            #{order.id}
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Current Status
          </span>
          <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
            {TIMELINE_STEPS[currentIdx]?.label || status}
          </p>
        </div>
      </div>

      {/* Animated Status Timeline */}
      <div className="mt-7">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <FiClock className="h-3.5 w-3.5" />
          <span>Delivery Progress</span>
        </div>

        <div className="relative grid grid-cols-4 gap-2">
          {TIMELINE_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const completed = idx <= currentIdx;
            const active = idx === currentIdx;

            return (
              <div key={step.key} className="relative flex flex-col items-center text-center">
                {idx > 0 && (
                  <div
                    className={`absolute right-1/2 top-4 -z-0 h-0.5 w-full -translate-y-1/2 transition-colors duration-300 ${
                      idx <= currentIdx
                        ? "bg-blue-600 dark:bg-blue-500"
                        : "bg-slate-200 dark:bg-slate-800"
                    }`}
                  />
                )}
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: active ? 1.08 : 1 }}
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors ${
                    completed
                      ? "border-blue-600 bg-blue-600 text-white shadow-sm shadow-blue-600/30 dark:border-blue-500 dark:bg-blue-500"
                      : "border-slate-200 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-900"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </motion.div>
                <span
                  className={`mt-2 text-xs font-semibold ${
                    completed
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
});

OrderDetails.displayName = "OrderDetails";

export default OrderDetails;
