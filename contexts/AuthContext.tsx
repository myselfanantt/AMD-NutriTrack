"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type UserRole = "guest" | "user" | "admin";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  signup: (email: string, password: string, name: string) => Promise<{ error?: string }>;
  logout: () => void;
  isAdmin: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS: AuthUser[] = [
  { id: "admin-001", email: "admin@nutritrack.com", name: "Admin User", role: "admin" },
  { id: "user-001",  email: "demo@nutritrack.com",  name: "Demo User",  role: "user"  },
];

const AUTH_KEY = "nutritrack_auth_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch (_) {}
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ error?: string }> => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 700)); // simulate network

    // Mock: admin@nutritrack.com / admin123, demo@nutritrack.com / demo123
    const found = MOCK_USERS.find(u => u.email === email);
    const validPw = (email === "admin@nutritrack.com" && password === "admin123") ||
                    (email === "demo@nutritrack.com"  && password === "demo123");

    if (!found || !validPw) {
      setLoading(false);
      return { error: "Invalid email or password" };
    }

    localStorage.setItem(AUTH_KEY, JSON.stringify(found));
    document.cookie = `nutritrack_auth_role=${found.role}; path=/; max-age=86400`;
    setUser(found);
    setLoading(false);
    return {};
  };

  const signup = async (email: string, password: string, name: string): Promise<{ error?: string }> => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const newUser: AuthUser = {
      id: `user-${Date.now()}`,
      email,
      name,
      role: "user",
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(newUser));
    document.cookie = `nutritrack_auth_role=${newUser.role}; path=/; max-age=86400`;
    setUser(newUser);
    setLoading(false);
    return {};
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    document.cookie = "nutritrack_auth_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      signup,
      logout,
      isAdmin: user?.role === "admin",
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
