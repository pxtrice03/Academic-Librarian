import rateLimit from "express-rate-limit";

const handler = (message: string) => (_req: any, res: any) => res.status(429).json({
    code: "RATE_LIMTED",
    message: message
});

export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: true,
    handler: handler("Too many requests, please try again later")
});

export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    handler: handler("Too many attemps, please try again in 15 minutes")
});
