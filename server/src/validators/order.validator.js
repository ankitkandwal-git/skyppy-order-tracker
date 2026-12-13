import {z} from 'zod'

import {ORDER_STATUS} from '../constants/orderStatus.js'

/** creating new order by order.validation */

export const createOrderSchema = z.object({
    body: z.object({
        customerName:z
        .string()
        .trim()
        .min(3, "Customer name must be at least 3 characters")
        .max(50, "Customer name cannot exceed 50 characters"),
    }),
})

/** schema for updating order status */