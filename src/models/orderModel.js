    import { db } from "../db/connection.js";
    import { orders } from "../db/schema.js";
    import { eq } from "drizzle-orm";

    // GET all orders
    export const getAllOrders = async () => {
        return await db.select().from(orders);
    };

    // GET order by ID
    export const getOrderById = async (id) => {
        const result = await db.select()
            .from(orders)
            .where(eq(orders.id, id));

        return result[0] ?? null;
    };

    // GET orders by user ID
    export const getOrdersByUserId = async (userId) => {
        return await db.select()
            .from(orders)
            .where(eq(orders.userId, userId));
    };

    // CREATE order
    export const createOrder = async (orderData) => {
        const result = await db.insert(orders)
            .values(orderData)
            .returning();

        return result[0];
    };

    // UPDATE order
    export const updateOrder = async (id, orderData) => {
        const result = await db.update(orders)
            .set(orderData)
            .where(eq(orders.id, id))
            .returning();

        return result[0];
    };

    // DELETE order
    export const deleteOrder = async (id) => {
        const result = await db.delete(orders)
            .where(eq(orders.id, id))
            .returning();

        return result[0];
    };