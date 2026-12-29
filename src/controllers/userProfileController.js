    import {
        getAllUserProfiles,
        getUserProfileById,
        createUserProfile,
        updateUserProfile,
        deleteUserProfile
    } from '../models/userProfileModel.js';

    // GET all user profiles
    export const getUserProfiles = async (req, res) => {
        try {
            const profiles = await getAllUserProfiles();
            res.status(200).json(profiles);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    // GET user profile by ID
    export const getUserProfileByIdController = async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    error: 'Invalid user profile ID'
                });
            }

            const profile = await getUserProfileById(id);

            if (!profile) {
                return res.status(404).json({ error: 'User profile not found' });
            }

            res.status(200).json(profile);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    // CREATE user profile
    export const createUserProfileController = async (req, res) => {
        try {
            const { userId } = req.body || {};

            if (!Number.isInteger(userId) || userId <= 0) {
                return res.status(400).json({
                    error: 'A valid user ID is required'
                });
            }

            const profile = await createUserProfile(req.body);
            res.status(201).json(profile);

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    // UPDATE user profile
    export const updateUserProfileController = async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    error: 'Invalid user profile ID'
                });
            }
            
            if (!req.body || Object.keys(req.body).length === 0) {
                return res.status(400).json({
                    error: 'At least one field is required'
                });
            }
            const profile = await updateUserProfile(id, req.body);

            if (!profile) {
                return res.status(404).json({
                    error: 'User profile not found'
                });
            }

            res.status(200).json(profile);

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    // DELETE user profile
    export const deleteUserProfileController = async (req, res) => {
        try {
            const id = Number(req.params.id);
            if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'Invalid user profile ID'
            });
        }
            const profile = await deleteUserProfile(id);

            if (!profile) {
                return res.status(404).json({ error: 'User profile not found' });
            }

            res.status(200).json({
                message: 'User profile deleted successfully',
                profile
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };
