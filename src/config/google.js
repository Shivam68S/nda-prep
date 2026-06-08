// ┌──────────────────────────────────────────────────────────┐
// │  Google OAuth Configuration                              │
// │                                                          │
// │  This app uses @react-oauth/google's implicit token      │
// │  flow — it runs entirely in the browser. The Client ID   │
// │  is PUBLIC (safe to ship); there is NO client secret.    │
// │                                                          │
// │  The Client ID is read from an environment variable so   │
// │  it never has to be hardcoded/committed. Set it in a     │
// │  local `.env` file (see `.env.example`):                 │
// │                                                          │
// │      VITE_GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com │
// │                                                          │
// │  HOW TO GET YOUR CLIENT ID:                              │
// │  1. Go to https://console.cloud.google.com               │
// │  2. Create a new project (or select existing)            │
// │  3. Go to APIs & Services → Credentials                  │
// │  4. Click "Create Credentials" → "OAuth client ID"       │
// │  5. Choose "Web application"                             │
// │  6. Add Authorized JavaScript origins (NOT redirect URIs):│
// │     - http://localhost:5173                               │
// │     - http://localhost:5174                               │
// │     - Your production domain                             │
// │  7. Copy the Client ID into your `.env` file             │
// └──────────────────────────────────────────────────────────┘

export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

if (!GOOGLE_CLIENT_ID && import.meta.env.DEV) {
  console.warn(
    "[auth] VITE_GOOGLE_CLIENT_ID is not set — Google sign-in will not work. " +
      "Copy .env.example to .env and add your Client ID."
  );
}
