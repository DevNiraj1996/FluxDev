"use client";

import { createContext, useEffect, useState } from "react";
import { authApi, type LoginPayload, type RegisterPayload } from "@/services/api";
import {
  clearSession,
  readToken,
  readUser,
  storeUser,
  storeSession,
  type AuthUser,
} from "@/utils/auth-storage";

type AuthStatus = "loading" | "authenticated" | "guest";

type AuthContextValue = {
  status: AuthStatus;
  token: string | null;
  user: AuthUser | null;
  signIn: (payload: LoginPayload) => Promise<AuthUser>;
  register: (payload: RegisterPayload) => Promise<void>;
  signOut: () => void;
  updateUser: (nextUser: AuthUser) => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  useEffect(() => {
    const storedToken = readToken();
    const storedUser = readUser();

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(storedUser);
      setStatus("authenticated");
      return;
    }

    setToken(null);
    setUser(null);
    setStatus("guest");
  }, []);

  async function signIn(payload: LoginPayload) {
    const data = await authApi.login(payload);
    const nextToken = data.accessToken ?? data.token;

    if (!nextToken) {
      throw new Error("Login succeeded but the API did not return a token.");
    }

    const nextUser: AuthUser = {
      id: data.user?.id ?? payload.email,
      name: data.user?.name ?? payload.email.split("@")[0],
      email: data.user?.email ?? payload.email,
      role: data.user?.role ?? "recruiter",
    };

    storeSession(nextToken, nextUser);
    setToken(nextToken);
    setUser(nextUser);
    setStatus("authenticated");

    return nextUser;
  }

  async function register(payload: RegisterPayload) {
    const data = await authApi.register(payload);
    const nextToken = data.accessToken;
    if (nextToken && data.user) {
      const nextUser: AuthUser = {
        id: data.user.id ?? payload.email,
        name: data.user.name ?? payload.name,
        email: data.user.email ?? payload.email,
        role: data.user.role ?? payload.role,
      };
      storeSession(nextToken, nextUser);
      setToken(nextToken);
      setUser(nextUser);
      setStatus("authenticated");
    }
  }

  function signOut() {
    clearSession();
    setToken(null);
    setUser(null);
    setStatus("guest");
  }

  function updateUser(nextUser: AuthUser) {
    storeUser(nextUser);
    setUser(nextUser);
  }

  return (
    <AuthContext.Provider value={{ status, token, user, signIn, register, signOut, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}