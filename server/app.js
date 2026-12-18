import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Import API routes
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import landRoutes from "./routes/landRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

// Import error handlers
import {
  notFound,
  errorHandler,
} from "./middleware/errorMiddleware.js";

const app = express();

// Resolve paths for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Standard middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Welcome API route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to the AgriTech API!",
  });
});

// Mount API routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/land", landRoutes);
app.use("/api/admin", adminRoutes);

// Error handling middlewares
app.use(notFound);
app.use(errorHandler);

export default app;
