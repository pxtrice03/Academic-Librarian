import mongoose from "mongoose";
import env from "../config/env.js";
import connectDB from "../config/db.js";
import User from "../models/User.js";

/**
 * Creates the first admin from ADMIN_* variables. Safe to run twice.
 * @returns {Promise<void>}
 */
const seedAdmin = async () => {
  const { name, email, password } = env.admin;
  if (!email || !password) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env"); // both required
  await connectDB();
  try {
    if (await User.exists({ email })) return console.log("Admin already exists, nothing to do"); // idempotent
    await User.create({
        name,
        email,
        password,
        role: "admin"
    }); // hashed by the model hook
    console.log(`Admin created: ${email}`);
  } finally {
    await mongoose.disconnect(); // lets the script exit
  }
};

seedAdmin().catch((err) => {
  console.error(err.message);
  process.exit(1);
});