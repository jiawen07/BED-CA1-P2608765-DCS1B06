
import { execSync } from "node:child_process";
import { sql } from "drizzle-orm";
import { db } from "./connection.js";

import {
    users,
    userProfiles,
    dishes,
    dishSteps,
    orders,
    rewards,
    playerIngredients,
    shopItems,
    orderIngredients
} from "./schema.js";

// Five demo users
const demoUsers = [
    { id: "usr_001", username: "alice", email: "alice@example.com", password: "alice123" },
    { id: "usr_002", username: "ben", email: "ben@example.com", password: "ben123" },
    { id: "usr_003", username: "charlie", email: "charlie@example.com", password: "charlie123" },
    { id: "usr_004", username: "diana", email: "diana@example.com", password: "diana123" },
    { id: "usr_005", username: "ethan", email: "ethan@example.com", password: "ethan123" }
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

        // 1. Insert users
        const insertedUsers = await db.insert(users)
            .values(demoUsers)
            .returning();

        const userIdByName = Object.fromEntries(
            insertedUsers.map(user => [user.username, user.id])
        );

        // 2. Insert user profiles
        const demoProfiles = [
            { userId: userIdByName.alice, firstName: "Alice", lastName: "Tan", bio: "I love cooking!" },
            { userId: userIdByName.ben, firstName: "Ben", lastName: "Lee", bio: "I enjoy making desserts." },
            { userId: userIdByName.charlie, firstName: "Charlie", lastName: "Lim", bio: "Ready for a cooking challenge." },
            { userId: userIdByName.diana, firstName: "Diana", lastName: "Wong", bio: "I like trying new recipes." },
            { userId: userIdByName.ethan, firstName: "Ethan", lastName: "Ng", bio: "Learning to become a chef." }
        ];

        await db.insert(userProfiles).values(demoProfiles);

        // 3. Insert dishes
        const insertedDishes = await db.insert(dishes)
            .values(demoDishes)
            .returning();

        const dishIdByName = Object.fromEntries(
            insertedDishes.map(dish => [dish.name, dish.id])
        );

        // 4. Insert dish steps
        const demoDishSteps = [
            { dishId: dishIdByName["Ice Cream"], stepNumber: 1, instruction: "Choose an ice cream flavour." },
            { dishId: dishIdByName["Ice Cream"], stepNumber: 2, instruction: "Scoop the ice cream into a cup or cone." },
            { dishId: dishIdByName["Ice Cream"], stepNumber: 3, instruction: "Add your chosen toppings and sauce." },
            { dishId: dishIdByName["Ice Cream"], stepNumber: 4, instruction: "Serve the ice cream to the customer." },

            { dishId: dishIdByName["Donut"], stepNumber: 1, instruction: "Prepare the donut base." },
            { dishId: dishIdByName["Donut"], stepNumber: 2, instruction: "Add your chosen glaze." },
            { dishId: dishIdByName["Donut"], stepNumber: 3, instruction: "Add your chosen toppings." },
            { dishId: dishIdByName["Donut"], stepNumber: 4, instruction: "Serve the donut to the customer." },

            { dishId: dishIdByName["Sandwich"], stepNumber: 1, instruction: "Prepare the bread." },
            { dishId: dishIdByName["Sandwich"], stepNumber: 2, instruction: "Add the sandwich filling." },
            { dishId: dishIdByName["Sandwich"], stepNumber: 3, instruction: "Add your chosen sauce and toppings." },
            { dishId: dishIdByName["Sandwich"], stepNumber: 4, instruction: "Serve the sandwich to the customer." }
        ];

        await db.insert(dishSteps).values(demoDishSteps);

        // 5. Insert shop items
        const insertedShopItems = await db.insert(shopItems)
            .values(demoShopItems)
            .returning();

        // 6. Insert player ingredients
        const demoPlayerIngredients = [
            { userId: userIdByName.alice, ingredientName: "Chocolate Chips", itemType: "topping", dishType: "Ice Cream" },
            { userId: userIdByName.alice, ingredientName: "Rainbow Sprinkles", itemType: "topping", dishType: "Ice Cream" },
            { userId: userIdByName.ben, ingredientName: "Chocolate Sauce", itemType: "sauce", dishType: "Donut" },
            { userId: userIdByName.ben, ingredientName: "Crushed Almonds", itemType: "topping", dishType: "Donut" }
        ];

        await db.insert(playerIngredients).values(demoPlayerIngredients);

        // 7. Insert rewards
        const demoRewards = [
            { userId: userIdByName.alice, rewardType: "coins", amount: 10 },
            { userId: userIdByName.ben, rewardType: "coins", amount: 15 }
        ];

        await db.insert(rewards).values(demoRewards);

        // 8. Insert orders
        const insertedOrders = await db.insert(orders).values([
            {
                userId: userIdByName.alice,
                dishId: dishIdByName["Ice Cream"],
                status: "in_progress",
                currentStep: 1
            },
            {
                userId: userIdByName.ben,
                dishId: dishIdByName["Donut"],
                status: "pending",
                currentStep: 0
            }
        ]).returning();

        const aliceIceCreamOrder = insertedOrders[0];

        // 9. Insert order ingredients
        await db.insert(orderIngredients).values([
            {
                orderId: aliceIceCreamOrder.id,
                ingredientName: "Chocolate Chips",
                itemType: "topping"
            },
            {
                orderId: aliceIceCreamOrder.id,
                ingredientName: "Rainbow Sprinkles",
                itemType: "topping"
            }
        ]);

        console.log("Users created:", insertedUsers.length);
        console.log("User profiles created:", demoProfiles.length);
        console.log("Dishes created:", insertedDishes.length);
        console.log("Dish steps created:", demoDishSteps.length);
        console.log("Orders created:", insertedOrders.length);
        console.log("Rewards created:", demoRewards.length);
        console.log("Player ingredients created:", demoPlayerIngredients.length);
        console.log("Shop items created:", insertedShopItems.length);
        console.log("Order ingredients created:", 2);

        console.log("Seeding completed successfully!");

    } catch (error) {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    }
}

await seed();
