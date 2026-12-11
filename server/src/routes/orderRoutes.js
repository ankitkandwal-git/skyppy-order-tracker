import express from 'express';
import {createOrder,getAllOrder, getOrderbyId,updateOrderStatus} from '../controllers/orderController.js';

const router = express.Router();

router.post('/',createOrder);
router.get('/',getAllOrder)
router.get('/:id',getOrderbyId)
router.get('/:id/status',updateOrderStatus)
export default router;