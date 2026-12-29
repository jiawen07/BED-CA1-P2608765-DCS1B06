    import {
        getAllShopItems,
        getShopItemsByDishType,
        createShopItem,
        deleteShopItem,
        purchaseShopItem
    } from '../models/shopItemModel.js';

    // Get all shop items
    export const getAllShopItemsController = async (req, res) => {
        try {
            const items = await getAllShopItems();
            res.status(200).json(items);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Internal server error' });
        }
    };

    // Get shop items by dish type
    export const getShopItemsByDishTypeController = async (req, res) => {
        try {
            const dishType = req.params.dishType;

            if (typeof dishType !== 'string' || !dishType.trim()) {
                return res.status(400).json({
                    error: 'Valid dish type is required'
                });
            }

            const items = await getShopItemsByDishType(dishType.trim());

            res.status(200).json(items);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                error: 'Internal server error'
            });
        }
    };

    // Create a shop item
    export const createShopItemController = async (req, res) => {
        try {
            const { itemName, itemType, dishType, price } = req.body || {};

            if (
                typeof itemName !== 'string' || !itemName.trim() ||
                typeof itemType !== 'string' || !itemType.trim() ||
                typeof dishType !== 'string' || !dishType.trim()
            ) {
                return res.status(400).json({
                    error: 'Valid item name, item type and dish type are required'
                });
            }

            if (!Number.isInteger(price) || price <= 0) {
                return res.status(400).json({
                    error: 'Price must be a positive whole number'
                });
            }

            const newItem = await createShopItem({
                itemName: itemName.trim(),
                itemType: itemType.trim(),
                dishType: dishType.trim(),
                price
            });

            res.status(201).json(newItem[0]);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                error: 'Internal server error'
            });
        }
    };

    // Delete a shop item
    export const deleteShopItemController = async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    error: 'Invalid shop item ID'
                });
            }

            const deletedItem = await deleteShopItem(id);

            if (!deletedItem || deletedItem.length === 0) {
                return res.status(404).json({
                    error: 'Shop item not found'
                });
            }

            res.status(200).json({
                message: 'Shop item deleted successfully',
                item: deletedItem[0]
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                error: 'Internal server error'
            });
        }
    };

    // Purchase a shop item
    export const purchaseShopItemController = async (req, res) => {
        try {
            const { userId, itemId } = req.body || {};

            if (!Number.isInteger(userId) || userId <= 0) {
                return res.status(400).json({
                    error: 'Invalid user ID'
                });
            }

            if (!Number.isInteger(itemId) || itemId <= 0) {
                return res.status(400).json({
                    error: 'Invalid shop item ID'
                });
            }

            const result = await purchaseShopItem(userId, itemId);

            if (result.error === 'Shop item not found' ||
                result.error === 'User not found') {
                return res.status(404).json(result);
            }

            if (
                result.error === 'Not enough coins' ||
                result.error === 'You already own this item'
            ) {
                return res.status(400).json(result);
            }

            res.status(200).json(result);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                error: 'Internal server error'
            });
        }
    };