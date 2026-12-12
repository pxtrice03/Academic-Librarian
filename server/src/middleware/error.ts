import { 
    Request,
    Response,
    NextFunction,
    RequestHandler
} from "express";
import { isProd } from "../config/env";

export class AppError extends Error {
    constructor(
        public status: number,
        public code: string,
        message: string
    ) {
        super(message);
    }
}

export const asyncHandler =
    (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>): RequestHandler =>
    (req, res, next) => {
        fn(req, res, next).catch(next);
    };

export function notFound(req: Request, res: Response) {
    res.status(404).json({
        code: "NOT_FOUND",
        message: `Route ${req.method} ${req.originalUrl} not found`
    });
}

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
    if(err instanceof AppError) {
        return res.status(err.status).json({
            code: err.code,
            message: err.message
        });
    }

    /* Mongo Error 11000 (duplicate key) */
    if(err?.code === 11000) {
        const field = Object.keys(err.keyPattern ?? {}).find((k) => k != "establishmentId") ?? "field";
        return res.status(409).json({
            code: "DUPLICATE",
            message: `A record with this ${field} already exists`
        });
    }

    /* Mongoose Errors: ValidationError and CastError */
    if(err?.name === "ValidationError") {
        return res.status(400).json({
            code: "VALIDATION_ERROR",
            message: err.message
        });
    }

    if(err?.name === "CastError") {
        return res.status(400).json({
            code: "INVALID_ID",
            message: "Invalid identifier"
        });
    }

    console.log(err);
    res.status(500).json({
        code: "SERVER_ERROR",
        message: isProd ? "Something went wrong" : err?.message ?? "Unknown error"
    });
}
