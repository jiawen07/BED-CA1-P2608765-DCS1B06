    import express from 'express';

    import {
        getUserProfiles,
        getUserProfileByIdController,
        createUserProfileController,
        updateUserProfileController,
        deleteUserProfileController
    } from '../controllers/userProfileController.js';

    const router = express.Router();

    // GET all user profiles
    router.get('/', getUserProfiles);

    // GET user profile by ID
    router.get('/:id', getUserProfileByIdController);

    // CREATE user profile
    router.post('/', createUserProfileController);

    // UPDATE user profile
    router.put('/:id', updateUserProfileController);

    // DELETE user profile
    router.delete('/:id', deleteUserProfileController);

    export default router;
