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
    currency: 
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

const EstablishmentDoc = model("Establishment", establishmentSchema);

type Establishment = InferSchemaType<typeof establishmentSchema>;

export default Establishment;
