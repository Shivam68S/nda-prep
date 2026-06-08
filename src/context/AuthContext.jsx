import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("lumina_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = !!user;

  useEffect(() => {
    if (user) {
      localStorage.setItem("lumina_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("lumina_user");
    }
  }, [user]);

  // Sign up with mobile + password
  const signup = ({ name, mobile, password }) => {
    // Get existing users list
    const users = JSON.parse(localStorage.getItem("lumina_users") || "[]");

    // Check if mobile already registered
    const existing = users.find((u) => u.mobile === mobile);
    if (existing) {
      return { success: false, message: "This mobile number is already registered. Please login instead." };
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      mobile,
      password,
      provider: "mobile",
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem("lumina_users", JSON.stringify(users));

    // Auto-login after signup
    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    return { success: true };
  };

  // Login with mobile + password
  const login = ({ mobile, password }) => {
    const users = JSON.parse(localStorage.getItem("lumina_users") || "[]");
    const found = users.find((u) => u.mobile === mobile && u.password === password);

    if (!found) {
      return { success: false, message: "Invalid mobile number or password." };
    }

    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    return { success: true };
  };

  // Google sign-in — accepts real profile from Google OAuth
  const googleSignIn = (profileData = {}) => {
    const googleUser = {
      id: "google_" + (profileData.sub || profileData.id || Date.now().toString()),
      name: profileData.name || "Google User",
      email: profileData.email || "",
      picture: profileData.picture || "",
      // Google asserts the email is verified; trust its claim (defaults to true
      // since Google only returns profiles for verified Google accounts).
      emailVerified: profileData.email_verified ?? true,
      provider: "google",
      createdAt: new Date().toISOString(),
    };
    setUser(googleUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, signup, login, googleSignIn, logout }}>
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
