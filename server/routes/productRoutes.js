import express from "express";

import {
  addProduct,
  getMyProducts,
  getAllProducts,
  updateProductImage,
} from "../controllers/productController.js";

import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Add product
router.post("/", protect, upload.single("image"), addProduct);

// Get all marketplace products
router.get("/", getAllProducts);

// Get logged-in farmer's products
router.get("/my-products", protect, getMyProducts);

// Update product image
router.patch(
  "/:id/image",
  protect,
  upload.single("image"),
  updateProductImage
);

export default router;
