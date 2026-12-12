import { useCallback, useEffect, useState } from "react";
import api from "../services/api";
import OrderTable from "../components/admin/OrderTable";
import "./AdminDashboard.css";

const AdminPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [creating, setCreating] = useState(false);
  const [simulatingIds, setSimulatingIds] = useState([]);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/orders");
      setOrders(Array.isArray(data?.orders) ? data.orders : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load orders. Please check your server connection."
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
          setError(
            err.response?.data?.message ||
              "Failed to load orders. Please check your server connection."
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
      setError("Please enter a customer name.");
      return;
    }

    setCreating(true);
    setError("");
    try {
      const { data } = await api.post("/orders", { customerName: trimmed });
      const newOrder = data?.order ?? data;
      if (newOrder) {
        setOrders((prev) => [newOrder, ...prev]);
      }
      setCustomerName("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create order.");
    } finally {
      setCreating(false);
    }
  };

  const handleStatusUpdate = async (orderId, nextStatus) => {
    setError("");
    try {
      const { data } = await api.patch(`/orders/${orderId}/status`, {
        status: nextStatus,
      });
      const updatedOrder = data?.order ?? data;
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? { ...order, ...updatedOrder, status: updatedOrder?.status || nextStatus }
            : order
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Failed to update order #${orderId} status.`
      );
      throw err;
    }
  };

  const handleStartSimulation = async (orderId) => {
    setError("");
    try {
      await api.post(`/simulate/${orderId}`);
      setSimulatingIds((prev) =>
        prev.includes(orderId) ? prev : [...prev, orderId]
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Failed to start simulation for order #${orderId}.`
      );
    }
  };

  const activeCount = orders.filter((o) => o.status !== "DELIVERED").length;

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h1 className="admin-title">Skyppy Admin Dashboard</h1>
          <p className="admin-subtitle">
            Manage incoming orders, status transitions, and rider simulations
          </p>
        </div>
        <div className="admin-stats">
          <span className="stat-pill">Total: {orders.length}</span>
          <span className="stat-pill">Active: {activeCount}</span>
        </div>
      </header>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="alert-close"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            &times;
          </button>
        </div>
      )}

      <section className="card">
        <h2 className="card-title">Create New Order</h2>
        <form className="create-order-form" onSubmit={handleCreateOrder}>
          <input
            type="text"
            className="input-field"
            placeholder="Customer Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            disabled={creating}
          />
          <button type="submit" className="btn btn-primary" disabled={creating}>
            {creating ? "Creating..." : "Create Order"}
          </button>
        </form>
      </section>

      <section className="card">
        <div className="table-header">
          <h2 className="card-title" style={{ marginBottom: 0 }}>
            Orders
          </h2>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchOrders}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>
        <OrderTable
          orders={orders}
          loading={loading}
          onStatusUpdate={handleStatusUpdate}
          onStartSimulation={handleStartSimulation}
          simulatingIds={simulatingIds}
        />
      </section>
    </div>
  );
};

export default AdminPage;