import { createContext, useContext, useEffect, useMemo, useState } from "react";

import api from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(true);

  async function hydrate() {
    const token = localStorage.getItem("sentivest_token");
    if (!token) {
      setBooting(false);
      return;
    }

    try {
      const response = await api.get("/auth/me");
      setUser(response.data.user);
    } catch {
      localStorage.removeItem("sentivest_token");
    } finally {
      setBooting(false);
    }
  }

  async function login(credentials) {
    const response = await api.post("/auth/login", credentials);
    localStorage.setItem("sentivest_token", response.data.token);
    setUser(response.data.user);
  }

  async function register(payload) {
    const response = await api.post("/auth/register", payload);
    localStorage.setItem("sentivest_token", response.data.token);
    setUser(response.data.user);
  }

  function logout() {
    localStorage.removeItem("sentivest_token");
    setUser(null);
  }

  useEffect(() => {
    hydrate();
    window.addEventListener("sentivest:auth-expired", logout);
    return () => window.removeEventListener("sentivest:auth-expired", logout);
  }, []);

  const value = useMemo(
    () => ({
      booting,
      login,
      logout,
      register,
      user
    }),
    [booting, user]
  );

  if (booting) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50 text-sm font-semibold text-muted">
        Loading session
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }
  return context;
}

