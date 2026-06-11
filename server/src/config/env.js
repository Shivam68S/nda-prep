import dotenv from "dotenv";

// Loads variables from the project-root .env (shared with Vite, but only the
// VITE_-prefixed ones are ever exposed to the frontend bundle).
dotenv.config();

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. ` +
        `Copy .env.example to .env and fill it in.`
    );
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: parseInt(process.env.PORT || "4000", 10),
  mongoUri: required("MONGODB_URI"),
  accessSecret: required("JWT_ACCESS_SECRET"),
  accessTtl: process.env.ACCESS_TOKEN_TTL || "15m",
  refreshTtlDays: parseInt(process.env.REFRESH_TOKEN_TTL_DAYS || "30", 10),
  googleClientId: required("GOOGLE_CLIENT_ID"),
  // One or more allowed frontend origins. Accepts a comma-separated list so
  // you can whitelist both your production URL and Vercel preview deploys, e.g.
  //   CLIENT_ORIGIN=https://nda-prep.vercel.app,https://nda-prep-git-dev.vercel.app
  clientOrigins: (process.env.CLIENT_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  cookieDomain: process.env.COOKIE_DOMAIN || undefined,
};

export const isProd = env.nodeEnv === "production";
