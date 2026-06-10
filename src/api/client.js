// ──────────────────────────────────────────────────────────────────────────
// API client for the Lumina auth backend.
//
// The access token lives ONLY in memory (never localStorage) — so an XSS bug
// can't trivially exfiltrate a persistent credential. The refresh token is an
// httpOnly cookie the browser sends automatically and JS can't read. On a 401
// we transparently try one refresh and replay the request.
// ──────────────────────────────────────────────────────────────────────────

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

let accessToken = null;
export function setAccessToken(token) {
  accessToken = token;
}
export function getAccessToken() {
  return accessToken;
}

async function rawRefresh() {
  try {
    const res = await fetch(`${API_BASE}/api/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });
    if (!res.ok) return null;
    const data = await res.json();
    setAccessToken(data.accessToken);
    return data;
  } catch {
    return null;
  }
}

async function request(path, { method = "GET", body, auth = false, retry = true } = {}) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (auth && accessToken) headers.Authorization = `Bearer ${accessToken}`;

  const res = await fetch(`${API_BASE}/api${path}`, {
    method,
    headers,
    credentials: "include",
    body: body ? JSON.stringify(body) : undefined,
  });

  // Access token expired? Try a single silent refresh, then replay once.
  if (res.status === 401 && auth && retry) {
    const refreshed = await rawRefresh();
    if (refreshed) return request(path, { method, body, auth, retry: false });
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* response had no JSON body */
  }

  if (!res.ok) {
    const err = new Error(data?.error || "Request failed. Please try again.");
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  signup: (payload) => request("/auth/signup", { method: "POST", body: payload }),
  login: (payload) => request("/auth/login", { method: "POST", body: payload }),
  google: (googleAccessToken) =>
    request("/auth/google", { method: "POST", body: { accessToken: googleAccessToken } }),
  logout: () => request("/auth/logout", { method: "POST" }),
  refresh: rawRefresh,
  me: () => request("/auth/me", { auth: true }),
};
