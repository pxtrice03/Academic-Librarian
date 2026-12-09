import {
    Schema,
    model,
    InferSchemaType,
    HydratedDocument,
    Model
} from "mongoose";
import bcrypt from "bcryptjs";

export const ROLES = ["super_admin", "admin", "librarian", "member"] as const;
export type Role = (typeof ROLES)[number];

type UserMethods = {
    verifyPassword(plain: string): Promise<boolean>;
};

const sessionSchema = new Schema({
    tokenHash: {
        type: String,
        required: true
    },
    userAgent: { type: String },
    ip: { type: String },
    expiresAt: {
        type: Date,
        required: true
    }
},
    {
        timestamps: {
            createdAt: true,
            updatedAt: false
        }
    }
);

const userSchema = new Schema({
    establishementId: {
        type: Schema.Types.ObjectId,
        ref: "Establishment",
        index: true
    },
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        lowercase: true,
        trim: true
    },
    phone: { type: String, trim: true },
    memberNo: { type: String, trim: true }, // is the membership No of a person in a library
    passwordHash: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ROLES,
        required: true,
        default: "member"
    },
    memberType: {
        type: String,
        enum: ["student", "staff", "public"]
    },
    status: {
        type: String,
        enum: ["pending", "active", "suspended"],
        default: "pending"
    },
    membershipExpiresAt: { type: Date },
    language: {
        type: String,
        enum: ["fr", "en"],
        default: "fr"
    },
    failedLogins: {
        type: Number,
        default: 0
    },
    lockUntil: { type: Date },
    sessions: {
        type: [sessionSchema],
        default: [],
        select: false
    }
},
    { timestamps: true }
);

userSchema.index({ establishmentId: 1, email: 1 }, { unique: true, sparse: true });
userSchema.index({ establishmentId: 1, phone: 1 }, { unique: true, sparse: true });
userSchema.index({ establishmentId: 1, memberNo: 1 }, { unique: true, sparse: true });

userSchema.statics.hashPassword = (plain: string) => bcrypt.hash(plain, 12);

userSchema.methods.verifyPassword = function (plain: string) {
    return bcrypt.compare(plain, this.passwordHash);
};

export type UserDoc = HydratedDocument<InferSchemaType<typeof userSchema>, UserMethods>;

export const User = model("User", userSchema) as Model<InferSchemaType<typeof userSchema>, {}, UserMethods> & {
    hashPassword(plain: string): Promise<string>;
}