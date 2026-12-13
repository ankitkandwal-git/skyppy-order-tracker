import orderRepository from "../repositories/order.repository.js";
import riderRepository from "../repositories/rider.repository.js";
import SocketService from "./socket.service.js";
import logger from "../config/logger.js";

const updateRiderLocation = async (orderId, latitude, longitude) => {
  const order = await orderRepository.getOrderById(orderId);
  if (!order) {
    logger.warn({ orderId }, "Order not found for rider location update");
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

  logger.info({ orderId, latitude, longitude }, "Rider location updated");

  return location;
};

const getRiderLocation = async (orderId) => {
  const location = await riderRepository.getLocation(orderId);
  if (!location) {
    logger.warn({ orderId }, "Rider location not found");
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
