import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

// Short-lived access token (JWT). Carries only the user id + provider.
export function signAccessToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), provider: user.provider },
    env.accessSecret,
    { expiresIn: env.accessTtl }
  );
}

export function verifyAccessToken(token) {
  return jwt.verify(token, env.accessSecret);
}

// Long-lived refresh token: a high-entropy random string. The raw value goes
// to the client in an httpOnly cookie; only its hash is stored server-side.
export function generateRefreshToken() {
  const raw = crypto.randomBytes(48).toString("hex");
  const hash = hashToken(raw);
  const expiresAt = new Date(Date.now() + env.refreshTtlDays * 24 * 60 * 60 * 1000);
  return { raw, hash, expiresAt };
}

export function hashToken(raw) {
  return crypto.createHash("sha256").update(raw).digest("hex");
}
