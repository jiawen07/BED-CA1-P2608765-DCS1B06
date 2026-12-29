    import {
        getAllPlayerIngredients,
        getPlayerIngredientsByUserId,
        createPlayerIngredient,
        deletePlayerIngredient,
        getPlayerIngredientsByUserIdAndDishType
    } from '../models/playerIngredientModel.js';

    // Get all player ingredients
    export const getAllPlayerIngredientsController = async (req, res) => {
        try {
            const ingredients = await getAllPlayerIngredients();
            res.status(200).json(ingredients);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Internal server error' });
        }
    };

    // Get ingredients by user ID
    export const getPlayerIngredientsByUserIdController = async (req, res) => {
        try {
            const userId = Number(req.params.userId);

            if (!Number.isInteger(userId) || userId <= 0) {
                return res.status(400).json({
                    error: 'Invalid user ID'
                });
            }

            const ingredients = await getPlayerIngredientsByUserId(userId);

            res.status(200).json(ingredients);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                error: 'Internal server error'
            });
        }
    };

    // Delete a player ingredient
    export const deletePlayerIngredientController = async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    error: 'Invalid ingredient ID'
                });
            }

            const deletedIngredient = await deletePlayerIngredient(id);

            if (!deletedIngredient || deletedIngredient.length === 0) {
                return res.status(404).json({
                    error: 'Player ingredient not found'
                });
            }

            res.status(200).json({
                message: 'Player ingredient deleted successfully',
                ingredient: deletedIngredient[0]
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                error: 'Internal server error'
            });
        }
    };


    // Create a player ingredient
    export const createPlayerIngredientController = async (req, res) => {
        try {
            const { userId, ingredientName, itemType, dishType } = req.body || {};

            if (!Number.isInteger(userId) || userId <= 0) {
                return res.status(400).json({
                    error: 'Invalid user ID'
                });
            }

            if (
                typeof ingredientName !== 'string' ||
                !ingredientName.trim() ||
                typeof itemType !== 'string' ||
                !itemType.trim() ||
                typeof dishType !== 'string' ||
                !dishType.trim()
            ) {
                return res.status(400).json({
                    error: 'Valid ingredient name, item type and dish type are required'
                });
            }

            const newIngredient = await createPlayerIngredient({
                userId,
                ingredientName: ingredientName.trim(),
                itemType: itemType.trim(),
                dishType: dishType.trim()
            });

            res.status(201).json(newIngredient[0]);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                error: 'Internal server error'
            });
        }
    };

    // GET player's ingredients by user ID and dish type
    export const getPlayerIngredientsByUserIdAndDishTypeController = async (req, res) => {
        try {
            const userId = Number(req.params.userId);
            const dishType = req.params.dishType;

            if (!Number.isInteger(userId) || userId <= 0) {
                return res.status(400).json({
                    error: 'Invalid user ID'
                });
            }

            if (typeof dishType !== 'string' || !dishType.trim()) {
                return res.status(400).json({
                    error: 'Valid dish type is required'
                });
            }

            const ingredients = await getPlayerIngredientsByUserIdAndDishType(
                userId,
                dishType.trim()
            );

            res.status(200).json(ingredients);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                error: 'Internal server error'
            });
        }
    };