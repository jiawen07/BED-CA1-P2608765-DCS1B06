    import { Router } from "express";
    import {
    getAllUsers,
    getUserById,
    getUsersByUsername,
    createUser,
    updateUser,
    deleteUser
    } from "../controllers/userController.js";

    const router = Router();

    // GET /users - Retrieve all users
    router.get("/", getAllUsers);

    // GET /users?username=alice - Search by username
    router.get("/search", getUsersByUsername);

    // GET /users/:id - Retrieve user by ID
    router.get("/:id", getUserById);

    // POST /users - Create user
    router.post("/", createUser);

    // PUT /users/:id - Update username
    router.put("/:id", updateUser);

    // DELETE /users/:id - Delete user
    router.delete("/:id", deleteUser);

    export default router;
