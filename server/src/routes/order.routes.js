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

router.post("/", validate(createOrderSchema), createOrder);
router.get("/", getAllOrder);
router.get("/:id", validate(orderIdSchema), getOrderbyId);
router.patch("/:id/status", validate(updateOrderStatusSchema), updateOrderStatus);

export default router;
