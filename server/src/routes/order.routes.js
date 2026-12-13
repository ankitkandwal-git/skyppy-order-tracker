import express from "express";
import {
  createOrder,
  getAllOrder,
  getOrderbyId,
  updateOrderStatus,
} from "../controllers/order.controller.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/", getAllOrder);
router.get("/:id", getOrderbyId);
router.patch("/:id/status", updateOrderStatus);

export default router;
