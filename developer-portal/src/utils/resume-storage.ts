export const RESUME_THEME_KEY = "developer_portal_resume_theme";

const SECTION_PREFIX = "developer_portal_resume_section:";

function hasWindow() {
  return typeof window !== "undefined";
}

export function getResumeSectionValue(sectionKey: string) {
  if (!hasWindow()) {
    return "";
  }

  return window.localStorage.getItem(`${SECTION_PREFIX}${sectionKey}`) ?? "";
}

export function setResumeSectionValue(sectionKey: string, value: string) {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.setItem(`${SECTION_PREFIX}${sectionKey}`, value);
}

export function getResumeTheme() {
  if (!hasWindow()) {
    return "aurora";
  }

  return window.localStorage.getItem(RESUME_THEME_KEY) ?? "aurora";
}

export function setResumeTheme(themeKey: string) {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.setItem(RESUME_THEME_KEY, themeKey);
}