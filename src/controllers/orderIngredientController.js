    import {
        getOrderIngredients,
        addOrderIngredient
    } from '../models/orderIngredientModel.js';

    import { getPlayerIngredientsByUserId } from '../models/playerIngredientModel.js';
    import { getOrderById } from '../models/orderModel.js'; 
    import { getDishById } from '../models/dishModel.js';

    // GET ingredients selected for an order
    export const getOrderIngredientsController = async (req, res) => {
        try {
            const orderId = Number(req.params.orderId);

            if (!Number.isInteger(orderId) || orderId <= 0) {
                return res.status(400).json({
                    error: 'Invalid order ID'
                });
            }

            const ingredients = await getOrderIngredients(orderId);

            res.status(200).json(ingredients);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                error: 'Internal server error'
            });
        }
    };

    // ADD an owned ingredient to an order
    export const addOrderIngredientController = async (req, res) => {
        try {
            const orderId = Number(req.params.orderId);
            const { userId, ingredientName } = req.body || {};

            if (!Number.isInteger(orderId) || orderId <= 0) {
                return res.status(400).json({
                    error: 'Invalid order ID'
                });
            }

            if (!Number.isInteger(userId) || userId <= 0) {
                return res.status(400).json({
                    error: 'Invalid user ID'
                });
            }

            if (typeof ingredientName !== 'string' || !ingredientName.trim()) {
                return res.status(400).json({
                    error: 'Valid ingredient name is required'
                });
            }

            // Check if order exists
            const order = await getOrderById(orderId);

            if (!order) {
                return res.status(404).json({
                    error: 'Order not found'
                });
            }

            // Check if order belongs to this user
            if (order.userId !== userId) {
                return res.status(403).json({
                    error: 'This order does not belong to this user'
                });
            }

            // Get the dish for this order
            const dish = await getDishById(order.dishId);

            if (!dish) {
                return res.status(404).json({
                    error: 'Dish not found'
                });
            }

            // Check if player owns the ingredient for this dish
            const inventory = await getPlayerIngredientsByUserId(userId);

            const ownedIngredient = inventory.find(
                item =>
                    item.ingredientName === ingredientName.trim() &&
                    item.dishType === dish.name
            );

            if (!ownedIngredient) {
                return res.status(400).json({
                    error: 'You do not own this ingredient for this dish'
                });
            }

            // Check if ingredient is already in this order
            const existingIngredients = await getOrderIngredients(orderId);

            const alreadyAdded = existingIngredients.some(
                item => item.ingredientName === ownedIngredient.ingredientName
            );

            if (alreadyAdded) {
                return res.status(400).json({
                    error: 'This ingredient is already added to this order'
                });
            }

            // Add ingredient to order
            const newIngredient = await addOrderIngredient({
                orderId,
                ingredientName: ownedIngredient.ingredientName,
                itemType: ownedIngredient.itemType
            });

            res.status(201).json(newIngredient);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                error: 'Internal server error'
            });
        }
    };

            