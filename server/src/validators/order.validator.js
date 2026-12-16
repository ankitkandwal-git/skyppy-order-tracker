import {z} from 'zod'

import {ORDER_STATUS} from '../constants/orderStatus.js'

/** creating new order by order.validation */

const nameField = z
  .string()
  .trim()
  .min(3, "Customer name must be at least 3 characters")
  .max(50, "Customer name cannot exceed 50 characters");

export const createOrderSchema = z.object({
  body: z
    .object({
      customerName: nameField.optional(),
      customer_name: nameField.optional(),
    })
    .refine((data) => Boolean(data.customerName || data.customer_name), {
      message: "customerName or customer_name is required",
    }),
});

/** schema for updating order status */

export const updateOrderStatusSchema = z.object({
    body:z.object({
        status: z.enum([
            ORDER_STATUS.PLACED,
            ORDER_STATUS.ACCEPTED,
            ORDER_STATUS.PICKED_UP,
            ORDER_STATUS.DELIVERED,
        ]),
    }),
    params:z.object({
        id:z.coerce.number().int().positive(),
    })
})

/** schema validatiob for order id */

export const orderIdSchema = z.object({
    params: z.object({
        id:z.coerce.number().int().positive(),
    })
})