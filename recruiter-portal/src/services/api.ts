import { readToken } from "@/utils/auth-storage";

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  role: "recruiter";
  companyName: string;
  jobTitle: string;
};

export type AuthProfileResponse = {
  id: string;
  name: string;
  email: string;
  role: "developer" | "recruiter" | "admin";
  createdAt?: string;
  updatedAt?: string;
};

export type UpdateRecruiterProfilePayload = {
  name?: string;
};

export type RecruiterOverviewResponse = {
  recruiter: {
    id: string;
    name: string;
    email: string;
    role: "developer" | "recruiter" | "admin";
  } | null;
  totals: {
    developers: number;
    recruiters: number;
    admins: number;
    users: number;
  };
  generatedAt: string;
};

export type SearchDevelopersPayload = {
  q?: string;
  name?: string;
  email?: string;
  limit?: number;
  offset?: number;
  sortBy?: "createdAt" | "name";
  sortOrder?: "asc" | "desc";
};

export type DeveloperCandidate = {
  id: string;
  name: string;
  email: string;
  role: "developer";
  createdAt: string;
  updatedAt: string;
};

export type DeveloperProfileProject = {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
};

export type DeveloperProfileDetail = {
  developer: {
    id: string;
    name: string;
    email: string;
    role: "developer";
    publicSlug: string | null;
    createdAt: string;
    updatedAt: string;
  };
  developerProfile: {
    id: string;
    bio: string | null;
    skills: string[];
    portfolio: string | null;
    linkedIn: string | null;
    github: string | null;
    createdAt: string;
    updatedAt: string;
  } | null;
  resume: {
    id: string;
    ownerId: string;
    selectedThemeId: string | null;
    personalInfo: Record<string, unknown> | null;
    educationEntries: Record<string, unknown>[];
    experienceEntries: Record<string, unknown>[];
    isPublished: boolean;
    completedStep: number;
    createdAt: string;
    updatedAt: string;
  } | null;
  projects: {
    items: DeveloperProfileProject[];
    total: number;
    limit: number;
    offset: number;
    publishedTotal: number;
  };
};

export type ConversationParticipant = {
  id: string;
  name: string;
  email: string;
};

export type ConversationSummary = {
  id: string;
  recruiter: ConversationParticipant | null;
  developer: ConversationParticipant | null;
  createdAt: string;
  updatedAt: string;
  lastMessagePreview: string | null;
  lastMessageAt: string | null;
};

export type MessageItem = {
  id: string;
  conversationId: string;
  senderId: string;
  senderRole: "developer" | "recruiter" | "admin";
  body: string;
  createdAt: string;
};

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

export const API_BASE_URL =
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
  register(payload: RegisterPayload) {
    return apiRequest<{
      success?: boolean;
      accessToken?: string;
      user?: {
        id?: string;
        name?: string;
        email?: string;
        role?: "developer" | "recruiter" | "admin";
      };
    }>("/auth/register", {
      method: "POST",
      body: payload,
    });
  },
  getProfile() {
    return apiRequest<AuthProfileResponse>("/auth/profile");
  },
};

export const recruiterApi = {
  getOverview() {
    return apiRequest<RecruiterOverviewResponse>("/recruiter/overview");
  },
  getProfile() {
    return apiRequest<AuthProfileResponse>("/recruiter/profile");
  },
  updateProfile(payload: UpdateRecruiterProfilePayload) {
    return apiRequest<AuthProfileResponse>("/recruiter/profile", {
      method: "PATCH",
      body: payload,
    });
  },
  searchDevelopers(payload: SearchDevelopersPayload = {}) {
    const params = new URLSearchParams();

    if (payload.q) {
      params.set("q", payload.q);
    }
    if (payload.name) {
      params.set("name", payload.name);
    }
    if (payload.email) {
      params.set("email", payload.email);
    }
    if (payload.limit !== undefined) {
      params.set("limit", String(payload.limit));
    }
    if (payload.offset !== undefined) {
      params.set("offset", String(payload.offset));
    }
    if (payload.sortBy) {
      params.set("sortBy", payload.sortBy);
    }
    if (payload.sortOrder) {
      params.set("sortOrder", payload.sortOrder);
    }

    const query = params.toString();

    return apiRequest<{
      items: DeveloperCandidate[];
      total: number;
      limit: number;
      offset: number;
    }>(`/recruiter/developers${query ? `?${query}` : ""}`);
  },
  getDeveloperProfile(developerId: string, payload: { limit?: number; offset?: number } = {}) {
    const params = new URLSearchParams();

    if (payload.limit !== undefined) {
      params.set("limit", String(payload.limit));
    }
    if (payload.offset !== undefined) {
      params.set("offset", String(payload.offset));
    }

    const query = params.toString();

    return apiRequest<DeveloperProfileDetail>(
      `/recruiter/developers/${developerId}${query ? `?${query}` : ""}`,
    );
  },
  listConversations() {
    return apiRequest<{
      items: ConversationSummary[];
      total: number;
    }>("/messaging/conversations");
  },
  createConversation(payload: { developerId: string }) {
    return apiRequest<ConversationSummary>("/messaging/conversations", {
      method: "POST",
      body: payload,
    });
  },
  listMessages(conversationId: string) {
    return apiRequest<{
      items: MessageItem[];
      total: number;
    }>(`/messaging/conversations/${conversationId}/messages`);
  },
  sendMessage(conversationId: string, payload: { body: string }) {
    return apiRequest<MessageItem>(`/messaging/conversations/${conversationId}/messages`, {
      method: "POST",
      body: payload,
    });
  },
};