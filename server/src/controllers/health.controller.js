import pool from '../config/db.js';

export const healthCheck = async(req,res) =>{
    try{
        await pool.query('SELECT 1')
        res.status(200).json({
            status: 'UP',
            database: 'Connected',
            uptime : process.uptime(),
            memory: process.memoryUsage(),
            timestamp : new Date().toDateString(),
        })
    }catch(err){
        res.status(500).json({
            status: 'DOWN',
            database: 'Disconnected',
            error: err.message
        })
    }
}