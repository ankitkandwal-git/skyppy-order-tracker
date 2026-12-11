import express from 'express';
import {createOrder,getAllOrder} from '../controllers/orderController.js';

const router = express.Router();

router.post('/',createOrder);
router.get('/',getAllOrder)
export default router;