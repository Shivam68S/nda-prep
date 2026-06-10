import mongoose from "mongoose";

// A stored refresh-token record. We never store the raw token — only its
// SHA-256 hash — so a database leak does not hand out usable sessions.
const refreshTokenSchema = new mongoose.Schema(
  {
    tokenHash: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    userAgent: { type: String },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    // Sparse unique indexes: a user has EITHER a mobile (password account) or
    // a Google identity (or both, if later linked).
    mobile: { type: String, unique: true, sparse: true, index: true },
    email: { type: String, unique: true, sparse: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String },
    provider: { type: String, enum: ["mobile", "google"], required: true },
    googleId: { type: String, unique: true, sparse: true },
    picture: { type: String },
    emailVerified: { type: Boolean, default: false },
    refreshTokens: { type: [refreshTokenSchema], default: [] },
    failedLoginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date },
  },
  { timestamps: true }
);

// Only ever expose non-sensitive fields to the client.
userSchema.methods.toSafeJSON = function () {
  return {
    id: this._id.toString(),
    name: this.name,
    mobile: this.mobile,
    email: this.email,
    picture: this.picture,
    provider: this.provider,
    emailVerified: this.emailVerified,
    createdAt: this.createdAt,
  };
};

export const User = mongoose.model("User", userSchema);
