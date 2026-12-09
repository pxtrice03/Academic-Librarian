import jwt, { SignOptions } from "jsonwebtoken";
import crypto from "crypto";
import { CookieOptions } from "express";
import { env, isProd } from "../config/env";
import { Role } from "../models/User";

export interface AccessPayload {
    sub: string;
    role: Role;
    eid: string | null;
};

export interface RefreshPayload {
    sub: string;
    eid: string;
    jti: string;
};

export function signAccessToken(payload: AccessPayload): string {
    return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
        expiresIn: env.ACCESS_TOKEN_TTL as SignOptions["expiresIn"]
    });
}

export function verifyAccessToken(token: string): AccessPayload {
    return jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessPayload;
}

export function signRefreshToken(sub: string, eid: string | null): string {
    const jti = crypto.randomUUID();
    return jwt.sign({ sub, eid, jti }, env.JWT_REFRESH_SECRET, {
        expiresIn: `${env.REFRESH_TOKEN_TTL_DAYS}d` as SignOptions["expiresIn"]
    });
}

export function verifyRefreshToken(token: string): RefreshPayload {
    return jwt.verify(token, env.JWT_REFRESH_SECRET) as RefreshPayload;
}

export const REFRESH_COOKIE = "refresh_token";

export const refreshCookieOptions: CookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/api/auth",
    maxAge: env.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000
};
