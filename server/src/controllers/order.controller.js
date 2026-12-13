import orderService from "../services/order.service.js";

export const createOrder = async (req, res) => {
  try {
    const { customerName } = req.body;
    const order = await orderService.createOrder(customerName);
    res.status(201).json({ order });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

export const getAllOrder = async (req, res) => {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json({ orders });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

export const getOrderbyId = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await orderService.getOrderById(id);
    res.status(200).json(order);
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updatedOrder = await orderService.updateOrderStatus(id, status);
    res.status(200).json(updatedOrder);
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};
