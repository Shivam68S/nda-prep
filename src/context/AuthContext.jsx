import React, { createContext, useContext, useState, useEffect } from "react";
import { api, setAccessToken } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // `loading` is true until we've tried to restore a session on first load, so
  // ProtectedRoute doesn't bounce an authenticated user to /login on refresh.
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user;

  useEffect(() => {
    let active = true;
    api
      .refresh()
      .then((data) => {
        if (active && data) setUser(data.user);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const signup = async ({ name, mobile, password }) => {
    try {
      const data = await api.signup({ name, mobile, password });
      setAccessToken(data.accessToken);
      setUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const login = async ({ mobile, password }) => {
    try {
      const data = await api.login({ mobile, password });
      setAccessToken(data.accessToken);
      setUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  // Receives the Google access token from @react-oauth/google; the backend
  // verifies it and returns our own session.
  const googleSignIn = async (googleAccessToken) => {
    try {
      const data = await api.google(googleAccessToken);
      setAccessToken(data.accessToken);
      setUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch {
      /* best-effort; clear local state regardless */
    }
    setAccessToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, loading, signup, login, googleSignIn, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export default AuthContext;
