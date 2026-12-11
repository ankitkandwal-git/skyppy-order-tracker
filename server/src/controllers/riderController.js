import RiderLocation from '../models/RiderLocation.js'
import Order from '..//models/Order.js'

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
        res.status(201).json(location)
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message: err.message
        })
    }
}