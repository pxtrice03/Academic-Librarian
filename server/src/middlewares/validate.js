import ApiError from "../utils/ApiError.js";

/**
 * Builds a middleware that validates req.body against a Joi schema.
 * stripUnknown removes unexpected fields, so a client can never send "role" or "status".
 * @param {import("joi").ObjectSchema} schema - the schema to apply
 * @returns {import("express").RequestHandler} the middleware
 */
const validate = (schema) => (req, _res, next) => {
    // abortEarly:false reports every problem at once
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) return next(new ApiError(400, error.details.map((d) => d.message).join(", "))); // 400 with all messages
    req.body = value; // replace with the cleaned and normalised body
    next();
};

export default validate;
