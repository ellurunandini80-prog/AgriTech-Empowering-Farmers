import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getAdminStats } from "../controllers/adminController.js";

const router = express.Router();

router.get("/stats", protect, getAdminStats);

export default router;
