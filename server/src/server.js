import app from "./app.js";
import connectDB from "./config/db.js";
import env from "./config/env.js";

/**
 * Starts the server: connects to MongoDB first, then listens for requests
 */
const start = async () => {
    await connectDB();
    app.listen(env.port, () => console.log(`API running on http://localhost:${env.port}${env.apiPrefix}`));
};

start().catch((err) => {
    console.log("Startup failed: ", err.message);
    process.exit(1);
});
