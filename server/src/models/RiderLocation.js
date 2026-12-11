import pool from '../config/db.js';

const saveLocation = async(orderId, latitude,longitude)=>{
    const result = await pool.query(
        `INSERT INTO rider_location(order_id,latitude,longitude)
        VALUES($1,$2,$3)
        RETURNING * `,
        [orderId,latitude,longitude]
    )
    return result.rows[0];
}

const getLocation = async(orderId) =>{
    const result = await pool.query(
        `SELECT * FROM rider_location 
        WHERE order_id=$1 
        ORDER BY updated_at DESC LIMIT 1`,
        [orderId]
    );
    return result.rows[0];
}

export default{
    saveLocation,
    getLocation
}