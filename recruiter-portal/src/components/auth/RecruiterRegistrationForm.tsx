"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getDeveloperPortalUrl } from "@/utils/portal-links";
import { Button } from "@/components/shared/Button";

export function RecruiterRegistrationForm() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    companyName: "",
    jobTitle: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords must match.");
      return;
    }

    if (!form.companyName || !form.jobTitle) {
      setError("Company name and job title are required for recruiter registration.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role: "recruiter",
        companyName: form.companyName,
        jobTitle: form.jobTitle,
      });
      router.push("/dashboard");
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to register with the current backend response.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleSwitchToDeveloper = () => {
    const developerUrl = getDeveloperPortalUrl();
    window.open(developerUrl, "_blank");
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900">
          Full name
          <input
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className="rounded-md border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
            required
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900">
          Email
          <input
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="rounded-md border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
            required
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900">
          Password
          <input
            type="password"
            value={form.password}
            onChange={(event) => updateField("password", event.target.value)}
            className="rounded-md border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
            required
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900">
          Confirm password
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(event) => updateField("confirmPassword", event.target.value)}
            className="rounded-md border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
            required
          />
        </label>

        {/* Recruiter-specific required fields */}
        <div className="border-t border-slate-200 pt-4 mt-2">
          <p className="text-xs font-semibold text-slate-400 uppercase mb-3">Recruiter Information</p>

          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-900">
              Company Name *
              <input
                value={form.companyName}
                onChange={(event) => updateField("companyName", event.target.value)}
                placeholder="e.g., Tech Innovations Inc."
                className="rounded-md border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
                required
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-slate-900">
              Job Title *
              <input
                value={form.jobTitle}
                onChange={(event) => updateField("jobTitle", event.target.value)}
                placeholder="e.g., Senior Recruiter"
                className="rounded-md border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
                required
              />
            </label>
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting} className="mt-4">
          {isSubmitting ? "Creating account..." : "Create Recruiter Account"}
        </Button>

        <p className="text-sm text-slate-600">
          Already registered?{" "}
          <Link href="/login/recruiter" className="font-semibold text-[var(--accent-strong)]">
            Sign in
          </Link>
        </p>

        <div className="border-t border-slate-200 pt-4 mt-2">
          <p className="text-sm text-slate-600 mb-3">
            Looking to build your developer portfolio instead?
          </p>
          <button
            type="button"
            onClick={handleSwitchToDeveloper}
            className="inline-flex w-full items-center justify-center rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
          >
            Register as Developer →
          </button>
        </div>
      </form>
    </div>
  );
}
