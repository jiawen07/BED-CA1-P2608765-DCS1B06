    import express from "express";

    import {
        getAllOrdersController,
        getOrderByIdController,
        getOrdersByUserIdController,
        createOrderController,
        updateOrderController,
        deleteOrderController
    } from "../controllers/orderController.js";

    const router = express.Router();

    // GET all orders
    router.get("/", getAllOrdersController);

    // GET orders by user ID
    router.get("/user/:userId", getOrdersByUserIdController);

    // GET order by ID
    router.get("/:id", getOrderByIdController);

    // POST create order
    router.post("/", createOrderController);

    // PUT update order
    router.put("/:id", updateOrderController);

    // DELETE order
    router.delete("/:id", deleteOrderController);

    export default router;
