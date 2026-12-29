    import { db } from "../db/connection.js";
    import { rewards } from "../db/schema.js";
    import { eq } from "drizzle-orm";

    // Get all rewards
    export const getAllRewards = async () => {
        return await db.select().from(rewards);
    };

    // Get rewards by user ID
    export const getRewardsByUserId = async (userId) => {
        return await db.select()
            .from(rewards)
            .where(eq(rewards.userId, userId));
    };

    // Create a new reward
    export const createReward = async (rewardData) => {
        const result = await db.insert(rewards)
            .values(rewardData)
            .returning();

        return result[0] ?? null;
    };

    // Delete a reward
    export const deleteReward = async (id) => {
        const result = await db.delete(rewards)
            .where(eq(rewards.id, id))
            .returning();

        return result[0];
    };
