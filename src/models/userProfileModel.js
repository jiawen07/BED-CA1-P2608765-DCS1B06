    import { eq } from 'drizzle-orm';
    import { db } from '../db/connection.js';
    import { userProfiles } from '../db/schema.js';

    // Get all user profiles
    export const getAllUserProfiles = async () => {
        return await db.select().from(userProfiles);
    };

    // Get user profile by ID
    export const getUserProfileById = async (id) => {
        const result = await db.select()
            .from(userProfiles)
            .where(eq(userProfiles.id, id));

        return result[0] ?? null;
    };

    // Create user profile
    export const createUserProfile = async (profileData) => {
        const result = await db.insert(userProfiles)
            .values(profileData)
            .returning();

        return result[0] ?? null;
    };

    // Update user profile
    export const updateUserProfile = async (id, profileData) => {
        const result = await db.update(userProfiles)
            .set(profileData)
            .where(eq(userProfiles.id, id))
            .returning();

        return result[0] ?? null;
    };

    // Delete user profile
    export const deleteUserProfile = async (id) => {
        const result = await db.delete(userProfiles)
            .where(eq(userProfiles.id, id))
            .returning();

        return result[0] ?? null;
    };
