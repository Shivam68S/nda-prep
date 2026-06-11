import { isProd, env } from "../config/env.js";

export const REFRESH_COOKIE = "lumina_rt";

// The refresh cookie is scoped to /api/auth so it is only ever sent to the
// refresh/logout endpoints, never to other API calls.
//
// SameSite in production is "none" because the frontend (e.g. Vercel) and the
// API (e.g. Render) live on DIFFERENT sites, and the browser only sends the
// refresh cookie on those cross-site requests when SameSite=None. "None"
// REQUIRES Secure (HTTPS), which production always is. If you later host both
// behind one registrable domain (api.example.com + app.example.com) set
// COOKIE_DOMAIN=.example.com and you can tighten this back to "lax"/"strict".
function baseOptions() {
  return {
    httpOnly: true,
    secure: isProd, // HTTPS-only in production
    sameSite: isProd ? "none" : "lax",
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
