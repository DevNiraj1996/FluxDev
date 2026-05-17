"use client";

import { useCallback, useEffect, useState } from "react";
import { adminApi, type ManagedTheme } from "@/services/api";

type ThemeForm = {
  key: string;
  name: string;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
};

const initialForm: ThemeForm = {
  key: "",
  name: "",
  primaryColor: "#1D4ED8",
  accentColor: "#0EA5E9",
  backgroundColor: "#F8FAFC",
};

export function ThemeManagementPanel() {
  const [themes, setThemes] = useState<ManagedTheme[]>([]);
  const [form, setForm] = useState<ThemeForm>(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadThemes = useCallback(async () => {
    const response = await adminApi.listThemes();
    setThemes(response.items);
  }, []);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      setError(null);

      try {
        await loadThemes();
      } catch (loadError) {
        const message =
          loadError instanceof Error ? loadError.message : "Failed to load themes.";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    }

    void load();
  }, [loadThemes]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await adminApi.upsertTheme({
        key: form.key.trim(),
        name: form.name.trim(),
        primaryColor: form.primaryColor,
        accentColor: form.accentColor,
        backgroundColor: form.backgroundColor,
      });
      setForm(initialForm);
      await loadThemes();
    } catch (submitError) {
      const message =
        submitError instanceof Error ? submitError.message : "Failed to save theme.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function updateField<Key extends keyof ThemeForm>(key: Key, value: ThemeForm[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <section className="rounded-2xl border border-black/10 bg-white p-6">
      <h2 className="text-xl font-semibold text-slate-900">Theme Management</h2>
      <p className="mt-2 text-sm text-slate-600">
        Create or update managed themes used across platform portals.
      </p>

      {error ? (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <form onSubmit={onSubmit} className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <input
          value={form.key}
          onChange={(event) => updateField("key", event.target.value)}
          placeholder="Theme key"
          className="rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:border-indigo-700"
          required
        />
        <input
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Theme name"
          className="rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:border-indigo-700"
          required
        />
        <label className="flex items-center gap-2 rounded-xl border border-black/10 px-3 py-2 text-sm">
          Primary
          <input
            type="color"
            value={form.primaryColor}
            onChange={(event) => updateField("primaryColor", event.target.value)}
          />
        </label>
        <label className="flex items-center gap-2 rounded-xl border border-black/10 px-3 py-2 text-sm">
          Accent
          <input
            type="color"
            value={form.accentColor}
            onChange={(event) => updateField("accentColor", event.target.value)}
          />
        </label>
        <label className="flex items-center gap-2 rounded-xl border border-black/10 px-3 py-2 text-sm">
          Background
          <input
            type="color"
            value={form.backgroundColor}
            onChange={(event) => updateField("backgroundColor", event.target.value)}
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-indigo-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-800 disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : "Save theme"}
        </button>
      </form>

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {isLoading ? <p className="text-sm text-slate-600">Loading themes...</p> : null}
        {!isLoading && themes.length === 0 ? (
          <p className="text-sm text-slate-600">No themes configured yet.</p>
        ) : null}
        {themes.map((theme) => (
          <article key={theme.key} className="rounded-xl border border-black/10 p-4">
            <p className="text-sm font-semibold text-slate-900">{theme.name}</p>
            <p className="mt-1 text-xs text-slate-600">Key: {theme.key}</p>
            <div className="mt-3 flex gap-2">
              <span className="h-6 w-6 rounded-full border border-black/10" style={{ background: theme.primaryColor }} />
              <span className="h-6 w-6 rounded-full border border-black/10" style={{ background: theme.accentColor }} />
              <span className="h-6 w-6 rounded-full border border-black/10" style={{ background: theme.backgroundColor }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}