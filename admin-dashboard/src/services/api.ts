import { readToken } from "@/utils/auth-storage";

export type LoginPayload = {
  email: string;
  password: string;
};

export type AnalyticsOverview = {
  users: {
    developer: number;
    recruiter: number;
    admin: number;
    total: number;
  };
  messaging: {
    conversationsTotal: number;
    messagesTotal: number;
  };
  themes: {
    total: number;
  };
};

export type ManagedTheme = {
  key: string;
  name: string;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  updatedAt: string;
};

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api";

function joinUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function createError(status: number, payload: unknown) {
  const message =
    typeof payload === "object" && payload && "message" in payload
      ? String(payload.message)
      : `Request failed with status ${status}.`;

  const error = new Error(message) as Error & { status?: number; payload?: unknown };
  error.status = status;
  error.payload = payload;
  return error;
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}) {
  const token = readToken();
  const response = await fetch(joinUrl(path), {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });

  const contentType = response.headers.get("content-type") ?? "";
  const payload = contentType.includes("application/json")
    ? ((await response.json()) as T)
    : ((await response.text()) as T);

  if (!response.ok) {
    throw createError(response.status, payload);
  }

  return payload;
}

export const authApi = {
  login(payload: LoginPayload) {
    return apiRequest<{
      token?: string;
      accessToken?: string;
      user?: {
        id?: string;
        name?: string;
        email?: string;
        role?: "developer" | "recruiter" | "admin";
      };
    }>("/auth/login", {
      method: "POST",
      body: payload,
    });
  },
};

export const adminApi = {
  getAnalytics() {
    return apiRequest<AnalyticsOverview>("/admin/analytics");
  },
  listThemes() {
    return apiRequest<{ items: ManagedTheme[]; total: number }>("/admin/themes");
  },
  upsertTheme(payload: {
    key: string;
    name: string;
    primaryColor: string;
    accentColor: string;
    backgroundColor: string;
  }) {
    return apiRequest<ManagedTheme>("/admin/themes", {
      method: "POST",
      body: payload,
    });
  },
};