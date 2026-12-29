    import {
        getAllOrders,
        getOrderById,
        getOrdersByUserId,
        createOrder,
        updateOrder,
        deleteOrder
    } from "../models/orderModel.js";

    // GET all orders
    export const getAllOrdersController = async (req, res, next) => {
        try {
            const orders = await getAllOrders();
            res.status(200).json(orders);
        } catch (error) {
            next(error);
        }
    };

    // GET order by ID
    export const getOrderByIdController = async (req, res, next) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ error: "Invalid order ID" });
            }

            const order = await getOrderById(id);

            if (!order) {
                return res.status(404).json({ error: "Order not found" });
            }

            res.status(200).json(order);
        } catch (error) {
            next(error);
        }
    };

    // GET orders by user ID
    export const getOrdersByUserIdController = async (req, res, next) => {
        try {
            const userId = Number(req.params.userId);

            if (!Number.isInteger(userId) || userId <= 0) {
                return res.status(400).json({ error: "Invalid user ID" });
            }

            const orders = await getOrdersByUserId(userId);

            res.status(200).json(orders);
        } catch (error) {
            next(error);
        }
    };

    // POST create order
    export const createOrderController = async (req, res, next) => {
        try {
            const { userId, dishId } = req.body || {};

            if (
                !Number.isInteger(userId) || userId <= 0 ||
                !Number.isInteger(dishId) || dishId <= 0
            ) {
                return res.status(400).json({
                    error: "Valid user ID and dish ID are required"
                });
            }

            const newOrder = await createOrder({
                userId,
                dishId
            });

            res.status(201).json(newOrder);
        } catch (error) {
            next(error);
        }
    };

    // PUT update order
    export const updateOrderController = async (req, res, next) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ error: "Invalid order ID" });
            }

            const allowedFields = ["status", "currentStep"];

            const invalidFields = Object.keys(req.body || {}).filter(
                field => !allowedFields.includes(field)
            );

            if (
                !req.body ||
                Object.keys(req.body).length === 0 ||
                invalidFields.length > 0
            ) {
                return res.status(400).json({
                    error: "Only status and currentStep can be updated"
                });
            }

            if (
                ("status" in req.body &&
                    (typeof req.body.status !== "string" || !req.body.status.trim())) ||
                ("currentStep" in req.body &&
                    (!Number.isInteger(req.body.currentStep) || req.body.currentStep < 0))
            ) {
                return res.status(400).json({
                    error: "Invalid order details"
                });
            }

            const orderData = { ...req.body };

            if (orderData.status) {
                orderData.status = orderData.status.trim();
            }

            const updatedOrder = await updateOrder(id, orderData);

            if (!updatedOrder) {
                return res.status(404).json({ error: "Order not found" });
            }

            res.status(200).json(updatedOrder);
        } catch (error) {
            next(error);
        }
    };

    // DELETE order
    export const deleteOrderController = async (req, res, next) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ error: "Invalid order ID" });
            }

            const deletedOrder = await deleteOrder(id);

            if (!deletedOrder) {
                return res.status(404).json({ error: "Order not found" });
            }

            res.status(200).json({
                message: "Order deleted successfully",
                order: deletedOrder
            });
        } catch (error) {
            next(error);
        }
    };