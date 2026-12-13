import orderRepository from "../repositories/order.repository.js";
import riderRepository from "../repositories/rider.repository.js";
import SocketService from "./socket.service.js";

const updateRiderLocation = async (orderId, latitude, longitude) => {
  const order = await orderRepository.getOrderById(orderId);
  if (!order) {
    const err = new Error("Order not found");
    err.statusCode = 404;
    throw err;
  }

  const location = await riderRepository.saveLocation(
    orderId,
    latitude,
    longitude
  );

  SocketService.emitLocationUpdated({
    orderId,
    latitude,
    longitude,
    updatedAt: location.updated_at,
  });

  return location;
};

const getRiderLocation = async (orderId) => {
  const location = await riderRepository.getLocation(orderId);
  if (!location) {
    const err = new Error("Location not found");
    err.statusCode = 404;
    throw err;
  }
  return location;
};

export default {
  updateRiderLocation,
  getRiderLocation,
};
