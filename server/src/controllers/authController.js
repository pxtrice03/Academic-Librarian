import Establishment from "../models/Establishment.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import signToken from "../utils/signToken.js";
import assertActiveAccount from "../utils/assertActiveAccount.js";

/**
 * Sends the standard authentication response: token + user with its establishment.
 * @param {import("express").Response} res - the response
 * @param {number} status - HTTP status (200 or 201)
 * @param {import("mongoose").Document} user - the authenticated user
 * @returns {Promise<void>}
 */
const sendAuth = async (res, status, user) => {
  await user.populate("establishment", "name slug status"); // client needs the slug to build /e/:slug
  res.status(status).json({ success: true, token: signToken(user), user }); // password is stripped by toJSON
};

/**
 * POST /api/auth/register-establishment
 * Creates the establishment (pending validation) and its account. No token: an admin must validate first.
 * @param {import("express").Request} req - body validated by Joi
 * @param {import("express").Response} res - the response
 * @returns {Promise<void>}
 */
export const registerEstablishment = async (req, res) => {
  const { name, type, city, email, password } = req.body;
  if (await User.exists({ email })) throw new ApiError(409, "Email already in use"); // friendly early check

  const establishment = await Establishment.create({ name, type, city, email }); // status defaults to en_attente
  try {
    // the account carries the establishment's name: the sign-up form has no separate person name
    await User.create({
        name,
        email,
        password,
        role: "establishment",
        establishment: establishment._id
    });
  } catch (err) {
    await establishment.deleteOne(); // manual rollback: no transactions without a replica set
    throw err; // handled by errorHandler
  }

  res.status(201).json({
    success: true,
    message: "Establishment registered. An administrator must validate it before you can log in.",
    establishment, // includes the generated slug
  });
};

/**
 * POST /api/auth/register
 * Creates a reader account in a validated establishment and logs the reader in.
 * @param {import("express").Request} req - body validated by Joi
 * @param {import("express").Response} res - the response
 * @returns {Promise<void>}
 */
export const registerReader = async (req, res) => {
  const { name, email, password, establishment: slug } = req.body;
  const establishment = await Establishment.findOne({ slug, status: "valide" }); // validated ones only
  if (!establishment) throw new ApiError(404, "Establishment not found or not yet validated");
  if (await User.exists({ email })) throw new ApiError(409, "Email already in use");

  const user = await User.create({
    name,
    email,
    password,
    role: "reader",
    establishment: establishment._id
  });
  await sendAuth(res, 201, user);
};

/**
 * POST /api/auth/login
 * @param {import("express").Request} req - body validated by Joi
 * @param {import("express").Response} res - the response
 * @returns {Promise<void>}
 */
export const login = async (req, res) => {
  const { email, password } = req.body;
  // the password hash is excluded by default: ask for it explicitly
  const user = await User.findOne({ email }).select("+password").populate("establishment", "name slug status");
  // same message whether the email is unknown or the password wrong
  if (!user || !(await user.comparePassword(password))) throw new ApiError(401, "Invalid email or password");
  assertActiveAccount(user); // suspended or not yet validated -> 403
  await sendAuth(res, 200, user);
};

/**
 * GET /api/auth/me
 * Returns the logged-in user (set by protect).
 * @param {import("express").Request} req - req.user is set
 * @param {import("express").Response} res - the response
 * @returns {void}
 */
export const me = (req, res) => {
  res.json({ success: true, user: req.user });
};
