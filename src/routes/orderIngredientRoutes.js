    import express from 'express';

    import {
        getOrderIngredientsController,
        addOrderIngredientController
    } from '../controllers/orderIngredientController.js';

    const router = express.Router();

    // GET ingredients selected for an order
    router.get('/:orderId', getOrderIngredientsController);

    // ADD an owned ingredient to an order
    router.post('/:orderId', addOrderIngredientController);

    export default router;