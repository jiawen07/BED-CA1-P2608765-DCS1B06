    import express from 'express';

    import {
        getDishes,
        getDishByIdController,
        createDishController,
        updateDishController,
        deleteDishController
    } from '../controllers/dishController.js';

    const router = express.Router();

    // GET all dishes
    router.get('/', getDishes);

    // GET dish by ID
    router.get('/:id', getDishByIdController);

    // CREATE dish
    router.post('/', createDishController);

    // UPDATE dish
    router.put('/:id', updateDishController);

    // DELETE dish
    router.delete('/:id', deleteDishController);

    export default router;
