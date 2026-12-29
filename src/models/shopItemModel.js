    import { db } from '../db/connection.js';
    import { shopItems, users, playerIngredients } from '../db/schema.js';
    import { eq, sql, and } from 'drizzle-orm';

    // Get all shop items
    export const getAllShopItems = async () => {
        return await db.select().from(shopItems);
    };

    // Get shop items by dish type
    export const getShopItemsByDishType = async (dishType) => {
        return await db.select()
            .from(shopItems)
            .where(eq(shopItems.dishType, dishType));
    };

    // Create a shop item
    export const createShopItem = async (itemData) => {
        return await db.insert(shopItems)
            .values(itemData)
            .returning();
    };

    // Delete a shop item
    export const deleteShopItem = async (id) => {
        return await db.delete(shopItems)
            .where(eq(shopItems.id, id))
            .returning();
    };

    // Purchase a shop item
    export const purchaseShopItem = async (userId, itemId) => {
        return await db.transaction(async (tx) => {

            // Find the shop item
            const [item] = await tx.select()
                .from(shopItems)
                .where(eq(shopItems.id, itemId));

            if (!item) {
                return { error: 'Shop item not found' };
            }

            // Find the player
            const [user] = await tx.select()
                .from(users)
                .where(eq(users.id, userId));

            if (!user) {
                return { error: 'User not found' };
            }

            // Check if player already owns this item
            const [ownedItem] = await tx.select()
                .from(playerIngredients)
                .where(
                    and(
                        eq(playerIngredients.userId, userId),
                        eq(playerIngredients.ingredientName, item.itemName),
                        eq(playerIngredients.dishType, item.dishType)
                    )
                );

            if (ownedItem) {
                return { error: 'You already own this item' };
            }

            // Check if player has enough coins
            if (user.coins < item.price) {
                return { error: 'Not enough coins' };
            }

            // Deduct coins
            const [updatedUser] = await tx.update(users)
                .set({
                    coins: sql`${users.coins} - ${item.price}`
                })
                .where(eq(users.id, userId))
                .returning();

            // Add purchased item to inventory
            const [newIngredient] = await tx.insert(playerIngredients)
                .values({
                    userId,
                    ingredientName: item.itemName,
                    itemType: item.itemType,
                    dishType: item.dishType
                })
                .returning();

            return {
                message: 'Item purchased successfully',
                remainingCoins: updatedUser.coins,
                ingredient: newIngredient
            };
        });
    };