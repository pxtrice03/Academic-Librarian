// src/middlewares/protect.js
import jwt from "jsonwebtoken";
import env from "../config/env.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import assertActiveAccount from "../utils/assertActiveAccount.js";

/**
 * Protects a route: requires a valid "Authorization: Bearer <token>" header
 * and attaches the fresh user to req.user.
 * @param {import("express").Request} req - the request
 * @param {import("express").Response} _res - unused
 * @param {import("express").NextFunction} next - continues to the route
 * @returns {Promise<void>}
 */
const protect = async (req, _res, next) => {
  const [scheme, token] = (req.headers.authorization ?? "").split(" "); // "Bearer xxx" -> ["Bearer", "xxx"]
  if (scheme !== "Bearer" || !token) throw new ApiError(401, "Authentication required");

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret); // checks signature and expiry
  } catch {
    throw new ApiError(401, "Invalid or expired token");
  }

  // reloaded on every request: a suspension takes effect immediately
  const user = await User.findById(payload.sub).populate("establishment", "name slug status");
  if (!user) throw new ApiError(401, "Account no longer exists");
  assertActiveAccount(user); // suspended account or establishment -> 403

  req.user = user; // available to controllers
  next();
};

export default protect;