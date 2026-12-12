import { Schema, model, InferSchemaType } from "mongoose";

const establishmentSchema = new Schema({
    name: { type: String, required: true, trim: true },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^[a-z0-9-]{2,40}$/
    },
    city: { type: String, trim: true, default: "Douala" },
    // description: { type: String, required: true, trim: true },
    type: {
        type: String,
        required: true,
        enum: ["university", "school", "municipal", "private"],
        default: "university"
    },
    // website: { type: String, trim: true },
    logoUrl: { type: String, required: true },
    defaultLanguage: { type: String, enum: ["en", "fr"], default: "fr" },
    currency: { type: String, enum: ["XAF"], default: "XAF" },
    settings: {
        loanPeriodDays: { type: Number, min: 1, default: 14 },
        maxLoansPerMember: { type: Number, min: 1, default: 3 },
        finePerDayXAF: { type: Number, min: 0, default: 100 }
    },
    active: { type: Boolean, default: true },
},
    { timestamps: true }
);

export type EstablishementAttrs = InferSchemaType<typeof establishmentSchema>;
export const Establishement = model("Establishment", establishmentSchema);
