    import express from 'express';

    import {
        getAllPlayerIngredientsController,
        getPlayerIngredientsByUserIdController,
        createPlayerIngredientController,
        deletePlayerIngredientController,   
        getPlayerIngredientsByUserIdAndDishTypeController
    } from '../controllers/playerIngredientController.js';

    const router = express.Router();

    // Get all player ingredients
    router.get('/', getAllPlayerIngredientsController);

    router.get(
        '/user/:userId/dish/:dishType',
        getPlayerIngredientsByUserIdAndDishTypeController
    );

    // Get ingredients by user ID
    router.get('/user/:userId', getPlayerIngredientsByUserIdController);

    // Create a player ingredient
    router.post('/', createPlayerIngredientController);

    // Delete a player ingredient
    router.delete('/:id', deletePlayerIngredientController);

    export default router;