import express from "express";

import {
  addLand,
  getAllLand,
  getMyLand,
} from "../controllers/landController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: View all available land
router.get("/", getAllLand);

// Protected: View my land listings
router.get("/my-land", protect, getMyLand);

// Protected: Add a land listing
router.post("/", protect, addLand);

export default router;
