import orderRepository from "../repositories/order.repository.js";
import { isValidateTransition } from "./stateMachine.js";
import SocketService from "./socket.service.js";
import logger from '../config/logger.js'
import redisClient from "../config/redis.js";
const createOrder = async (customerName) => {
  const order = await orderRepository.createOrder(customerName);
  logger.info(
    { orderId: order.id, customerName: order.customer_name },
    "Order created successfully"
  );
  return order;
};

const getAllOrders = async () => {
  const cachedOrders = await redisClient.get("orders");
  if (cachedOrders) {
    logger.info("Cache hit for orders");
    return JSON.parse(cachedOrders);
  }

  // Fetching from PostgreSQL on cache miss
  const orders = await orderRepository.getAllOrders();

  // Storing in Redis for 60 seconds
  await redisClient.setEx("orders", 60, JSON.stringify(orders));
  return orders;
};

const getOrderById = async (id) => {
  const order = await orderRepository.getOrderById(id);
  if (!order) {
    logger.warn({ orderId: id }, "Order not found");
    const err = new Error("Order not found");
    err.statusCode = 404;
    throw err;
  }
  return order;
};

const updateOrderStatus = async (id, status) => {
  const order = await orderRepository.getOrderById(id);
  if (!order) {
    logger.warn({ orderId: id }, "Order not found");
    const err = new Error("Order not found");
    err.statusCode = 404;
    throw err;
  }

  if (!isValidateTransition(order.status, status)) {
    logger.warn(
      { orderId: id, currentStatus: order.status, requestedStatus: status },
      "Invalid status transition"
    );
    const err = new Error(`Invalid status ${order.status} to ${status};`);
    err.statusCode = 400;
    throw err;
  }

  const updatedOrder = await orderRepository.updateOrderStatus(id, status);
  SocketService.emitOrderStatusUpdated(updatedOrder);
  logger.info(
    { orderId: id, previousStatus: order.status, newStatus: status },
    "Order status updated"
  );
  return updatedOrder;
};

export default {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
};
