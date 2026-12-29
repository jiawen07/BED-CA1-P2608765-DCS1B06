    import {
        getAllRewards,
        getRewardsByUserId,
        createReward,
        deleteReward
    } from "../models/rewardModel.js";

    // GET all rewards
    export const getAllRewardsController = async (req, res, next) => {
        try {
            const rewards = await getAllRewards();
            res.status(200).json(rewards);
        } catch (error) {
            next(error);
        }
    };

    // GET rewards by user ID
    export const getRewardsByUserIdController = async (req, res, next) => {
        try {
            const userId = Number(req.params.userId);

            if (!Number.isInteger(userId) || userId <= 0) {
                return res.status(400).json({
                    error: "Invalid user ID"
                });
            }

            const rewards = await getRewardsByUserId(userId);

            res.status(200).json(rewards);

        } catch (error) {
            next(error);
        }
    };

    // POST create reward
    export const createRewardController = async (req, res, next) => {
        try {
            const { userId, rewardType, amount } = req.body || {};

            if (!Number.isInteger(userId) || userId <= 0) {
                return res.status(400).json({
                    error: "Invalid user ID"
                });
            }

            if (typeof rewardType !== "string" || !rewardType.trim()) {
                return res.status(400).json({
                    error: "Valid reward type is required"
                });
            }

            if (!Number.isFinite(amount) || amount <= 0) {
                return res.status(400).json({
                    error: "Valid reward amount is required"
                });
            }

            const newReward = await createReward({
                userId,
                rewardType: rewardType.trim(),
                amount
            });

            res.status(201).json(newReward);

        } catch (error) {
            next(error);
        }
    };

    // DELETE reward
    export const deleteRewardController = async (req, res, next) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    error: "Invalid reward ID"
                });
            }

            const deletedReward = await deleteReward(id);

            if (!deletedReward) {
                return res.status(404).json({
                    error: "Reward not found"
                });
            }

            res.status(200).json({
                message: "Reward deleted successfully",
                reward: deletedReward
            });

        } catch (error) {
            next(error);
        }
    };
