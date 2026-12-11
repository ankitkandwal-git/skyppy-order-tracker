import RiderLocation from '../models/RiderLocation.js'
import Order from '..//models/Order.js'

export const updateRiderLocation = async(req,res) =>{
    try{
        const {id} = req.params;
        const {latitude,longitide} = req.body;
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message: err.message
        })
    }
}