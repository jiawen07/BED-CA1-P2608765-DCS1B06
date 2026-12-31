  import { eq } from "drizzle-orm";
  import { db } from "../db/connection.js";
  import { users } from "../db/schema.js";

  // Find user by ID
  export async function findUserById(id) {
    const [result] = await db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    return result ?? null;
  }

  // Insert a new user
  export async function insertUser(userData) {
    const [result] = await db
      .insert(users)
      .values(userData)
      .returning();

    return result;
  }

  // Update user details
  export async function updateUserById(id, userData) {
    const [result] = await db
      .update(users)
      .set(userData)
      .where(eq(users.id, id))
      .returning();

    return result ?? null;
  }

  // Delete user by ID
  export async function deleteUserById(id) {
    const [result] = await db
      .delete(users)
      .where(eq(users.id, id))
      .returning();

    return result ?? null;
  }


  export async function findUsersByUsername(username) {
    const results = await db
      .select()
      .from(users)
      .where(eq(users.username, username));

    return results;
  }

  // Find all users
  export async function findAllUsers() {
      const results = await db.select().from(users);

    return results;
    }