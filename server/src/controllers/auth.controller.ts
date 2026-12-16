import { Request, Response } from "express";
import { User } from "../models/User";
import { Establishment } from "../models/Establishment";
import { AppError } from "../middleware/error";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  hashToken,
  REFRESH_COOKIE,
  refreshCookieOptions,
} from "../utils/tokens";
import { env } from "../config/env";

const GENERIC = new AppError(401, "INVALID_CREDENTIALS", "Invalid credentials");

async function startSession(user: any, req: Request, res: Response) {
  const refresh = signRefreshToken({ sub: String(user._id) });
  user.sessions.push({
    tokenHash: hashToken(refresh),
    expiresAt: new Date(Date.now() + env.REFRESH_TOKEN_TTL_DAYS * 86400000),
    userAgent: req.get("user-agent") ?? "",
  });
  if (user.sessions.length > 5) user.sessions.splice(0, user.sessions.length - 5);
  await user.save();

  res.cookie(REFRESH_COOKIE, refresh, refreshCookieOptions);
  return signAccessToken({
    sub: String(user._id),
    role: user.role,
    establishmentId: String(user.establishmentId),
  });
}

function publicUser(user: any) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    establishmentId: String(user.establishmentId),
  };
}

export async function login(req: Request, res: Response) {
  const { identifier, password, establishmentSlug } = req.body;

  const est = await Establishment.findOne({ slug: establishmentSlug, isActive: true });
  if (!est) throw GENERIC;

  const user = await User.findOne({
    establishmentId: est._id,
    email: String(identifier).toLowerCase(),
  }).select("+passwordHash");
  if (!user || !user.active) throw GENERIC;

  const ok = await user.verifyPassword(password);
  if (!ok) throw GENERIC;

  const accessToken = await startSession(user, req, res);
  res.json({ accessToken, user: publicUser(user) });
}

export async function refresh(req: Request, res: Response) {
  const token = req.cookies?.[REFRESH_COOKIE];
  if (!token) throw new AppError(401, "NO_REFRESH_TOKEN", "Not signed in");

  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);
    throw new AppError(401, "INVALID_REFRESH_TOKEN", "Session expired");
  }

  const user = await User.findById(payload.sub);
  if (!user || !user.active) throw new AppError(401, "INVALID_REFRESH_TOKEN", "Session expired");

  const hash = hashToken(token);
  const idx = user.sessions.findIndex((s: any) => s.tokenHash === hash && s.expiresAt > new Date());

  if (idx === -1) {
    user.sessions.splice(0, user.sessions.length);
    await user.save();
    res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);
    throw new AppError(401, "REFRESH_REUSED", "Session expired, please sign in again");
  }

  user.sessions.splice(idx, 1);
  const accessToken = await startSession(user, req, res);
  res.json({ accessToken, user: publicUser(user) });
}

export async function logout(req: Request, res: Response) {
  const token = req.cookies?.[REFRESH_COOKIE];
  if (token) {
    const hash = hashToken(token);
    await User.updateOne({ "sessions.tokenHash": hash }, { $pull: { sessions: { tokenHash: hash } } });
  }
  res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);
  res.status(204).end();
}

export async function me(req: Request, res: Response) {
  const user = await User.findOne({ _id: req.user!.id, establishmentId: req.user!.establishmentId });
  if (!user || !user.active) throw new AppError(401, "UNAUTHORIZED", "Not signed in");
  res.json({ user: publicUser(user) });
}
