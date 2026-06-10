# Lumina Auth Server

Production-grade authentication API for the Lumina frontend.

## What it does

- **Mobile + password accounts** — passwords hashed with **bcrypt** (cost 12). Never stored in plaintext.
- **Google sign-in** — the Google access token is verified **server-side**: the
  audience (`aud`) is checked against our client id (blocks token replay), then
  the verified profile is fetched from Google.
- **Sessions** — short-lived **access-token JWT** (15 min) returned to the SPA +
  a long-lived **refresh token** stored as an **httpOnly, Secure, SameSite=Strict
  cookie**. The refresh token is random and only its SHA-256 hash is kept in the
  DB, so a DB leak can't be replayed. Refresh tokens **rotate** on every use.
- **Brute-force protection** — per-account lockout (5 fails → 15 min) plus
  per-IP rate limiting on auth endpoints.
- **Hardening** — `helmet` security headers, strict CORS allow-list, JSON body
  size cap, input validation via `express-validator`, and login responses that
  don't leak whether an account exists.

## Endpoints

| Method | Path                | Auth        | Purpose                          |
| ------ | ------------------- | ----------- | -------------------------------- |
| POST   | `/api/auth/signup`  | public      | Create a mobile/password account |
| POST   | `/api/auth/login`   | public      | Log in with mobile/password      |
| POST   | `/api/auth/google`  | public      | Log in / sign up with Google     |
| POST   | `/api/auth/refresh` | cookie      | Rotate session, get new access   |
| POST   | `/api/auth/logout`  | cookie      | Revoke current session           |
| GET    | `/api/auth/me`      | Bearer      | Current user profile             |
| GET    | `/api/health`       | public      | Liveness check                   |

## Run

```bash
# from the project root
npm install
# fill in .env (see .env.example) — MONGODB_URI, JWT_ACCESS_SECRET, etc.
npm run dev:server   # starts the API with --watch on http://localhost:4000
```

You need a MongoDB instance (local `mongod` or a free MongoDB Atlas cluster).
