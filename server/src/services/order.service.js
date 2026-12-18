import orderRepository from "../repositories/order.repository.js";
import { isValidateTransition } from "./stateMachine.js";
import SocketService from "./socket.service.js";
import logger from '../config/logger.js'
import redisClient from "../config/redis.js";
import orderQueue from "../queues/order.queue.js";


const createOrder = async (customerName) => {
  const order = await orderRepository.createOrder(customerName);
  await redisClient.del("orders")
  console.log('order cache is cleaned')
  await orderQueue.add("order-created",{
    customerName:order.customer_name,
    orderId: order.id
  })
  return order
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
  const updateOrder = await orderRepository.updateOrderStatus(id,status);
  if(!updateOrder){
    throw new Error("Order not found")
  }
  await redisClient.del("orders")
  console.log("Order cache cleared")
  return updateOrder;
};

export default {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
};
