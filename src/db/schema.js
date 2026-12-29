
    import { sql } from 'drizzle-orm';
    import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

    // USERS
    export const users = sqliteTable('users', {
        id: integer('id').primaryKey({ autoIncrement: true }),
        username: text('username').notNull().unique(),
        email: text('email').notNull().unique(),

        // Game information
        coins: integer('coins').notNull().default(0),
        stars: integer('stars').notNull().default(0),
        level: integer('level').notNull().default(1),

        createdAt: integer('created_at', { mode: 'timestamp' })
            .notNull()
            .default(sql`(unixepoch())`)
    });

    // USER PROFILES
    export const userProfiles = sqliteTable('user_profiles', {
        id: integer('id').primaryKey({ autoIncrement: true }),

        userId: integer('user_id').notNull().unique()
            .references(() => users.id),

        firstName: text('first_name'),
        lastName: text('last_name'),
        bio: text('bio'),

        createdAt: integer('created_at', { mode: 'timestamp' })
            .notNull()
            .default(sql`(unixepoch())`)
    });

    // DISHES
    export const dishes = sqliteTable('dishes', {
        id: integer('id').primaryKey({ autoIncrement: true }),
        name: text('name').notNull().unique(),
        price: integer('price').notNull(),
        cookingTime: integer('cooking_time').notNull()
    });

    // ORDERS
    export const orders = sqliteTable('orders', {
        id: integer('id').primaryKey({ autoIncrement: true }),

        userId: integer('user_id').notNull()
            .references(() => users.id),

        dishId: integer('dish_id').notNull()
            .references(() => dishes.id),

        status: text('status').notNull().default('pending'),
        currentStep: integer('current_step').notNull().default(0),

        startedAt: integer('started_at', { mode: 'timestamp' })
            .notNull()
            .default(sql`(unixepoch())`),

        completedAt: integer('completed_at', { mode: 'timestamp' })
    });


    // DISH STEPS
    export const dishSteps = sqliteTable('dish_steps', {
        id: integer('id').primaryKey({ autoIncrement: true }),

        dishId: integer('dish_id').notNull()
            .references(() => dishes.id),

        stepNumber: integer('step_number').notNull(),
        instruction: text('instruction').notNull()
    });


    // REWARDS
    export const rewards = sqliteTable('rewards', {
        id: integer('id').primaryKey({ autoIncrement: true }),

        userId: integer('user_id').notNull()
            .references(() => users.id),

        rewardType: text('reward_type').notNull(),

        amount: integer('amount').notNull(),

        createdAt: integer('created_at', { mode: 'timestamp' })
            .notNull()
            .default(sql`(unixepoch())`)
    });


    // PLAYER INGREDIENTS
    export const playerIngredients = sqliteTable('player_ingredients', {
        id: integer('id').primaryKey({ autoIncrement: true }),

        userId: integer('user_id').notNull()
            .references(() => users.id),

        ingredientName: text('ingredient_name').notNull(),
        itemType: text('item_type').notNull(),

        dishType: text('dish_type').notNull(),

        createdAt: integer('created_at', { mode: 'timestamp' })
            .notNull()
            .default(sql`(unixepoch())`)
    });
    // SHOP ITEMS
    export const shopItems = sqliteTable('shop_items', {
        id: integer('id').primaryKey({ autoIncrement: true }),

        itemName: text('item_name').notNull(),
        itemType: text('item_type').notNull(),

        dishType: text('dish_type').notNull(),

        price: integer('price').notNull()
    });

    // ORDER INGREDIENTS
    export const orderIngredients = sqliteTable('order_ingredients', {
        id: integer('id').primaryKey({ autoIncrement: true }),

        orderId: integer('order_id').notNull()
            .references(() => orders.id),

        ingredientName: text('ingredient_name').notNull(),
        itemType: text('item_type').notNull()
    });
    
    
