import jwt from "jsonwebtoken";
import env from "../config/env.js";

/**
 * Creates a signed JWT for a user
 * The payload holds only the id (sub) and the role; everything else is reloaded from the DB
 * @param {{ _id: string, role: string }}
 * @returns {string} the signed token
 */
const signToken = (user) => jwt.sign({
    sub: user._id,
    role: user.role

}, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn
});

export default signToken;
