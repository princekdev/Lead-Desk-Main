import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { loginRequest, logoutRequest, fetchCurrentAdmin } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  // checkingSession is true only during the initial "am I already logged in?" check
  const [checkingSession, setCheckingSession] = useState(true);

  const loadSession = useCallback(async () => {
    try {
      const res = await fetchCurrentAdmin();
      setAdmin(res.data);
    } catch {
      setAdmin(null);
    } finally {
      setCheckingSession(false);
    }
  }, []);

  // On first load, ask the backend if the HTTP-only cookie is still valid.
  // This is what makes "stay logged in after refresh" work without
  // touching localStorage at all.
  useEffect(() => {
    loadSession();
  }, [loadSession]);

  const login = async (email, password) => {
    const res = await loginRequest(email, password);
    setAdmin(res.data);
    return res;
  };

  const logout = async () => {
    try {
      await logoutRequest();
    } finally {
      setAdmin(null);
    }
  };

  return (
    <AuthContext.Provider value={{ admin, isAuthenticated: Boolean(admin), checkingSession, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
