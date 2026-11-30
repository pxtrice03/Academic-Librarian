/**
 * Sends a success response with the standard shape { success: true, ...payload }.
 * Every controller answers through this function, so the format lives in one place.
 * @param {import("express").Response} res - the response
 * @param {Record<string, unknown>} [payload] - fields added next to `success` (data, message, token...)
 * @param {number} [status] - HTTP status (default 200)
 * @returns {void}
 */
export const sendSuccess = (res, payload = {}, status = 200) => {
    res.status(status).json({ success: true, ...payload });
};

/**
 * Sends an error response with the standard shape { success: false, message }.
 * @param {import("express").Response} res - the response
 * @param {number} status - HTTP status (400, 401, 404, 500...)
 * @param {string} message - message for the client
 * @returns {void}
 */
export const sendError = (res, status, message) => {
    res.status(status).json({ success: false, message });
};
