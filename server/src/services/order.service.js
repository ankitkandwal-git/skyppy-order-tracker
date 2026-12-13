import orderRepository from "../repositories/order.repository.js";
import { isValidateTransition } from "./stateMachine.js";
import SocketService from "./socket.service.js";

const createOrder = async (customerName) => {
  return orderRepository.createOrder(customerName);
};

const getAllOrders = async () => {
  return orderRepository.getAllOrders();
};

const getOrderById = async (id) => {
  const order = await orderRepository.getOrderById(id);
  if (!order) {
    const err = new Error("Order not found");
    err.statusCode = 404;
    throw err;
  }
  return order;
};

const updateOrderStatus = async (id, status) => {
  const order = await orderRepository.getOrderById(id);
  if (!order) {
    const err = new Error("Order not found");
    err.statusCode = 404;
    throw err;
  }

  if (!isValidateTransition(order.status, status)) {
    const err = new Error(`Invalid status ${order.status} to ${status};`);
    err.statusCode = 400;
    throw err;
  }

  const updatedOrder = await orderRepository.updateOrderStatus(id, status);
  SocketService.emitOrderStatusUpdated(updatedOrder);
  return updatedOrder;
};

export default {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
};
