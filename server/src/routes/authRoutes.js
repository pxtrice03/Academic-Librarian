import { Router } from "express";
import validate from "../middlewares/validate.js";
import protect from "../middlewares/protect.js";
import authLimiter from "../middlewares/rateLimiter.js";
import { registerEstablishmentSchema, registerReaderSchema, loginSchema } from "../validations/authValidation.js";
import { registerEstablishment, registerReader, login, me } from "../controllers/authController.js";

const router = Router();

// order: rate limit, then validation, then controller
router.post("/register-establishment", authLimiter, validate(registerEstablishmentSchema), registerEstablishment);
router.post("/register", authLimiter, validate(registerReaderSchema), registerReader);
router.post("/login", authLimiter, validate(loginSchema), login);
router.get("/me", protect, me); // requires a token

export default router;
