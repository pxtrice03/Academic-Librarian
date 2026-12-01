import mongoose from "mongoose";
import { idField, schemaOptions } from "../utils/schemaDefaults.js";

const loanSchema = new mongoose.Schema({
    _id: idField,
    reader: {
        type: String,
        ref: "User",
        required: true
    },
    book: {
        type: String,
        ref: "Book",
        required: true
    },
    establishment: {
        type: String,
        ref: "Etablishment",
        required: true
    },
    borrowedAt: {
        type: String,
        default: Date.now
    },
    dueAt: {
        type: Date,
        required: true
    }, // expected return date
    returnedAt: {
        type: Date
    }, // set when the book comes back
    status: {
        type: String,
        enum: ["en_cours", "en_retard", "rendu"],
        default: "en_cours"
    },
},
    schemaOptions
);

loanSchema.index({ reader: 1, status: 1 });
loanSchema.index({ establishment: 1, status: 1 });

export default mongoose.model("Loan", loanSchema)
