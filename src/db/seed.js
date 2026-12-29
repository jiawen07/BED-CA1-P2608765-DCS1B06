    import { execSync } from "node:child_process";
    import { sql } from "drizzle-orm";
    import { db } from "./connection.js";
    import { users, dishes, playerIngredients } from "./schema.js";

    // Five demo users
    const demoUsers = [
      { username: "alice", email: "alice@example.com" },
      { username: "ben", email: "ben@example.com" },
      { username: "charlie", email: "charlie@example.com" },
      { username: "diana", email: "diana@example.com" },
      { username: "ethan", email: "ethan@example.com" }
    ];

    // Game dishes
    const demoDishes = [
    { name: "Ice Cream", price: 2, cookingTime: 3 }
    ];

    async function seed() {
      try {
        console.log("Dropping existing tables...");

        await db.run(sql`DROP TABLE IF EXISTS rewards`);
        await db.run(sql`DROP TABLE IF EXISTS dish_steps`);
        await db.run(sql`DROP TABLE IF EXISTS orders`);
        await db.run(sql`DROP TABLE IF EXISTS user_profiles`);
        await db.run(sql`DROP TABLE IF EXISTS dishes`);
        await db.run(sql`DROP TABLE IF EXISTS users`);
        await db.run(sql`DROP TABLE IF EXISTS player_ingredients`);

        console.log("Recreating tables...");
        execSync("npx drizzle-kit push", { stdio: "inherit" });

        console.log("Inserting sample data...");

        const insertedUsers = await db.insert(users)
          .values(demoUsers)
          .returning();

        const insertedDishes = await db.insert(dishes)
          .values(demoDishes)
          .returning();

        console.log("Users created:", insertedUsers.length);
        console.log("Dishes created:", insertedDishes.length);
        console.log("Seeding completed successfully!");

      } catch (error) {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
      }
    }

    await seed();
