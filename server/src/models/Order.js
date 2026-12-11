import pool from '../config/db.js';

const createOrder = async(customerName) =>{
    const result = await pool.query(
        `INSERT INTO orders(customer_name)
    VALUES($1)
    RETURNING *`,
    [customerName]
    );
    return result.rows[0];
};

const getOrderbyId = async(id) =>{
    const result = await pool.query(
        `SELECT * FROM orders WHERE id=$1`,
        [id]
    );
    return result.rows[0];
}

const getAllOrder = async() =>{
    const result = await pool.query(
        `SELECT * FROM orders ORDER BY id ASC;`
    )
    return result.rows;
}

const updateOrderStatus = async(id,status)=>{
    const result = await pool.query(
        `UPDATE orders
        SET status=$1,
        updated_at=NOW()
       WHERE id=$2
       RETURNING *;`,
        [status,id]
    );
    return result.rows[0];
}

export default {createOrder,updateOrderStatus,getAllOrder,
getOrderbyId};