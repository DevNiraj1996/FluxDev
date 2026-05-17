"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PortfolioProjectInput } from "@/types/portfolio";

type ProjectFormProps = {
  initialValue?: PortfolioProjectInput;
  submitLabel?: string;
  onSubmit: (value: PortfolioProjectInput) => Promise<void> | void;
};

type FormState = PortfolioProjectInput;

const emptyState: FormState = {
  title: "",
  description: "",
  githubUrl: "",
  liveUrl: "",
};

export function ProjectForm({
  initialValue,
  submitLabel = "Save project",
  onSubmit,
}: ProjectFormProps) {
  const startingState = useMemo(() => initialValue ?? emptyState, [initialValue]);
  const [form, setForm] = useState<FormState>(startingState);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.title.trim() || !form.description.trim() || !form.githubUrl.trim() || !form.liveUrl.trim()) {
      setError("All portfolio fields are required.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        githubUrl: form.githubUrl.trim(),
        liveUrl: form.liveUrl.trim(),
      });
      setForm(emptyState);
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to save portfolio project.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-[var(--danger)]">
          {error}
        </div>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="project-title">Project title</Label>
        <Input
          id="project-title"
          value={form.title}
          onChange={(event) => updateField("title", event.target.value)}
          placeholder="Realtime analytics dashboard"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="project-description">Description</Label>
        <textarea
          id="project-description"
          value={form.description}
          onChange={(event) => updateField("description", event.target.value)}
          className="min-h-32 w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-sm text-[var(--foreground)] shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:border-[var(--primary)]"
          placeholder="Explain the project impact, stack, and results."
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="project-github">GitHub repository URL</Label>
        <Input
          id="project-github"
          type="url"
          value={form.githubUrl}
          onChange={(event) => updateField("githubUrl", event.target.value)}
          placeholder="https://github.com/..."
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="project-live">Live deployment URL</Label>
        <Input
          id="project-live"
          type="url"
          value={form.liveUrl}
          onChange={(event) => updateField("liveUrl", event.target.value)}
          placeholder="https://project.example.com"
          required
        />
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
