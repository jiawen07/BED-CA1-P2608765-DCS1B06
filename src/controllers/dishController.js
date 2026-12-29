    import {
        getAllDishes,
        getDishById,
        createDish,
        updateDish,
        deleteDish
    } from '../models/dishModel.js';

    // GET all dishes
    export const getDishes = async (req, res) => {
        try {
            const dishes = await getAllDishes();
            res.status(200).json(dishes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    // GET dish by ID
    export const getDishByIdController = async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ error: 'Invalid dish ID' });
            }

            const dish = await getDishById(id);

            if (!dish) {
                return res.status(404).json({ error: 'Dish not found' });
            }

            res.status(200).json(dish);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    // CREATE dish
    export const createDishController = async (req, res) => {
        try {
            const { name, price, cookingTime } = req.body || {};

            if (
                typeof name !== 'string' ||
                !name.trim() ||
                !Number.isFinite(price) ||
                price <= 0 ||
                !Number.isInteger(cookingTime) ||
                cookingTime <= 0
            ) {
                return res.status(400).json({
                    error: 'Valid name, price and cooking time are required'
                });
            }

            const dish = await createDish({
                name: name.trim(),
                price,
                cookingTime
            });

            res.status(201).json(dish);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    // UPDATE dish
    export const updateDishController = async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ error: 'Invalid dish ID' });
            }

            const allowedFields = ['name', 'price', 'cookingTime'];

            const invalidFields = Object.keys(req.body || {}).filter(
                field => !allowedFields.includes(field)
            );

            if (
                !req.body ||
                Object.keys(req.body).length === 0 ||
                invalidFields.length > 0
            ) {
                return res.status(400).json({
                    error: 'Only name, price and cookingTime can be updated'
                });
            }

            if (
                ('name' in req.body &&
                    (typeof req.body.name !== 'string' || !req.body.name.trim())) ||
                ('price' in req.body &&
                    (!Number.isFinite(req.body.price) || req.body.price <= 0)) ||
                ('cookingTime' in req.body &&
                    (!Number.isInteger(req.body.cookingTime) || req.body.cookingTime <= 0))
            ) {
                return res.status(400).json({
                    error: 'Invalid dish details'
                });
            }

            const dishData = { ...req.body };

            if (dishData.name) {
                dishData.name = dishData.name.trim();
            }

            const dish = await updateDish(id, dishData);

            if (!dish) {
                return res.status(404).json({ error: 'Dish not found' });
            }

            res.status(200).json(dish);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    // DELETE dish
    export const deleteDishController = async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ error: 'Invalid dish ID' });
            }

            const dish = await deleteDish(id);

            if (!dish) {
                return res.status(404).json({ error: 'Dish not found' });
            }

            res.status(200).json({
                message: 'Dish deleted successfully',
                dish
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
