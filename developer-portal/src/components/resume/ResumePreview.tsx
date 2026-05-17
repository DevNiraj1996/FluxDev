"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/shared/Button";
import { resumeApi, themeApi } from "@/services/api";
import type { ResumeRecord, ResumeTheme } from "@/types/resume";

export function ResumePreview() {
  const [resume, setResume] = useState<ResumeRecord | null>(null);
  const [themes, setThemes] = useState<ResumeTheme[]>([]);
  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingTheme, setIsSavingTheme] = useState(false);
  const [isCopyingLink, setIsCopyingLink] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadPreviewData() {
      try {
        const [resumeResponse, themeResponse] = await Promise.all([
          resumeApi.getMyResume(),
          themeApi.listThemes(),
        ]);

        if (cancelled) {
          return;
        }

        setResume(resumeResponse);
        setThemes(themeResponse.items);

        const initialThemeId = resumeResponse.selectedThemeId ?? themeResponse.items[0]?.id ?? null;
        setSelectedThemeId(initialThemeId);
      } catch (loadError) {
        if (!cancelled) {
          const loadMessage =
            loadError instanceof Error ? loadError.message : "Unable to load preview data.";
          setError(loadMessage);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadPreviewData();

    return () => {
      cancelled = true;
    };
  }, []);

  const selectedTheme = useMemo(() => {
    if (!themes.length) {
      return null;
    }

    return themes.find((theme) => theme.id === selectedThemeId) ?? themes[0] ?? null;
  }, [selectedThemeId, themes]);

  const profile = useMemo(() => {
    if (!resume?.personalInfo) {
      return {
        fullName: "Full Name",
        emailAddress: "email@example.com",
        contactNumber: "Contact Number",
        location: "Location",
      };
    }

    return resume.personalInfo;
  }, [resume]);

  const publicResumeLink = useMemo(() => {
    const slug = resume?.owner?.publicSlug;
    if (!slug) {
      return null;
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_DEVELOPER_PORTAL_URL ||
      (typeof window !== "undefined" ? window.location.origin : "http://localhost:3001");

    return `${baseUrl}/public-profile/${slug}`;
  }, [resume?.owner?.publicSlug]);

  async function handleSaveTheme() {
    if (!selectedThemeId) {
      setError("Select a theme before saving.");
      return;
    }

    setError(null);
    setMessage(null);
    setIsSavingTheme(true);

    try {
      const updated = await resumeApi.saveSelectedTheme(selectedThemeId);
      setResume(updated);
      setMessage("Selected theme saved.");
    } catch (saveError) {
      const saveMessage =
        saveError instanceof Error ? saveError.message : "Could not save selected theme.";
      setError(saveMessage);
    } finally {
      setIsSavingTheme(false);
    }
  }

  async function handleCopyPublicLink() {
    if (!publicResumeLink) {
      setError("Public resume link is not available yet. Publish your resume first.");
      return;
    }

    setError(null);
    setMessage(null);
    setIsCopyingLink(true);

    try {
      await navigator.clipboard.writeText(publicResumeLink);
      setMessage("Public resume link copied.");
    } catch {
      setError("Could not copy the public link. Copy it manually from the field.");
    } finally {
      setIsCopyingLink(false);
    }
  }

  function handleOpenPublicLink() {
    if (!publicResumeLink) {
      setError("Public resume link is not available yet. Publish your resume first.");
      return;
    }

    window.open(publicResumeLink, "_blank", "noopener,noreferrer");
  }

  if (isLoading) {
    return <div className="rounded-3xl border border-[var(--line)] bg-white p-6 text-sm">Loading...</div>;
  }

  if (!resume) {
    return (
      <div className="rounded-3xl border border-[var(--line)] bg-white p-6 text-sm text-red-600">
        Unable to load resume preview.
      </div>
    );
  }

  const containerStyle = {
    backgroundColor: selectedTheme?.backgroundColor ?? "#F8FAFC",
    borderColor: selectedTheme?.accentColor ?? "#4F46E5",
  };

  const headingStyle = {
    color: selectedTheme?.primaryColor ?? "#1F2937",
  };

  const accentStyle = {
    color: selectedTheme?.accentColor ?? "#2563EB",
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[var(--line)] bg-white p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black/60">Share</p>
        <div className="mt-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
          <p className="text-sm font-semibold text-black/75">Public resume link</p>
          {publicResumeLink ? (
            <>
              <p className="mt-2 break-all rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-sm text-black/70">
                {publicResumeLink}
              </p>
              <div className="mt-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleCopyPublicLink}
                    disabled={isCopyingLink}
                  >
                    {isCopyingLink ? "Copying..." : "Copy Public Link"}
                  </Button>
                  <Button type="button" variant="ghost" onClick={handleOpenPublicLink}>
                    Open Public Link
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <p className="mt-2 text-sm text-black/65">
              Public link will be available after the resume is published.
            </p>
          )}
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-black/60">Themes</p>
        <div className="mt-3 grid gap-3 md:grid-cols-3 lg:grid-cols-5">
          {themes.map((theme) => {
            const selected = theme.id === selectedThemeId;
            return (
              <button
                key={theme.id}
                onClick={() => setSelectedThemeId(theme.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  selected
                    ? "border-[var(--accent)] bg-[var(--surface-strong)]"
                    : "border-[var(--line)] bg-white hover:bg-black/5"
                }`}
              >
                <p className="text-xs font-semibold text-black/75">{theme.name}</p>
                <div className="mt-2 flex gap-2">
                  <span className="h-5 w-5 rounded-full border border-black/10" style={{ background: theme.primaryColor }} />
                  <span className="h-5 w-5 rounded-full border border-black/10" style={{ background: theme.accentColor }} />
                  <span className="h-5 w-5 rounded-full border border-black/10" style={{ background: theme.backgroundColor }} />
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Button type="button" onClick={handleSaveTheme} disabled={isSavingTheme || !selectedThemeId}>
            {isSavingTheme ? "Saving..." : "Save Selected Theme"}
          </Button>
          {message ? <span className="text-sm text-[var(--success)]">{message}</span> : null}
          {error ? <span className="text-sm text-red-600">{error}</span> : null}
        </div>
      </div>

      <div className="rounded-[2rem] border p-6" style={containerStyle}>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black/60">
          Live preview
        </p>
        <header className="mt-4 border-b border-black/10 pb-4">
          <h2 className="text-3xl font-bold" style={headingStyle}>
            {profile.fullName}
          </h2>
          <p className="mt-2 text-sm text-black/70">
            {profile.emailAddress} | {profile.contactNumber} | {profile.location}
          </p>
        </header>

        <section className="mt-5 space-y-5">
          <article>
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em]" style={accentStyle}>
              Educational Information
            </h3>
            <div className="mt-2 space-y-3">
              {resume.educationEntries.length ? (
                resume.educationEntries.map((item, index) => (
                  <div key={`education-${index}`} className="rounded-2xl bg-white/80 p-4">
                    <p className="font-semibold text-black/80">{item.degree}</p>
                    <p className="text-sm text-black/70">{item.institution}</p>
                    <p className="text-xs text-black/60">
                      {item.startDate} - {item.endDate} | {item.gradeOrPercentage}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-black/65">No education records added yet.</p>
              )}
            </div>
          </article>

          <article>
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em]" style={accentStyle}>
              Work Experience
            </h3>
            <div className="mt-2 space-y-3">
              {resume.experienceEntries.length ? (
                resume.experienceEntries.map((item, index) => (
                  <div key={`experience-${index}`} className="rounded-2xl bg-white/80 p-4">
                    <p className="font-semibold text-black/80">
                      {item.jobTitle} @ {item.companyName}
                    </p>
                    <p className="text-xs text-black/60">
                      {item.joiningDate} - {item.endDate}
                    </p>
                    <p className="mt-2 whitespace-pre-wrap text-sm text-black/70">{item.description}</p>
                    <p className="mt-2 text-xs text-black/65">
                      Tech Stack: {item.techStack.join(", ")}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-black/65">No experience records added yet.</p>
              )}
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}