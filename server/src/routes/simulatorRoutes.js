import express from 'express'

import { startSimulation } from '../simulator/riderSimulator.js'

const router = express.Router();

router.post('/:orderId',(req,res)=>{
    const {orderId} = req.params;
    startSimulation(orderId),
    res.json({
        message: `Simulation started for order ${orderId}`
    })
})

export default router