    import {
        getAllDishSteps,
        getDishStepsByDishId,
        createDishStep,
        updateDishStep,
        deleteDishStep
    } from "../models/dishStepModel.js";

    // GET all dish steps
    export const getAllDishStepsController = async (req, res, next) => {
        try {
            const steps = await getAllDishSteps();
            res.status(200).json(steps);
        } catch (error) {
            next(error);
        }
    };

    // GET dish steps by dish ID
    export const getDishStepsByDishIdController = async (req, res, next) => {
        try {
            const dishId = Number(req.params.dishId);

            if (!Number.isInteger(dishId) || dishId <= 0) {
                return res.status(400).json({ error: "Invalid dish ID" });
            }

            const steps = await getDishStepsByDishId(dishId);

            res.status(200).json(steps);
        } catch (error) {
            next(error);
        }
    };

    // POST create dish step
    export const createDishStepController = async (req, res, next) => {
        try {
            const { dishId, stepNumber, instruction } = req.body || {};

            if (
                !Number.isInteger(dishId) || dishId <= 0 ||
                !Number.isInteger(stepNumber) || stepNumber <= 0 ||
                typeof instruction !== "string" || !instruction.trim()
            ) {
                return res.status(400).json({
                    error: "Valid dish ID, step number and instruction are required"
                });
            }

            const newStep = await createDishStep({
                dishId,
                stepNumber,
                instruction: instruction.trim()
            });

            res.status(201).json(newStep);
        } catch (error) {
            next(error);
        }
    };


    // PUT update dish step
    export const updateDishStepController = async (req, res, next) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    error: "Invalid dish step ID"
                });
            }

            const { dishId, stepNumber, instruction } = req.body || {};

            if (Object.keys(req.body || {}).length === 0) {
                return res.status(400).json({
                    error: "At least one field is required"
                });
            }

            if (
                ("dishId" in req.body &&
                    (!Number.isInteger(dishId) || dishId <= 0)) ||
                ("stepNumber" in req.body &&
                    (!Number.isInteger(stepNumber) || stepNumber <= 0)) ||
                ("instruction" in req.body &&
                    (typeof instruction !== "string" || !instruction.trim()))
            ) {
                return res.status(400).json({
                    error: "Invalid dish step details"
                });
            }

            const stepData = { ...req.body };

            if (stepData.instruction) {
                stepData.instruction = stepData.instruction.trim();
            }

            const updatedStep = await updateDishStep(id, stepData);

            if (!updatedStep) {
                return res.status(404).json({
                    error: "Dish step not found"
                });
            }

            res.status(200).json(updatedStep);
        } catch (error) {
            next(error);
        }
    };

    // DELETE dish step
    export const deleteDishStepController = async (req, res, next) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ error: "Invalid dish step ID" });
            }

            const deletedStep = await deleteDishStep(id);

            if (!deletedStep) {
                return res.status(404).json({ error: "Dish step not found" });
            }

            res.status(200).json({
                message: "Dish step deleted successfully",
                step: deletedStep
            });
        } catch (error) {
            next(error);
        }
    };
