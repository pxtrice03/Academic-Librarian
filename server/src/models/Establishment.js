// src/models/Establishment.js
import mongoose from "mongoose"; // ODM
import { idField, schemaOptions } from "../utils/schemaDefaults.js"; // shared id and options
import slugify from "../utils/slugify.js"; // name -> URL slug

const establishmentSchema = new mongoose.Schema(
    {
        _id: idField, // UUID primary key
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 120
        }, // displayed name
        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true
        }, // URL identifier, generated below
        type: {
            type: String,
            enum: ["ecole", "universite"],
            required: true
        }, // same values as the sign-up form
        city: {
            type: String,
            required: true,
            trim: true,
            maxlength: 120
        }, // city / district
        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        }, // contact email
        status: {
            type: String,
            enum: ["en_attente", "valide", "suspendu"],
            default: "en_attente"
        }, // an admin validates new sign-ups
        // loan rules edited in the Settings page
        rules: {
            loanDays: {
                type: Number,
            default: 14,
                min: 1
            }, // loan duration
            maxBooks: {
                type: Number,
                default: 3,
                min: 1
            }, // books per reader
            reservationDays: {
                type: Number,
                default: 3,
                    min: 1
            }, // how long a reserved book is held
        },
    },
    schemaOptions
);

// Generates a unique slug when the establishment is created.
// Regular function (not arrow): Mongoose hooks need `this` to be the document.
establishmentSchema.pre("validate", async function() {
    if (!this.isNew || this.slug || !this.name) return; // only on creation, never on rename (URLs stay stable)
    const base = slugify(this.name); // "Lycée Bilingue" -> "lycee-bilingue"
    let slug = base; // first candidate
    let n = 1; // suffix counter
    // while another establishment uses this slug, try base-2, base-3...
    while (await this.constructor.exists({ slug })) {
        n += 1;
        slug = `${base}-${n}`;
    }
    this.slug = slug; // final unique slug
});

export default mongoose.model("Establishment", establishmentSchema);
