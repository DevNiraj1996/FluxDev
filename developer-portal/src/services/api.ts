import { readToken } from "@/utils/auth-storage";
import type {
  EducationEntry,
  ExperienceEntry,
  PersonalInfo,
  ResumeRecord,
  ResumeTheme,
} from "@/types/resume";

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  role: "developer" | "recruiter";
  github?: string;
  portfolio?: string;
  companyName?: string;
  jobTitle?: string;
};

export type PortfolioStatus = "draft" | "published";

export type PortfolioProject = {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  status: PortfolioStatus;
  createdAt: string;
  updatedAt: string;
};

export type PortfolioProjectInput = {
  title: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  status?: PortfolioStatus;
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
  isRead?: boolean;
  readAt?: string | null;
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
    body:
      options.body === undefined ? undefined : JSON.stringify(options.body),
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
};

export const portfolioApi = {
  listProjects() {
    return apiRequest<{ items: PortfolioProject[]; total: number }>("/portfolio/projects");
  },
  createProject(payload: PortfolioProjectInput) {
    return apiRequest<PortfolioProject>("/portfolio/projects", {
      method: "POST",
      body: payload,
    });
  },
  deleteProject(projectId: string) {
    return apiRequest<{ success: boolean; id: string }>(`/portfolio/projects/${projectId}`, {
      method: "DELETE",
    });
  },
};

export const resumeApi = {
  getMyResume() {
    return apiRequest<ResumeRecord>("/portfolio/resume/me");
  },
  savePersonalStep(payload: { personalInfo: PersonalInfo }) {
    return apiRequest<ResumeRecord>("/portfolio/resume/steps/personal", {
      method: "POST",
      body: payload,
    });
  },
  saveEducationStep(payload: { educationEntries: EducationEntry[] }) {
    return apiRequest<ResumeRecord>("/portfolio/resume/steps/education", {
      method: "POST",
      body: payload,
    });
  },
  saveExperienceStep(payload: { experienceEntries: ExperienceEntry[] }) {
    return apiRequest<ResumeRecord>("/portfolio/resume/steps/experience", {
      method: "POST",
      body: payload,
    });
  },
  saveSelectedTheme(themeId: string) {
    return apiRequest<ResumeRecord>("/portfolio/resume/theme", {
      method: "POST",
      body: { themeId },
    });
  },
  publishResume() {
    return apiRequest<ResumeRecord>("/portfolio/resume/publish", {
      method: "POST",
    });
  },
};

export const themeApi = {
  listThemes() {
    return apiRequest<{ items: ResumeTheme[]; total: number }>("/themes");
  },
};

export const publicResumeApi = {
  getBySlug(slug: string) {
    return apiRequest<ResumeRecord>(`/portfolio/resume/public/${encodeURIComponent(slug)}`);
  },
};

export const messagingApi = {
  listConversations() {
    return apiRequest<{ items: ConversationSummary[]; total: number }>("/messaging/conversations");
  },
  listMessages(conversationId: string) {
    return apiRequest<{ items: MessageItem[]; total: number }>(
      `/messaging/conversations/${conversationId}/messages`,
    );
  },
  sendMessage(conversationId: string, payload: { body: string }) {
    return apiRequest<MessageItem>(`/messaging/conversations/${conversationId}/messages`, {
      method: "POST",
      body: payload,
    });
  },
};
