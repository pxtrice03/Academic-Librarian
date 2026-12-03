import rateLimit from "express-rate-limit"; // request throttling
import env from "../config/env.js";

/** Limits sign-up and login attempts per IP, against brute-force attacks. */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15-minute window
  limit: env.nodeEnv === "development" ? 200 : 20, // generous in dev, strict in production
  standardHeaders: "draft-7", // exposes RateLimit headers
  legacyHeaders: false, // no X-RateLimit-* headers
  message: {
    success: false,
    message: "Too many attempts, please try again later"
  }, // same JSON shape as other errors
});

export default authLimiter;