import mongoose from "mongoose"; // to read the DB connection state
import { sendSuccess } from "../views/apiView.js"; // response view

// Human-readable names of Mongoose connection states (index = readyState)
const dbStates = ["disconnected", "connected", "connecting", "disconnecting"];

/**
 * GET /api/health: reports that the API is up and whether the database is connected.
 * @param {import("express").Request} _req - unused
 * @param {import("express").Response} res - the response
 * @returns {void}
 */
export const getHealth = (_req, res) => {
    sendSuccess(res, {
        success: true,
        status: "ok",
        uptime: Math.round(process.uptime()), // seconds since the server started
        database: dbStates[mongoose.connection.readyState], // current DB state
    });
};
