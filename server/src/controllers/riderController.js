import RiderLocation from '../models/RiderLocation.js'
import Order from '..//models/Order.js'
import {getIo} from '../socket/socket.js'

export const updateRiderLocation = async(req,res) =>{
    try{
        const {id} = req.params;
        const {latitude,longitide} = req.body;
        
        const order = await Order.getOrderbyId(id);
        if(!order){
            return res.status(404).json({
                message : "Order not found"
            })
        }
        const location = await RiderLocation.saveLocation(
            id,
            longitide,
            latitude
        );
        const io = getIo();
        io.emit("locationUpdated",{
            orderId:id,
            latitude,
            longitide
        })
        res.status(201).json(location)
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message: err.message
        })
    }
}

export const getRiderLocation = async(req,res) =>{
    console.log("Get rider location api hit")
    try{
        const {id} = req.params;
        const location = await RiderLocation.getLocation(id);
        if(!location){
            return res.status(404).json({
                message: "Location not found"
            })
        }
        res.status(200).json(location)
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            message : err.message
        })
    }
}