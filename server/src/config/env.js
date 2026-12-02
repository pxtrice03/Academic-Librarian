import "dotenv/config";
import { z } from "zod";

/**
 * Schema of the environment variables
 * It validates process.env, then renames the keys to camelCase in its output
 */
const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    PORT: z.coerce.number().int().min(1).max(65535).default(5000),
    MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\//, "must start with mongodb:// or mongodb+srv://"),
    CLIENT_URL: z.url().default("http://localhost:5273"),
    API_PREFIX: z.string().regex(/^\/[a-z0-9]+$/, "must loof at /api").default("/api")
}).transform((env) => ({
    nodeEnv: env.NODE_ENV,
    port: env.PORT,
    mongoUri: env.MONGODB_URI,
    clientUrl: env.CLIENT_URL,
    apiPrefix: env.API_PREFIX
}));

/**
 * Validates process.env and returns the config object
 * Stops the app at starup if variable is missing or invalid
 * @returns the validated config
 */
const loadEnv = () => {
    const result = envSchema.safeParse(process.env); // never throws : returns { success, data | error }
    if(!result.success) {
        const details = result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ");
        throw new Error(`Invalid enviroment: ${details}`);
    }
    return result.data;
};

export default loadEnv();
