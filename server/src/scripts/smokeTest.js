import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Establishment from "../models/Establishment.js";
import User from "../models/User.js";
import Book from "../models/Book.js";
import Loan from "../models/Loan.js";

/**
 * Creates one document of each kind, prints the interesting results, then cleans up.
 * @returns {Promise<void>}
 */
const run = async () => {
    await connectDB();
    const docs = []; // everything created, to delete at the end
    try {
        const est = await Establishment.create({ name: "Lycée Bilingue de Bonabéri", type: "ecole", city: "Douala, Bonabéri", email: "contact@exemple.cm" });
        const est2 = await Establishment.create({ name: "Lycée Bilingue de Bonabéri", type: "ecole", city: "Douala", email: "autre@exemple.cm" });
        docs.push(est, est2);
        console.log("slugs:", est.slug, "|", est2.slug); // expect ...-bonaberi and ...-bonaberi-2

        const user = await User.create({ name: "Aïcha Mbarga", email: "aicha@exemple.cm", password: "motdepasse123", role: "reader", establishment: est._id });
        docs.push(user);
        const withPwd = await User.findById(user._id).select("+password"); // password is hidden by default
        console.log("hashed:", withPwd.password !== "motdepasse123", "| compare ok:", await withPwd.comparePassword("motdepasse123"));

        const book = await Book.create({ title: "Macroéconomie", author: "N. Mankiw", category: "Économie", copies: 3, available: 3, establishment: est._id });
        docs.push(book);
        const loan = await Loan.create({ reader: user._id, book: book._id, establishment: est._id, dueAt: new Date(Date.now() + 14 * 864e5) });
        docs.push(loan);
        console.log("loan JSON:", loan.toJSON()); // "id" instead of "_id"

        // invalid: more available than copies must be rejected
        await Book.create({ title: "x", author: "y", category: "z", copies: 1, available: 5, establishment: est._id }).catch((e) => console.log("rejected:", e.errors.available.message));
    } finally {
        await Promise.all(docs.map((d) => d.deleteOne())); // cleanup
        await mongoose.disconnect(); // lets the script exit
    }
};

run();
