import ApiError from "../utils/ApiError.js";

/**
 * Restricts a route to some roles. Must come after protect.
 * @param {...string} roles - allowed roles, e.g. restrictTo("admin")
 * @returns {import("express").RequestHandler} the middleware
 */
const restrictTo = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) throw new ApiError(403, "You do not have permission to do this");
  next();
};

export default restrictTo;