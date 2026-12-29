    import { db } from "../db/connection.js";
    import { dishSteps } from "../db/schema.js";
    import { eq } from "drizzle-orm";

    // Get all dish steps
    export const getAllDishSteps = async () => {
        return await db.select().from(dishSteps);
    };

    // Get dish steps by dish ID
    export const getDishStepsByDishId = async (dishId) => {
        return await db.select()
            .from(dishSteps)
            .where(eq(dishSteps.dishId, dishId));
    };

    // Create a new dish step
    export const createDishStep = async (stepData) => {
        const result = await db.insert(dishSteps)
            .values(stepData)
            .returning();

        return result[0] ?? null;
    };

    // Update a dish step
    export const updateDishStep = async (id, stepData) => {
        const result = await db.update(dishSteps)
            .set(stepData)
            .where(eq(dishSteps.id, id))
            .returning();

        return result[0];
    };

    // Delete a dish step
    export const deleteDishStep = async (id) => {
        const result = await db.delete(dishSteps)
            .where(eq(dishSteps.id, id))
            .returning();

        return result[0];
    };
