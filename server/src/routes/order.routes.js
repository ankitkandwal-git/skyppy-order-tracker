import express from "express";
import {validate} from '../middleware/validate.middleware.js'
import {
  createOrder,
  getAllOrder,
  getOrderbyId,
  updateOrderStatus,
} from "../controllers/order.controller.js";
import{createOrderSchema,updateOrderStatus,orderIdSchema} 
from '../validators/order.validator.js'
const router = express.Router();

router.post("/", createOrder);
router.get("/", getAllOrder);
router.get("/:id", getOrderbyId);
router.patch("/:id/status", updateOrderStatus);

// routing of validate request
router.post('/',validate(createOrderSchema))
router.get('/"id',validate(getOrderbyId))
router.patch('/:id/status',updateOrderStatus)
export default router;
