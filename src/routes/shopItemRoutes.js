    import express from 'express';

    import {
        getAllShopItemsController,
        getShopItemsByDishTypeController,
        createShopItemController,
        deleteShopItemController,
        purchaseShopItemController
    } from '../controllers/shopItemController.js';

    const router = express.Router();

    // Get all shop items
    router.get('/', getAllShopItemsController);

    // Get shop items by dish type
    router.get('/dish/:dishType', getShopItemsByDishTypeController);

    // Create a shop item
    router.post('/', createShopItemController);

    // Delete a shop item
    router.delete('/:id', deleteShopItemController);

    // Purchase a shop item
    router.post('/purchase', purchaseShopItemController);

    export default router;