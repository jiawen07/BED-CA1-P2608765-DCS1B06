    import { db } from '../db/connection.js';
    import { orderIngredients } from '../db/schema.js';
    import { eq } from 'drizzle-orm';

    // GET ingredients by order ID
    export const getOrderIngredients = async (orderId) => {
        return await db.select()
            .from(orderIngredients)
            .where(eq(orderIngredients.orderId, orderId));
    };

    // ADD ingredient to order
    export const addOrderIngredient = async (ingredientData) => {
        const result = await db.insert(orderIngredients)
            .values(ingredientData)
            .returning();

        return result[0];
    };