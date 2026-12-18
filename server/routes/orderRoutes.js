import express from "express";

import {
  createOrder,
  getMyOrders,
  getFarmerOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Middleware: allow only customers to place orders
const customerOnly = (req, res, next) => {
  if (req.user?.role !== "customer") {
    return res.status(403).json({
      success: false,
      message: "Only customers can place orders.",
    });
  }

  next();
};

// Create order - customers only
router.post("/", protect, customerOnly, createOrder);

// Customer order history
router.get("/my-orders", protect, getMyOrders);

// Farmer order management
router.get("/farmer-orders", protect, getFarmerOrders);

// Update order status
router.patch("/:id/status", protect, updateOrderStatus);

export default router;
