import bcrypt from "bcryptjs";
import { validationResult } from "express-validator";
import { User } from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { signAccessToken, generateRefreshToken, hashToken } from "../utils/tokens.js";
import { setRefreshCookie, clearRefreshCookie, REFRESH_COOKIE } from "../utils/cookies.js";
import { env } from "../config/env.js";

const BCRYPT_ROUNDS = 12;
const MAX_FAILED = 5;
const LOCK_MS = 15 * 60 * 1000;
const MAX_SESSIONS = 10;

// A valid bcrypt hash compared against when the user doesn't exist, so login
// timing doesn't reveal whether a mobile number is registered.
const DUMMY_HASH = bcrypt.hashSync("dummy-password-not-used", BCRYPT_ROUNDS);

function firstValidationError(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ error: errors.array()[0].msg });
    return true;
  }
  return false;
}

// Issues a rotated refresh cookie + a fresh access token for a user.
async function issueSession(res, user, req) {
  const { raw, hash, expiresAt } = generateRefreshToken();
  user.refreshTokens.push({
    tokenHash: hash,
    expiresAt,
    userAgent: req.headers["user-agent"],
  });
  // Drop the oldest sessions if the user has accumulated too many.
  if (user.refreshTokens.length > MAX_SESSIONS) {
    user.refreshTokens = user.refreshTokens.slice(-MAX_SESSIONS);
  }
  await user.save();
  setRefreshCookie(res, raw, expiresAt);
  return signAccessToken(user);
}

export const signup = asyncHandler(async (req, res) => {
  if (firstValidationError(req, res)) return;

  const name = String(req.body.name).trim();
  const mobile = String(req.body.mobile);
  const password = String(req.body.password);

  const existing = await User.findOne({ mobile });
  if (existing) {
    return res
      .status(409)
      .json({ error: "This mobile number is already registered. Please login instead." });
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const user = await User.create({ name, mobile, passwordHash, provider: "mobile" });

  const accessToken = await issueSession(res, user, req);
  res.status(201).json({ accessToken, user: user.toSafeJSON() });
});

export const login = asyncHandler(async (req, res) => {
  if (firstValidationError(req, res)) return;

  const mobile = String(req.body.mobile);
  const password = String(req.body.password);

  const user = await User.findOne({ mobile });

  if (user?.lockUntil && user.lockUntil > new Date()) {
    const mins = Math.ceil((user.lockUntil.getTime() - Date.now()) / 60000);
    return res
      .status(429)
      .json({ error: `Account temporarily locked. Try again in ${mins} minute(s).` });
  }

  const ok = await bcrypt.compare(password, user?.passwordHash || DUMMY_HASH);

  if (!user || !ok) {
    if (user) {
      user.failedLoginAttempts += 1;
      if (user.failedLoginAttempts >= MAX_FAILED) {
        user.lockUntil = new Date(Date.now() + LOCK_MS);
        user.failedLoginAttempts = 0;
      }
      await user.save();
    }
    return res.status(401).json({ error: "Invalid mobile number or password." });
  }

  user.failedLoginAttempts = 0;
  user.lockUntil = undefined;
  const accessToken = await issueSession(res, user, req);
  res.json({ accessToken, user: user.toSafeJSON() });
});

export const googleAuth = asyncHandler(async (req, res) => {
  const accessToken = String(req.body.accessToken || "");
  if (!accessToken) {
    return res.status(400).json({ error: "Missing Google token." });
  }

  // 1) Confirm the token was minted for OUR client id. Without this check an
  //    attacker could replay a token issued to a different app (confused
  //    deputy) and sign in as that user.
  const infoRes = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(accessToken)}`
  );
  if (!infoRes.ok) {
    return res.status(401).json({ error: "Invalid Google token." });
  }
  const info = await infoRes.json();
  const audience = info.aud || info.azp;
  if (audience !== env.googleClientId) {
    return res.status(401).json({ error: "Google token was not issued for this application." });
  }

  // 2) Fetch the verified profile from Google.
  const profileRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!profileRes.ok) {
    return res.status(401).json({ error: "Could not verify Google profile." });
  }
  const profile = await profileRes.json();

  if (!profile.email || profile.email_verified === false) {
    return res.status(401).json({ error: "Your Google email is not verified." });
  }

  // Find by Google id, else link to an existing email account, else create.
  let user = await User.findOne({ googleId: profile.sub });
  if (!user) {
    user = (await User.findOne({ email: profile.email })) || new User({ provider: "google" });
    user.googleId = profile.sub;
    user.email = profile.email;
    user.name = user.name || profile.name || "Google User";
    user.picture = profile.picture;
    user.emailVerified = profile.email_verified ?? true;
    await user.save();
  }

  const token = await issueSession(res, user, req);
  res.json({ accessToken: token, user: user.toSafeJSON() });
});

export const refresh = asyncHandler(async (req, res) => {
  const raw = req.cookies?.[REFRESH_COOKIE];
  if (!raw) {
    return res.status(401).json({ error: "No active session." });
  }

  const tokenHash = hashToken(raw);
  const user = await User.findOne({ "refreshTokens.tokenHash": tokenHash });

  const stored = user?.refreshTokens.find((t) => t.tokenHash === tokenHash);
  if (!user || !stored || stored.expiresAt < new Date()) {
    if (user) {
      user.refreshTokens = user.refreshTokens.filter((t) => t.tokenHash !== tokenHash);
      await user.save();
    }
    clearRefreshCookie(res);
    return res.status(401).json({ error: "Session expired. Please log in again." });
  }

  // Rotation: invalidate the used refresh token and issue a brand new one.
  user.refreshTokens = user.refreshTokens.filter((t) => t.tokenHash !== tokenHash);
  const accessToken = await issueSession(res, user, req);
  res.json({ accessToken, user: user.toSafeJSON() });
});

export const logout = asyncHandler(async (req, res) => {
  const raw = req.cookies?.[REFRESH_COOKIE];
  if (raw) {
    const tokenHash = hashToken(raw);
    await User.updateOne(
      { "refreshTokens.tokenHash": tokenHash },
      { $pull: { refreshTokens: { tokenHash } } }
    );
  }
  clearRefreshCookie(res);
  res.json({ success: true });
});

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) {
    return res.status(404).json({ error: "User not found." });
  }
  res.json({ user: user.toSafeJSON() });
});
