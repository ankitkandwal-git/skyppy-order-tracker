import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import socket from "../services/socket";
import OrderDetails from "../components/customer/OrderDetails";
import LiveStatus from "../components/customer/LiveStatus";
import RideMap from "../components/customer/RideMap";
import "./CustomerDashboard.css";

const CustomerPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState(id ? "" : "No order ID provided.");
  const [location, setLocation] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [connected, setConnected] = useState(socket.connected);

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
        setError(
          err.response?.data?.message ||
            "Unable to load order details. Please check the order ID."
        );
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
    const handleConnect = () => setConnected(true);
    const handleDisconnect = () => setConnected(false);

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

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("locationUpdated", handleLocationUpdated);

    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("locationUpdated", handleLocationUpdated);
    };
  }, [id]);

  return (
    <div className="customer-page">
      <header className="customer-header">
        <h1 className="customer-title">Track Your Order</h1>
        <p className="customer-subtitle">
          Real-time delivery updates powered by Skyppy
        </p>
      </header>

      {error && (
        <div className="alert-error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card customer-state">
          <div className="spinner" aria-hidden="true" />
          <p>Loading order details...</p>
        </div>
      ) : (
        order && (
          <>
            <OrderDetails order={order} />
            <LiveStatus
              location={location}
              lastUpdated={lastUpdated}
              connected={connected}
            />
            <RideMap location={location} />
          </>
        )
      )}
    </div>
  );
};

export default CustomerPage;
