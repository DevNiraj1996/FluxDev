"use client";

import { createContext, useState } from "react";
import { authApi, type LoginPayload } from "@/services/api";
import {
  clearSession,
  readToken,
  readUser,
  storeSession,
  type AuthUser,
} from "@/utils/auth-storage";

type AuthStatus = "loading" | "authenticated" | "guest";

type AuthContextValue = {
  status: AuthStatus;
  token: string | null;
  user: AuthUser | null;
  signIn: (payload: LoginPayload) => Promise<AuthUser>;
  signOut: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => readToken());
  const [user, setUser] = useState<AuthUser | null>(() => readUser());
  const [status, setStatus] = useState<AuthStatus>(() =>
    readToken() && readUser() ? "authenticated" : "guest",
  );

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
      role: data.user?.role ?? "admin",
    };

    storeSession(nextToken, nextUser);
    setToken(nextToken);
    setUser(nextUser);
    setStatus("authenticated");

    return nextUser;
  }

  function signOut() {
    clearSession();
    setToken(null);
    setUser(null);
    setStatus("guest");
  }

  return (
    <AuthContext.Provider value={{ status, token, user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}