import mongoose from "mongoose";
import { idField, schemaOptions } from "../utils/schemaDefaults.js";

const bookSchema = new mongoose.Schema({
    _id: idField,
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 200
    },
    author: {
        type: String,
        required: true,
        trim: true,
        maxlength: 120
    },
    category: {
        type: String,
        required: true,
        trim: true,
        maxlength: 60
    },
    copies: {
        type: Number,
        required: true,
        min: 1
    },
    // copies on the shelf : never negative, never above the total
    available: {
        type: Number,
        required: true,
        min: 0,
        validate: {
            validator: function(value) {
                return value <= this.copies;
            },
            message: "available cannot exceed copies"
        }
    },
    establishment: {
        type: String,
        ref: "Establishment",
        required: true
    },
    schemaOptions
});

bookSchema.index({ establishment: 1, category: 1 }); // catalog filtered by category
bookSchema.index({ title: "text", author: "text" }); // text search on title and author

export default mongoose.model("Book", bookSchema);
