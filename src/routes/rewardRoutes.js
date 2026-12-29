    import express from "express";

    import {
        getAllRewardsController,
        getRewardsByUserIdController,
        createRewardController,
        deleteRewardController
    } from "../controllers/rewardController.js";

    const router = express.Router();

    // GET all rewards
    router.get("/", getAllRewardsController);

    // GET rewards by user ID
    router.get("/user/:userId", getRewardsByUserIdController);

    // POST create reward
    router.post("/", createRewardController);

    // DELETE reward
    router.delete("/:id", deleteRewardController);

    export default router;
