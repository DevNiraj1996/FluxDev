import type { AuthUser } from "@/utils/auth-storage";

const DEVELOPER_PORTAL_URL =
  process.env.NEXT_PUBLIC_DEVELOPER_PORTAL_URL ?? "http://localhost:3001";
const RECRUITER_PORTAL_URL =
  process.env.NEXT_PUBLIC_RECRUITER_PORTAL_URL ?? "http://localhost:3002";
const ADMIN_DASHBOARD_URL =
  process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_URL ??
  process.env.NEXT_PUBLIC_APP_URL ??
  "http://localhost:3003";

function getOrigin(url: string) {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

export function getRolePortalBaseUrl(role: AuthUser["role"]) {
  if (role === "developer") {
    return DEVELOPER_PORTAL_URL;
  }

  if (role === "recruiter") {
    return RECRUITER_PORTAL_URL;
  }

  return ADMIN_DASHBOARD_URL;
}

export function redirectToRolePortal(role: AuthUser["role"], path = "/") {
  if (typeof window === "undefined") {
    return;
  }

  const baseUrl = getRolePortalBaseUrl(role);
  const targetUrl = new URL(path, baseUrl);
  const targetOrigin = getOrigin(baseUrl);

  if (targetOrigin && targetOrigin === window.location.origin) {
    window.location.assign(targetUrl.pathname + targetUrl.search + targetUrl.hash);
    return;
  }

  window.location.assign(targetUrl.toString());
}