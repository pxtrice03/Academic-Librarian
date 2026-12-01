import mongoose from "mongoose";
import { idField, schemaOptions } from "../utils/schemaDefaults.js";

const reservationSchema = new mongoose.Schema({
    _id: String,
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
        ref: "Establishment",
        required: true
    },
    reservedAt: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ["en_attente", "disponible", "annule"],
        default: "en_attente"
    }
},
    schemaOptions
);

reservationSchema.index({ reader: 1, status: 1 });
reservationSchema.index({ establisment: 1, status: 1 });

export default mongoose.model("Reservation", reservationSchema);
