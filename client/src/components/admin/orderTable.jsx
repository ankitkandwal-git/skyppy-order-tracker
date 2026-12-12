import OrderRow from "./OrderRow";

const OrderTable = ({
  orders,
  loading,
  onStatusUpdate,
  onStartSimulation,
  simulatingIds,
}) => {
  if (loading) {
    return (
      <div className="table-state">
        <div className="spinner" aria-hidden="true" />
        <p>Loading orders...</p>
      </div>
    );
  }

  if (!orders.length) {
    return (
      <div className="table-state">
        <p className="empty-title">No orders yet</p>
        <p className="empty-subtitle">
          Create a new order above to start tracking deliveries.
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="order-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer Name</th>
            <th>Current Status</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <OrderRow
              key={order.id}
              order={order}
              onStatusUpdate={onStatusUpdate}
              onStartSimulation={onStartSimulation}
              isSimulating={simulatingIds.includes(order.id)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTable;
