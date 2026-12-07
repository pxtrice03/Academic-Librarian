import mongoose from "mongoose";
import { env } from "./env";

export async function connectDB(): Promise<void> {
    mongoose.connection.on("connected", () => console.log("MongoDB Atlas connected"));
    mongoose.connection.on("error", (err) => console.error("MongoDB error", err.message));
    mongoose.connection.on("disconnected", () => console.warn("MongoDB disconnected"));

    await mongoose.connect(env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
        maxPoolSize: 10
    });
}

export async function disconnectDB(): Promise<void> {
    await mongoose.connection.close();
}
