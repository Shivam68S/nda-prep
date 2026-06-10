import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import { useAuth } from "../context/AuthContext";
import { FaGoogle, FaPhone, FaLock, FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import "./Login.css";

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { signup, login, googleSignIn, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || "/";

  // Already signed in? Don't show the login form — bounce to the target.
  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const resetForm = () => {
    setName("");
    setMobile("");
    setPassword("");
    setConfirmPassword("");
    setError("");
    setSuccess("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const toggleMode = () => {
    setIsSignup(!isSignup);
    resetForm();
  };

  const validateMobile = (num) => /^[0-9]{10}$/.test(num);

  // At least 8 chars, with a letter and a number.
  const validatePassword = (pw) =>
    pw.length >= 8 && /[A-Za-z]/.test(pw) && /[0-9]/.test(pw);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setSuccess("");

    if (!validateMobile(mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!validatePassword(password)) {
      setError("Password must be at least 8 characters and include a letter and a number.");
      return;
    }

    if (isSignup) {
      if (!name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      setSubmitting(true);
      try {
        const result = await signup({ name: name.trim(), mobile, password });
        if (result.success) {
          setSuccess("Account created successfully! Redirecting...");
          setTimeout(() => navigate(redirectTo, { replace: true }), 800);
        } else {
          setError(result.message);
        }
      } finally {
        setSubmitting(false);
      }
    } else {
      setSubmitting(true);
      try {
        const result = await login({ mobile, password });
        if (result.success) {
          navigate(redirectTo, { replace: true });
        } else {
          setError(result.message);
        }
      } finally {
        setSubmitting(false);
      }
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // Hand the Google access token to our backend, which verifies it
        // server-side and returns our own session.
        const result = await googleSignIn(tokenResponse.access_token);
        if (result.success) {
          setSuccess("Signed in with Google! Redirecting...");
          setTimeout(() => navigate(redirectTo, { replace: true }), 600);
        } else {
          setError(result.message || "Google sign-in failed. Please try again.");
        }
      } catch {
        setError("Google sign-in failed. Please try again.");
      } finally {
        setGoogleLoading(false);
      }
    },
    onError: () => {
      setGoogleLoading(false);
      setError("Google sign-in was cancelled or failed. Please try again.");
    },
  });

  const handleGoogleSignIn = () => {
    setError("");
    setSuccess("");
    setGoogleLoading(true);
    googleLogin();
  };

  return (
    <div className="login-auth-page">
      {/* Vibrant Animated background orbs */}
      <div className="login-blob login-blob-1" />
      <div className="login-blob login-blob-2" />
      <div className="login-blob login-blob-3" />

      <div className="login-auth-card">
        
        {/* LEFT COLUMN: Text & Branding */}
        <div className="login-auth-left">
          <div className="login-auth-brand" style={{ animationDelay: "0.1s" }}>
            <span className="login-auth-brand-icon">✦</span>
            LUMINA : THE REFERENCE PORTAL
          </div>

          <h1 className="login-auth-title" style={{ animationDelay: "0.2s" }}>
            {isSignup ? "Create Account" : "Welcome"}
          </h1>
          <p className="login-auth-subtitle" style={{ animationDelay: "0.3s" }}>
            {isSignup
              ? "Sign up to start your preparation journey and unlock your full potential."
              : "Login to continue your preparation and pick up exactly where you left off."}
          </p>
        </div>

        {/* RIGHT COLUMN: Interactive Form */}
        <div className="login-auth-right">
          {/* Tab Toggle */}
          <div className="login-auth-tabs" style={{ animationDelay: "0.4s" }}>
            <button
              type="button"
              className={`login-auth-tab ${!isSignup ? "login-auth-tab-active" : ""}`}
              onClick={() => { if (isSignup) toggleMode(); }}
            >
              Login
            </button>
            <button
              type="button"
              className={`login-auth-tab ${isSignup ? "login-auth-tab-active" : ""}`}
              onClick={() => { if (!isSignup) toggleMode(); }}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form className="login-auth-form" onSubmit={handleSubmit} noValidate>
            
            {/* NAME: Animation classes/styles REMOVED */}
            {isSignup && (
              <div className="login-auth-field">
                <div className="login-auth-field-icon"><FaUser /></div>
                <input
                  id="auth-name"
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            )}

            <div className="login-auth-field staggered-item" style={{ animationDelay: "0.5s" }}>
              <div className="login-auth-field-icon"><FaPhone /></div>
              <input
                id="auth-mobile"
                type="tel"
                placeholder="10-digit Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                autoComplete="tel"
                inputMode="numeric"
              />
            </div>

            <div className="login-auth-field staggered-item" style={{ animationDelay: "0.6s" }}>
              <div className="login-auth-field-icon"><FaLock /></div>
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isSignup ? "new-password" : "current-password"}
              />
              <button
                type="button"
                className="login-auth-field-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {/* CONFIRM PASSWORD: Animation classes/styles REMOVED */}
            {isSignup && (
              <div className="login-auth-field">
                <div className="login-auth-field-icon"><FaLock /></div>
                <input
                  id="auth-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="login-auth-field-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  tabIndex={-1}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            )}

            {error && <div className="login-auth-error staggered-item" style={{ animationDelay: "0.7s" }}>{error}</div>}
            {success && <div className="login-auth-success staggered-item" style={{ animationDelay: "0.7s" }}>{success}</div>}

            <button type="submit" className="login-auth-submit staggered-item" style={{ animationDelay: "0.8s" }} disabled={submitting}>
              {submitting ? "Please wait..." : isSignup ? "Create Account" : "Login"}
            </button>
          </form>

          <div className="login-auth-divider staggered-item" style={{ animationDelay: "0.9s" }}>
            <span>OR</span>
          </div>

          <button
            type="button"
            className="login-auth-google staggered-item"
            style={{ animationDelay: "1.0s" }}
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
          >
            <FaGoogle className="login-auth-google-icon" />
            {googleLoading
              ? "Connecting to Google..."
              : isSignup
              ? "Sign up with Google"
              : "Login with Google"}
          </button>

          <p className="login-auth-toggle-text staggered-item" style={{ animationDelay: "1.1s" }}>
            {isSignup ? "Already have an account?" : "New to Lumina?"}
            <button
              type="button"
              className="login-auth-toggle-link"
              onClick={toggleMode}
            >
              {isSignup ? "Login" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;