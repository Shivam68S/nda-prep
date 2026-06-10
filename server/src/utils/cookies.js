import { isProd, env } from "../config/env.js";

export const REFRESH_COOKIE = "lumina_rt";

// The refresh cookie is scoped to /api/auth so it is only ever sent to the
// refresh/logout endpoints, never to other API calls.
function baseOptions() {
  return {
    httpOnly: true,
    secure: isProd, // HTTPS-only in production
    sameSite: isProd ? "strict" : "lax",
    domain: env.cookieDomain,
    path: "/api/auth",
  };
}

export function setRefreshCookie(res, raw, expiresAt) {
  res.cookie(REFRESH_COOKIE, raw, { ...baseOptions(), expires: expiresAt });
}

export function clearRefreshCookie(res) {
  res.clearCookie(REFRESH_COOKIE, baseOptions());
}
