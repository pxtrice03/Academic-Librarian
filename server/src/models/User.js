import bcrypt from "bcryptjs";
import { idField, schemaOptions } from "../utils/schemaDefaults.js";
import mongoose from "mongoose";

const SALT_ROUNDS = 12;

/** Roles of the platform: one User model, behaviour depends on the role. */
export const ROLES = ["reader", "establishment", "admin"];

const userSchema = new mongoose.Schema(
    {
        _id: idField, // UUID primary key
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true,
            minlength: 8,
            select: false
        },
        role: {
            type: String,
            enum: ROLES,
            default: "reader"
        },
        // every account except admin belongs to one establishment
        establishment: {
            type: String,
            ref: "Establishment",
            required: function () {
                return this.role !== "admin"; // regular function: `this` is the document
            },
        },
        status: {
            type: String,
            enum: ["actif", "suspendu"],
            default: "actif"
        }, // suspended accounts cannot log in
    },
    schemaOptions
);

// Hashes the password before saving, only when it was set or changed.
userSchema.pre("save", async function() {
    if (!this.isModified("password")) return;
this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
});

/**
 * Compares a plain password with the stored hash.
 * The document must be loaded with .select("+password").
 * @param {string} plain - password typed at login
 * @returns {Promise<boolean>} true if it matches
 */
userSchema.methods.comparePassword = function(plain) {
    return bcrypt.compare(plain, this.password); // never compares plain text
};

export default mongoose.model("User", userSchema);
