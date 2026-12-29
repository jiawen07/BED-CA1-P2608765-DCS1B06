  import {
    findUserById,
    insertUser,
    updateUserById,
    deleteUserById,
    findUsersByUsername
  } from "../models/userModel.js";

  // GET /users/:id
  export async function getUserById(req, res, next) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          error: "Invalid user ID"
        });
      }

      const user = await findUserById(id);

      if (!user) {
        return res.status(404).json({
          error: "User not found"
        });
      }

      return res.status(200).json(user);

    } catch (error) {
      next(error);
    }
  }

  // POST /users
  export async function createUser(req, res, next) {
    try {
      const { username, email } = req.body || {};

      if (
        typeof username !== "string" ||
        typeof email !== "string" ||
        !username.trim() ||
        !email.trim()
      ) {
        return res.status(400).json({
          error: "Username and email are required"
        });
      }

      const newUser = await insertUser({
        username: username.trim(),
        email: email.trim()
      });

      return res.status(201).json(newUser);

    } catch (error) {
      if (error.message?.includes("UNIQUE constraint failed")) {
        return res.status(409).json({
          error: "Username or email already exists"
        });
      }

      next(error);
    }
  }

  // PUT /users/:id
  export async function updateUser(req, res, next) {
    try {
      const id = Number(req.params.id);
      const userData = req.body || {};

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          error: "Invalid user ID"
        });
      }

      const allowedFields = ["username", "email"];

      const invalidFields = Object.keys(userData).filter(
        field => !allowedFields.includes(field)
      );

      if (Object.keys(userData).length === 0 || invalidFields.length > 0) {
        return res.status(400).json({
          error: "Only username and email can be updated"
        });
      }

      const updatedUser = await updateUserById(id, userData);

      if (!updatedUser) {
        return res.status(404).json({
          error: "User not found"
        });
      }

      return res.status(200).json(updatedUser);

    } catch (error) {
      if (error.message?.includes("UNIQUE constraint failed")) {
        return res.status(409).json({
          error: "Username already exists"
        });
      }

      next(error);
    }
  }

  // DELETE /users/:id
  export async function deleteUser(req, res, next) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          error: "Invalid user ID"
        });
      }

      const deletedUser = await deleteUserById(id);

      if (!deletedUser) {
        return res.status(404).json({
          error: "User not found"
        });
      }

      return res.status(200).json({
        message: "User deleted successfully",
        user: deletedUser
      });

    } catch (error) {
      next(error);
    }
  }


  // GET /users?username=alice
  export async function getUsersByUsername(req, res, next) {
    try {
      const { username } = req.query;

      if (typeof username !== "string" || !username.trim()) {
        return res.status(400).json({
          error: "Username query parameter is required"
        });
      }

      const usersFound = await findUsersByUsername(username.trim());

      return res.status(200).json(usersFound);

    } catch (error) {
      next(error);
    }
  }
