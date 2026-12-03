import { Router } from "express";
import { getHealth } from "../controllers/healthController.js";
import authRoutes from "./authRoutes.js";

const router = Router();

// /api/auth/
router.use("/auth", authRoutes);

// GET /api/health
router.get("/health", getHealth);

export default router;
