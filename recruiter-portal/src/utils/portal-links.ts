/**
 * Utility functions for cross-portal navigation (Recruiter Portal)
 */

export function getDeveloperPortalUrl(): string {
  const baseUrl =
    process.env.NEXT_PUBLIC_DEVELOPER_PORTAL_URL ||
    "http://localhost:3001";
  return baseUrl;
}

export function getDeveloperRegisterUrl(): string {
  return `${getDeveloperPortalUrl()}/register/developer`;
}

export function getDeveloperLoginUrl(): string {
  return `${getDeveloperPortalUrl()}/login`;
}

export function openDeveloperPortalInNewTab(): void {
  window.open(getDeveloperPortalUrl(), "_blank");
}

export function openDeveloperRegistrationInNewTab(): void {
  window.open(getDeveloperRegisterUrl(), "_blank");
}
