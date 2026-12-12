import { useState } from "react";
import StatusController from "./StatusController";

const STATUS_LABELS = {
  PLACED: "Placed",
  ACCEPTED: "Accepted",
  PICKED_UP: "Picked Up",
  DELIVERED: "Delivered",
};

const formatDate = (dateString) => {
  if (!dateString) return "—";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const OrderRow = ({
  order,
  onStatusUpdate,
  onStartSimulation,
  isSimulating,
}) => {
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
    <tr className="order-row">
      <td className="order-id" data-label="Order ID">
        #{order.id}
      </td>
      <td className="customer-name" data-label="Customer Name">
        {customerName}
      </td>
      <td data-label="Current Status">
        <span className={`status-badge status-badge--${status.toLowerCase()}`}>
          {STATUS_LABELS[status] || status}
        </span>
      </td>
      <td className="created-at" data-label="Created At">
        {formatDate(createdAt)}
      </td>
      <td className="actions-cell" data-label="Actions">
        <div className="actions-group">
          <StatusController
            orderId={order.id}
            currentStatus={status}
            onStatusUpdate={onStatusUpdate}
          />
          <button
            type="button"
            className="btn btn-simulate"
            onClick={handleSimulate}
            disabled={isSimulating || simLoading || status === "DELIVERED"}
          >
            {simLoading
              ? "Starting..."
              : isSimulating
              ? "Simulating"
              : "Start Simulation"}
          </button>
        </div>
      </td>
    </tr>
  );
};

export default OrderRow;
