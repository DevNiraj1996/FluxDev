"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/shared/Button";
import { resumeApi, themeApi } from "@/services/api";
import type { ResumeTheme } from "@/types/resume";

export function ResumeThemeSelector() {
  const [themes, setThemes] = useState<ResumeTheme[]>([]);
  const [activeThemeId, setActiveThemeId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadThemes() {
      try {
        const [resume, themeResponse] = await Promise.all([
          resumeApi.getMyResume(),
          themeApi.listThemes(),
        ]);

        if (cancelled) {
          return;
        }

        setThemes(themeResponse.items);
        setActiveThemeId(resume.selectedThemeId ?? themeResponse.items[0]?.id ?? null);
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : "Could not load themes.");
        }
      }
    }

    void loadThemes();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSave() {
    if (!activeThemeId) {
      setError("Select a theme before saving.");
      return;
    }

    setError(null);
    setMessage(null);
    setIsSaving(true);

    try {
      await resumeApi.saveSelectedTheme(activeThemeId);
      setMessage("Theme saved.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save theme.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {themes.map((theme) => {
          const selected = theme.id === activeThemeId;
          return (
            <button
              key={theme.id}
              onClick={() => setActiveThemeId(theme.id)}
              className={`rounded-xl border p-4 text-left transition ${
                selected
                  ? "border-[var(--primary)] bg-[var(--primary-lightest)]"
                  : "border-[var(--line)] bg-white hover:border-[var(--line-strong)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--gray-900)]">{theme.name}</p>
                {selected ? (
                  <span className="rounded-full bg-[var(--primary)] px-2 py-1 text-[10px] font-semibold uppercase text-white">
                    Selected
                  </span>
                ) : null}
              </div>
              <div className="mt-3 flex gap-2">
                {[theme.primaryColor, theme.accentColor, theme.backgroundColor].map((swatch) => (
                  <span
                    key={swatch}
                    className="h-6 w-6 rounded-full border border-black/10"
                    style={{ background: swatch }}
                  />
                ))}
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Button type="button" onClick={handleSave} disabled={!activeThemeId || isSaving}>
          {isSaving ? "Saving..." : "Save Selected Theme"}
        </Button>
        {message ? <span className="text-sm text-[var(--success)]">{message}</span> : null}
        {error ? <span className="text-sm text-[var(--danger)]">{error}</span> : null}
      </div>
    </div>
  );
}