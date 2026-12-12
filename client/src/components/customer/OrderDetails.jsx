const STATUS_LABELS = {
  PLACED: "Order Placed",
  ACCEPTED: "Accepted",
  PICKED_UP: "Picked Up",
  DELIVERED: "Delivered",
};

const OrderDetails = ({ order }) => {
  if (!order) return null;

  const status = order.status || "PLACED";
  const customerName = order.customer_name ?? order.customerName ?? "—";

  return (
    <section className="card order-details-card">
      <div className="order-details-header">
        <div>
          <span className="eyebrow">Order Tracking</span>
          <h2 className="order-details-id">Order #{order.id}</h2>
        </div>
        <span className={`status-badge status-badge--${status.toLowerCase()}`}>
          {STATUS_LABELS[status] || status}
        </span>
      </div>

      <div className="order-meta-grid">
        <div className="meta-item">
          <span className="meta-label">Customer Name</span>
          <span className="meta-value">{customerName}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Order ID</span>
          <span className="meta-value">#{order.id}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Current Status</span>
          <span className="meta-value">{STATUS_LABELS[status] || status}</span>
        </div>
      </div>
    </section>
  );
};

export default OrderDetails;
