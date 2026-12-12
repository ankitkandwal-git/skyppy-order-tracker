import { useState } from "react";

const NEXT_ACTION = {
  PLACED: { label: "Accept", nextStatus: "ACCEPTED", variant: "accept" },
  ACCEPTED: { label: "Pick Up", nextStatus: "PICKED_UP", variant: "pickup" },
  PICKED_UP: { label: "Deliver", nextStatus: "DELIVERED", variant: "deliver" },
};

const StatusController = ({ orderId, currentStatus, onStatusUpdate }) => {
  const [loading, setLoading] = useState(false);

  const action = NEXT_ACTION[currentStatus];

  if (!action) {
    return (
      <span className="status-completed-badge" aria-disabled="true">
        Completed
      </span>
    );
  }

  const handleClick = async () => {
    setLoading(true);
    try {
      await onStatusUpdate(orderId, action.nextStatus);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      className={`btn btn-status btn-status--${action.variant}`}
      onClick={handleClick}
      disabled={loading}
    >
      {loading ? "Updating..." : action.label}
    </button>
  );
};

export default StatusController;
