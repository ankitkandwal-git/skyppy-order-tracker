import asyncHandler from "./asyncHandler.js";
import orderService from "../services/order.service.js";

export const createOrder = asyncHandler(async (req, res) => {
  const customerName = req.body.customerName ?? req.body.customer_name;
  const order = await orderService.createOrder(customerName);
  res.status(201).json({ order });
});

export const getAllOrder = asyncHandler(async (req, res) => {
  const orders = await orderService.getAllOrders();
  res.status(200).json({ orders });
});

export const getOrderbyId = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const order = await orderService.getOrderById(id);
  res.status(200).json(order);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const updatedOrder = await orderService.updateOrderStatus(id, status);
  res.status(200).json(updatedOrder);
});
