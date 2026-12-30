
import { execSync } from "node:child_process";
import { sql } from "drizzle-orm";
import { db } from "./connection.js";
import { users, dishes, shopItems } from "./schema.js";

// Five demo users
const demoUsers = [
    { username: "alice", email: "alice@example.com" },
    { username: "ben", email: "ben@example.com" },
    { username: "charlie", email: "charlie@example.com" },
    { username: "diana", email: "diana@example.com" },
    { username: "ethan", email: "ethan@example.com" }
];

// Three game dishes
const demoDishes = [
    { name: "Ice Cream", price: 2, cookingTime: 3 },
    { name: "Donut", price: 3, cookingTime: 5 },
    { name: "Sandwich", price: 5, cookingTime: 5 }
];

// Shop items for all three dishes
const demoShopItems = [
    // Ice Cream items
    { itemName: "Chocolate Chips", itemType: "topping", dishType: "Ice Cream", price: 10 },
    { itemName: "Premium Ice Cream Cup", itemType: "special_cup", dishType: "Ice Cream", price: 20 },
    { itemName: "Rainbow Sprinkles", itemType: "topping", dishType: "Ice Cream", price: 8 },
    { itemName: "Oreo Crumbs", itemType: "topping", dishType: "Ice Cream", price: 12 },
    { itemName: "Strawberry Sauce", itemType: "sauce", dishType: "Ice Cream", price: 10 },
    { itemName: "Chocolate Waffle Cone", itemType: "special_cup", dishType: "Ice Cream", price: 20 },
    { itemName: "Pistachio Sauce", itemType: "sauce", dishType: "Ice Cream", price: 10 },

    // Donut items
    { itemName: "Chocolate Sauce", itemType: "sauce", dishType: "Donut", price: 10 },
    { itemName: "Strawberry Glaze", itemType: "sauce", dishType: "Donut", price: 12 },
    { itemName: "Vanilla Glaze", itemType: "sauce", dishType: "Donut", price: 10 },
    { itemName: "Rainbow Sprinkles", itemType: "topping", dishType: "Donut", price: 8 },
    { itemName: "Crushed Almonds", itemType: "topping", dishType: "Donut", price: 10 },
    { itemName: "Oreo Crumbs", itemType: "topping", dishType: "Donut", price: 12 },

    // Sandwich items
    { itemName: "Mayonnaise", itemType: "sauce", dishType: "Sandwich", price: 8 },
    { itemName: "Cheese Sauce", itemType: "sauce", dishType: "Sandwich", price: 10 },
    { itemName: "BBQ Sauce", itemType: "sauce", dishType: "Sandwich", price: 10 },
    { itemName: "Lettuce", itemType: "topping", dishType: "Sandwich", price: 5 },
    { itemName: "Cheese Slices", itemType: "topping", dishType: "Sandwich", price: 8 },
    { itemName: "Tomato Slices", itemType: "topping", dishType: "Sandwich", price: 5 },
    { itemName: "Bacon", itemType: "topping", dishType: "Sandwich", price: 12 },
    { itemName: "Egg Mayonnaise", itemType: "topping", dishType: "Sandwich", price: 12 }
];

async function seed() {
    try {
        console.log("Dropping existing tables...");

        // Drop child tables before parent tables
        await db.run(sql`DROP TABLE IF EXISTS order_ingredients`);
        await db.run(sql`DROP TABLE IF EXISTS orders`);
        await db.run(sql`DROP TABLE IF EXISTS dish_steps`);
        await db.run(sql`DROP TABLE IF EXISTS rewards`);
        await db.run(sql`DROP TABLE IF EXISTS user_profiles`);
        await db.run(sql`DROP TABLE IF EXISTS player_ingredients`);
        await db.run(sql`DROP TABLE IF EXISTS shop_items`);
        await db.run(sql`DROP TABLE IF EXISTS dishes`);
        await db.run(sql`DROP TABLE IF EXISTS users`);

        console.log("Recreating tables...");

        execSync("npx drizzle-kit push", { stdio: "inherit" });

        console.log("Inserting sample data...");

        const insertedUsers = await db.insert(users)
            .values(demoUsers)
            .returning();

        const insertedDishes = await db.insert(dishes)
            .values(demoDishes)
            .returning();

        const insertedShopItems = await db.insert(shopItems)
            .values(demoShopItems)
            .returning();

        console.log("Users created:", insertedUsers.length);
        console.log("Dishes created:", insertedDishes.length);
        console.log("Shop items created:", insertedShopItems.length);

        console.log("Seeding completed successfully!");

    } catch (error) {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    }
}

await seed();
