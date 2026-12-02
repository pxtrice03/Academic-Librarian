import mongoose from "mongoose";
import env from "./env.js";

/**
 * Connects Mongoose to MongoDB using MONGO_URI
 */
const connectDB = async () => {
    mongoose.set("strictQuery", true); // ignores unknown fields in query filters
    const conn = await mongoose.connect(env.mongoUri, {
        serverSelectionTimeoutMS: 5000
    });
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return mongoose;
};

export default connectDB;
