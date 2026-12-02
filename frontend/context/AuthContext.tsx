"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { apiFetch } from "@/lib/api";

export type UserRole = "STUDENT" | "TEACHER" | "ADMIN" | "PARENT";

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  classLevel: number | null;
  points?: number;
  currentStreak?: number;
}

interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string | null;
  isLoading: boolean;
  login: (user: AuthUser, legacyToken?: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [hasSession, setHasSession] = useState(false);
  // Compatibility marker only; never contains or transmits a bearer token.
  const accessToken: string | null = hasSession ? "cookie-session" : null;
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    // Oturum yalnızca HttpOnly çerezlerden yeniden kurulur; token JavaScript'e açılmaz.
    apiFetch<{ user: AuthUser }>("/auth/yenile", { method: "POST" })
      .then((response) => {
        if (!active || !response.data) return;
        setUser(response.data.user);
        setHasSession(true);
      })
      .catch(() => {
        // Refresh cookie yoksa kullanıcı oturumu açılmamış kabul edilir.
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function login(nextUser: AuthUser, _legacyToken?: string) {
    setUser(nextUser);
    setHasSession(true);
  }

  function logout() {
    // Sunucudaki HttpOnly oturum çerezlerini de temizle.
    void apiFetch("/auth/cikis", { method: "POST" }).catch(() => undefined);
    setUser(null);
    setHasSession(false);
  }

  return (
    <AuthContext.Provider value={{ user, accessToken, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth, AuthProvider içinde kullanılmalı.");
  return ctx;
}
