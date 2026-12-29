    import { eq } from 'drizzle-orm';
    import { db } from '../db/connection.js';
    import { dishes } from '../db/schema.js';

    // Get all dishes
    export const getAllDishes = async () => {
        return await db.select().from(dishes);
    };

    // Get dish by ID
    export const getDishById = async (id) => {
        const result = await db.select()
            .from(dishes)
            .where(eq(dishes.id, id));

        return result[0];
    };

    // Create dish
    export const createDish = async (dishData) => {
        const result = await db.insert(dishes)
            .values(dishData)
            .returning();

        return result[0];
    };

    // Update dish
    export const updateDish = async (id, dishData) => {
        const result = await db.update(dishes)
            .set(dishData)
            .where(eq(dishes.id, id))
            .returning();

        return result[0];
    };

    // Delete dish
    export const deleteDish = async (id) => {
        const result = await db.delete(dishes)
            .where(eq(dishes.id, id))
            .returning();

        return result[0];
    };
