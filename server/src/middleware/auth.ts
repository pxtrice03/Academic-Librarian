import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { verifyAccessToken } from "../utils/tokens";
import { Role } from "../models/User";

export interface AuthUser {
    id: string;
    role: Role;
    establishmentId: string | null;
};

declare global {
    namespace Express {
        interface Request {
            user?: AuthUser;
        }
    }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const header = req.headers.authorization;

    if(!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            code: "NO_TOKEN",
            message: "Authentication required"
        });
    }

    try {
        const payload = verifyAccessToken(header.slice(7));

        if(payload.role !== "super_admin" && !payload.eid) {
            return res.status(403).json({
                code: "NO_TENANT",
                message: "No establishment on this account"
            });
        }

        req.user = {
            id: payload.sub,
            role: payload.role,
            establishmentId: payload.eid
        };
        next();
    } catch(err) {
        const expired = err instanceof jwt.TokenExpiredError;
        return res.status(401).json({
            code: expired ? "TOKEN_EXPIRED" : "INVALID_TOKEN",
            message: expired ? "Access token expired" : "Invalid token"
        });
    }
}