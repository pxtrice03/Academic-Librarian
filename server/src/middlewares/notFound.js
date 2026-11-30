import ApiError from "../utils/ApiError.js";

/**
 * Catches any request that matched no route and forwards a 404 error.
 * @param {import("express").Request} req - the request
 * @param {import("express").Response} _res - unused
 * @param {import("express").NextFunction} next - forwards the error
 * @returns {void}
 */
const notFound = (req, _res, next) => {
    next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`)); // handled by errorHandler
};

export default notFound;
