export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "developer" | "recruiter" | "admin";
};

const TOKEN_KEY = process.env.NEXT_PUBLIC_TOKEN_KEY ?? "recruiter_portal_token";
const USER_KEY = process.env.NEXT_PUBLIC_USER_KEY ?? "recruiter_portal_user";

function hasWindow() {
  return typeof window !== "undefined";
}

export function readToken() {
  if (!hasWindow()) {
    return null;
  }

  return window.localStorage.getItem(TOKEN_KEY);
}

export function readUser(): AuthUser | null {
  if (!hasWindow()) {
    return null;
  }

  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function storeSession(token: string, user: AuthUser) {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.setItem(TOKEN_KEY, token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function storeUser(user: AuthUser) {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}