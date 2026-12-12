
import RiderLocation from '../models/RiderLocation.js'
import {getIo} from '../socket/socket.js'

export const startSimulation = orderId =>{
    let latitude = 28.6139;
    let longitude = 77.2090;

    const interval = setInterval(async () =>{
        latitude += 0.0005;
        longitude+=0.0005;

        const locationSave = await RiderLocation.saveLocation(
            orderId,
            latitude,
            longitude
        )
        const io = getIo();
        io.emit("locationUpdated",{
            orderId,
            longitude,
            latitude,
            updatedAt : locationSave.updated_at
        });
        console.log(`Order ${orderId}: ${latitude}: ${longitude}`)
    },2000)
    
    return interval;
}