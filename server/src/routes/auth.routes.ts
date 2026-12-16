import { Router } from "express";
import { z } from "zod";
import {
    login,
    refresh,
    logout,
    me
} from "../controllers/auth.controller";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import { authLimiter } from "../middleware/rateLimiter";
import { asyncHandler } from "../middleware/error";

const loginSchema = z.object({
    identifier: z.string().trim().min(3).max(234),
    password: z.string().min(1).max(128),
    establishmentSlug: z.string().trim().toLowerCase().regex(/^[a-z0-9-]{2,40}$/)
});

const router = Router();

router.post("/login", authLimiter, validate(loginSchema), asyncHandler(login));
router.post("/refresh", authLimiter, asyncHandler(refresh));
router.post("/logout", asyncHandler(logout));
router.get("/me", requireAuth, asyncHandler(me));
