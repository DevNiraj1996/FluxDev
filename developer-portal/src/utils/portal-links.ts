/**
 * Utility functions for cross-portal navigation
 */

export function getRecruiterPortalUrl(): string {
  const baseUrl =
    process.env.NEXT_PUBLIC_RECRUITER_PORTAL_URL ||
    "http://localhost:3002";
  return baseUrl;
}

export function getRecruiterRegisterUrl(): string {
  return `${getRecruiterPortalUrl()}/register/recruiter`;
}

export function getRecruiterLoginUrl(): string {
  return `${getRecruiterPortalUrl()}/login`;
}

export function openRecruiterPortalInNewTab(): void {
  window.open(getRecruiterPortalUrl(), "_blank");
}

export function openRecruiterRegistrationInNewTab(): void {
  window.open(getRecruiterRegisterUrl(), "_blank");
}
