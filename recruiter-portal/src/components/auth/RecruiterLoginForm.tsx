"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getDeveloperPortalUrl } from "@/utils/portal-links";
import { redirectToRolePortal } from "@/utils/role-routing";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type RecruiterLoginFormProps = {
  nextPath?: string;
};

export function RecruiterLoginForm({ nextPath = "/dashboard" }: RecruiterLoginFormProps) {
  const router = useRouter();
  const { signIn } = useAuth();

  const [email, setEmail] = useState("recruiter@example.com");
  const [password, setPassword] = useState("password123");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const user = await signIn({ email, password });

      if (user.role !== "recruiter") {
        redirectToRolePortal(user.role);
        return;
      }

      router.push(nextPath);
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to sign in with current backend response.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleSwitchToDeveloper() {
    const developerPortalUrl = getDeveloperPortalUrl();
    window.open(developerPortalUrl, "_blank");
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <div className="flex flex-col gap-2">
          <Label htmlFor="recruiter-login-email">Email</Label>
          <Input
            id="recruiter-login-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="recruiter-login-password">Password</Label>
          <Input
            id="recruiter-login-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <Button type="submit" disabled={isSubmitting} className="mt-2">
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>

        <p className="text-sm text-slate-600">
          New recruiter?{" "}
          <Link href="/register/recruiter" className="font-semibold text-[var(--accent-strong)]">
            Create account
          </Link>
        </p>

        <div className="border-t border-slate-200 pt-4">
          <p className="mb-3 text-sm text-slate-600">
            Are you a developer and not a recruiter?
          </p>
          <button
            type="button"
            onClick={handleSwitchToDeveloper}
            className="inline-flex w-full items-center justify-center rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
          >
            Open Developer Portal
          </button>
        </div>
      </form>
    </div>
  );
}
