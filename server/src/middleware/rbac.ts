import { Request, Response, NextFunction } from "express";
import { Role } from "../models/User";

export function allow(...roles: Role[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        if(!req.user) {
            return res.status(401).json({
                code: "NO_USER",
                message: "Authentication required"
            });
        }
        if(!roles.includes(req.user.role)) {
            return res.status(403).json({
                code: "FORBIDDEN",
                message: "You do not have permission to perform this action"
            });
        }
        next();
    }
}
