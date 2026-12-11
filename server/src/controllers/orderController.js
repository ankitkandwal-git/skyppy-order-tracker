import Order from '../models/Order.js';

import { isValidateTransition } from '../services/stateMachine.js';

export const createOrder = async(req,res)=>{
    try{
        const {customerName} = req.body;
        const order = await Order.createOrder(customerName);
        res.status(201).json({
            order
        })
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message: err.message
        })
    }
}