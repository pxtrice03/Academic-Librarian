import { Schema, model, InferSchemaType } from "mongoose";

const establishmentSchema = new Schema({
    name: { type: String, required: true, trim: true },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/
    },
    city: {
        type: String,
        default: "Douala",
        trim: true
    },
    // description: { type: String, required: true, trim: true },
    type: {
        type: String,
        required: true,
        enum: ["university", "school", "municipal", "private"],
        default: "university"
    },
    // website: { type: String, trim: true },
    logoUrl: { type: String, required: true },
    defaultLanguage: {
        type: String,
        enum: ["en", "fr"],
        default: "fr"
    },
    currency: {
        type: String,
        default: "XAF"
    },
    active: { type: Boolean, default: true },
},
    { timestamps: true }
);

export type EstablishementDoc = InferSchemaType<typeof establishmentSchema>;
export const Establishement = model("Establishment", establishmentSchema);
