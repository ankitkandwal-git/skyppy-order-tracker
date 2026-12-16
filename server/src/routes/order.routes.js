import express from "express";
import {validate} from '../middleware/validate.middleware.js'
import {
  createOrder,
  getAllOrder,
  getOrderbyId,
  updateOrderStatus,
} from "../controllers/order.controller.js";
import{createOrderSchema,updateOrderStatusSchema,orderIdSchema} 
from '../validators/order.validator.js'
const router = express.Router();
/**
 * @swagger
 * /api/v1/orders:
 *   post:
 *     summary: Create a new order
 *     tags:
 *       - Orders
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_name:
 *                 type: string
 *                 example: Ankit
 *     responses:
 *       201:
 *         description: Order created successfully
 */

router.post("/", validate(createOrderSchema), createOrder);
/**
 * @swagger
 * /api/v1/orders:
 *   get:
 *     summary: Get all orders
 *     tags:
 *       - Orders
 *     responses:
 *       200:
 *         description: List of all orders
 */
router.get("/", getAllOrder);
router.get("/:id", validate(orderIdSchema), getOrderbyId);
router.patch("/:id/status", validate(updateOrderStatusSchema), updateOrderStatus);

export default router;
