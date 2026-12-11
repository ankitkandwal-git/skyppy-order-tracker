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

export const getAllOrder = async(req,res)=>{
    try{
        const orders = await Order.getAllOrder();
        res.status(200).json({
            orders
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            message: err.message
        })
    }
}

export const  getOrderbyId = async(req,res) =>{
    try{
        const {id} = req.params;
        const orders = await Order. getOrderbyId(id);
        if(!orders){
            return res.status(404).json({
                message : "Order not found"
            })
        }
        res.status(200).json(orders)
    }
    catch(err){
        console.log(err)
        console.log(err.stack);
        res.status(500).json({
            message: err.message
        })
    }
}

export const  updateOrderStatus = async(req,res) =>{
    try{
        const {id} = req.params;
        const {status} = req.body;
        const order = await Order.getOrderbyId(id);
        const isValid = isValidateTransition(order.status,status);
        if(!order){
            return res.status(404).json({
                message: "Order not found"
            })
        }
        if(!isValid){
            return res.status(400).json({
                message : `Invalid status ${order.status} to ${status};`
            })
        }
        const updateOrder = await Order.updateOrderStatus(id,status);
        res.status(200).json(updateOrder)
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message : err.message
        })
    }
}