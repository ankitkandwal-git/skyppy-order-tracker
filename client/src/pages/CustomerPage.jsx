import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiAlertCircle } from "react-icons/fi";
import api from "../services/api";
import { useSocket } from "../hooks/useSocket";
import OrderDetails from "../components/customer/OrderDetails";
import LiveStatus from "../components/customer/LiveStatus";
import RideMap from "../components/customer/RideMap";
import Loader from "../components/common/Loader";

const CustomerPage = () => {
  const { id } = useParams();
  const { socket, status: socketStatus } = useSocket();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState(id ? "" : "No order ID provided.");
  const [location, setLocation] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    if (!id) return;
    let active = true;

    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        if (!active) return;
        const fetchedOrder = data?.order ?? data;
        setOrder(fetchedOrder);

        if (
          fetchedOrder?.latitude != null &&
          fetchedOrder?.longitude != null
        ) {
          setLocation({
            latitude: Number(fetchedOrder.latitude),
            longitude: Number(fetchedOrder.longitude),
          });
          setLastUpdated(
            fetchedOrder.updated_at || fetchedOrder.updatedAt || Date.now()
          );
        }
      } catch (err) {
        if (!active) return;
        const msg =
          err.response?.data?.message ||
          "Unable to load order details. Please check the order ID.";
        setError(msg);
        toast.error(msg);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchOrder();

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    const handleLocationUpdated = (payload) => {
      if (!payload) return;
      if (
        payload.orderId !== undefined &&
        String(payload.orderId) !== String(id)
      ) {
        return;
      }

      const lat = Number(payload.latitude);
      const lng = Number(payload.longitude);
      if (Number.isNaN(lat) || Number.isNaN(lng)) return;

      setLocation({ latitude: lat, longitude: lng });
      setLastUpdated(payload.updatedAt || Date.now());
    };

    socket.on("locationUpdated", handleLocationUpdated);
    return () => {
      socket.off("locationUpdated", handleLocationUpdated);
    };
  }, [id, socket]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-5xl space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Track Your Order
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Real-time delivery updates powered by Socket.IO
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
        >
          <FiAlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900/70">
          <Loader label="Loading order tracking..." />
        </div>
      ) : (
        order && (
          <div className="space-y-6">
            <OrderDetails order={order} />
            <LiveStatus
              location={location}
              lastUpdated={lastUpdated}
              socketStatus={socketStatus}
            />
            <RideMap location={location} />
          </div>
        )
      )}
    </motion.div>
  );
};

export default CustomerPage;
