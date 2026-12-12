import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  FiCheckCircle,
  FiClock,
  FiNavigation,
  FiPackage,
  FiPlus,
  FiRefreshCw,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";
import api from "../services/api";
import OrderTable from "../components/admin/OrderTable";
import { Spinner } from "../components/common/Loader";

const STAT_CARDS = [
  {
    key: "total",
    label: "Total Orders",
    icon: FiShoppingBag,
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    key: "PLACED",
    label: "Placed",
    icon: FiClock,
    gradient: "from-sky-500 to-blue-600",
  },
  {
    key: "ACCEPTED",
    label: "Accepted",
    icon: FiCheckCircle,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    key: "PICKED_UP",
    label: "Picked Up",
    icon: FiPackage,
    gradient: "from-orange-500 to-rose-500",
  },
  {
    key: "DELIVERED",
    label: "Delivered",
    icon: FiTruck,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    key: "simulating",
    label: "Live Riders",
    icon: FiNavigation,
    gradient: "from-violet-600 to-purple-600",
  },
];

const AdminPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [customerName, setCustomerName] = useState("");
  const [creating, setCreating] = useState(false);
  const [simulatingIds, setSimulatingIds] = useState([]);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/orders");
      setOrders(Array.isArray(data?.orders) ? data.orders : []);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to load orders. Check server connection."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    api
      .get("/orders")
      .then(({ data }) => {
        if (active) setOrders(Array.isArray(data?.orders) ? data.orders : []);
      })
      .catch((err) => {
        if (active) {
          toast.error(
            err.response?.data?.message ||
              "Failed to load orders. Check server connection."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    const trimmed = customerName.trim();
    if (!trimmed) {
      toast.error("Please enter a customer name.");
      return;
    }

    setCreating(true);
    try {
      const { data } = await api.post("/orders", { customerName: trimmed });
      const newOrder = data?.order ?? data;
      if (newOrder) {
        setOrders((prev) => [newOrder, ...prev]);
      }
      setCustomerName("");
      toast.success(`Order created for ${trimmed}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create order.");
    } finally {
      setCreating(false);
    }
  };

  const handleStatusUpdate = useCallback(async (orderId, nextStatus) => {
    try {
      const { data } = await api.patch(`/orders/${orderId}/status`, {
        status: nextStatus,
      });
      const updatedOrder = data?.order ?? data;
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? {
                ...order,
                ...updatedOrder,
                status: updatedOrder?.status || nextStatus,
              }
            : order
        )
      );
      toast.success(`Order #${orderId} updated to ${nextStatus.replace("_", " ")}`);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          `Failed to update order #${orderId} status.`
      );
      throw err;
    }
  }, []);

  const handleStartSimulation = useCallback(async (orderId) => {
    try {
      await api.post(`/simulate/${orderId}`);
      setSimulatingIds((prev) =>
        prev.includes(orderId) ? prev : [...prev, orderId]
      );
      toast.success(`Rider simulation started for Order #${orderId}`);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          `Failed to start simulation for Order #${orderId}.`
      );
    }
  }, []);

  const stats = useMemo(() => {
    const counts = {
      total: orders.length,
      PLACED: 0,
      ACCEPTED: 0,
      PICKED_UP: 0,
      DELIVERED: 0,
      simulating: simulatingIds.length,
    };
    for (const o of orders) {
      if (counts[o.status] !== undefined) counts[o.status] += 1;
    }
    return counts;
  }, [orders, simulatingIds.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-7xl space-y-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Monitor incoming orders, dispatch riders, and control delivery states.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchOrders}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <FiRefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.key}
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {card.label}
                </span>
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${card.gradient} text-white shadow-xs`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <motion.p
                key={stats[card.key]}
                initial={{ scale: 0.9, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                {stats[card.key]}
              </motion.p>
            </motion.div>
          );
        })}
      </div>

      {/* Create Order Card */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
          Create New Order
        </h2>
        <form
          onSubmit={handleCreateOrder}
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter customer name (e.g. Ankit)"
            disabled={creating}
            aria-label="Customer Name"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={creating}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {creating ? (
              <Spinner size="sm" className="text-white" />
            ) : (
              <FiPlus className="h-4 w-4" />
            )}
            {creating ? "Creating..." : "Create Order"}
          </motion.button>
        </form>
      </section>

      {/* Orders Table Card */}
      <section
        id="orders"
        className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
      >
        <OrderTable
          orders={orders}
          loading={loading}
          onStatusUpdate={handleStatusUpdate}
          onStartSimulation={handleStartSimulation}
          simulatingIds={simulatingIds}
        />
      </section>
    </motion.div>
  );
};

export default AdminPage;
