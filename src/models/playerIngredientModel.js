    import { db } from '../db/connection.js';
    import { playerIngredients } from '../db/schema.js';
    import { eq, and } from 'drizzle-orm';

    // Get all player ingredients
    export const getAllPlayerIngredients = async () => {
        return await db.select().from(playerIngredients);
    };

    // Get ingredients by user ID
    export const getPlayerIngredientsByUserId = async (userId) => {
        return await db.select()
            .from(playerIngredients)
            .where(eq(playerIngredients.userId, userId));
    };

    // Create a new player ingredient
    export const createPlayerIngredient = async (ingredientData) => {
        return await db.insert(playerIngredients)
            .values(ingredientData)
            .returning();
    };

    // Delete a player ingredient
    export const deletePlayerIngredient = async (id) => {
        return await db.delete(playerIngredients)
            .where(eq(playerIngredients.id, id))
            .returning();
    };

    // Get player's ingredients by dish type
    export const getPlayerIngredientsByUserIdAndDishType = async (userId, dishType) => {
        return await db.select()
            .from(playerIngredients)
            .where(
                and(
                    eq(playerIngredients.userId, userId),
                    eq(playerIngredients.dishType, dishType)
                )
            );
    };