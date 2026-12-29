    import express from "express";

    import {
        getAllDishStepsController,
        getDishStepsByDishIdController,
        createDishStepController,
        updateDishStepController,
        deleteDishStepController
    } from "../controllers/dishStepController.js";

    const router = express.Router();

    // GET all dish steps
    router.get("/", getAllDishStepsController);

    // GET dish steps by dish ID
    router.get("/dish/:dishId", getDishStepsByDishIdController);

    // POST create dish step
    router.post("/", createDishStepController);

    // PUT update dish step
    router.put("/:id", updateDishStepController);

    // DELETE dish step
    router.delete("/:id", deleteDishStepController);

    export default router;
