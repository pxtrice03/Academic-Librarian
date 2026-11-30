// src/utils/schemaDefaults.js
import { v4 as uuidv4 } from "uuid"; // random unique ids

/** Primary key: a UUID string instead of Mongo's default ObjectId. */
export const idField = { type: String, default: () => uuidv4() }; // arrow wrapper: Mongoose would pass the document as an argument otherwise

/** Options shared by every schema. */
export const schemaOptions = {
    timestamps: true, // adds createdAt and updatedAt
    versionKey: false, // removes the __v field
    toJSON: {
        // the client receives "id" (as in our front-end types), never "_id" or the password
        transform: (_doc, ret) => {
            ret.id = ret._id; // public id
            delete ret._id; // hides the internal name
            delete ret.password; // defensive: never serialized
            return ret;
        },
    },
};
