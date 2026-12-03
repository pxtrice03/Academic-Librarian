import env from "../config/env.js";
import { sendError } from "../views/apiView.js";

/**
 * Central error handler: every error leaves the API in the same JSON shape.
 * Express recognises it as an error handler thanks to its 4 parameters.
 * @param {Error & {status?: number}} err - the thrown error
 * @param {import("express").Request} _req - unused
 * @param {import("express").Response} res - the response
 * @param {import("express").NextFunction} _next - unused but required by Express
 * @returns {void}
 */
const errorHandler = (err, _req, res, _next) => {
    if(err.code === 11000) {
        err.status = 409;
        err.message = `Already in use: ${Object.keys(err.keyValue ?? {}).join(", ")}`;
    }
    // Mongoose schema validation failed: bad input
    if(err.name === "ValidationError") {
        err.status = 400;
        err.message = Object.values(err.errors).map((e) => e.message).join(", ");
    }
    // ApiError and Express's own errors (e.g. malformed JSON body) carry a status; anything else is a server error
    const status = Number.isInteger(err.status) ? err.status : 500;
    if (status < 500) return sendError(res, status, err.message); // client error: safe to show its message
    console.error(err); // unexpected error: log it for us
    // never leak internal details to clients in production
    sendError(res, status, env.nodeEnv === "production" ? "Internal server error" : err.message);
};

export default errorHandler;
