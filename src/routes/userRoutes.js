    import { Router } from "express";
    import {
    getUserById,
    getUsersByUsername,
    createUser,
    updateUser,
    deleteUser
    } from "../controllers/userController.js";

    const router = Router();

    // GET /users/:id - Retrieve user
    router.get("/", getUsersByUsername);
    router.get("/:id", getUserById);

    // POST /users - Create user
    router.post("/", createUser);

    // PUT /users/:id - Update username
    router.put("/:id", updateUser);

    // DELETE /users/:id - Delete user
    router.delete("/:id", deleteUser);

    export default router;
