"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { redirectToRolePortal } from "@/utils/role-routing";

export function PortalGate({ children }: { children: React.ReactNode }) {
  const { status, user, signIn, signOut } = useAuth();
  const [email, setEmail] = useState("recruiter@example.com");
  const [password, setPassword] = useState("password123");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "authenticated" && user && user.role !== "recruiter") {
      redirectToRolePortal(user.role);
    }
  }, [status, user]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const signedInUser = await signIn({ email, password });
      if (signedInUser.role !== "recruiter") {
        redirectToRolePortal(signedInUser.role);
      }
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

  if (status === "authenticated" && user?.role === "recruiter") {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
            Recruiter Portal
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">
            Recruiter workspace ready
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Signed in as {user.name} ({user.email}).
          </p>
          <button
            onClick={signOut}
            className="mt-5 inline-flex items-center justify-center rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
          >
            Sign out
          </button>
        </div>
        {children}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
        Recruiter Portal
      </p>
      <h1 className="mt-3 text-2xl font-semibold text-slate-900">Sign in as recruiter</h1>
      <p className="mt-2 text-sm text-slate-600">
        Only recruiter accounts can stay in this portal.
      </p>
      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        ) : null}
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-900">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 outline-none transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-[var(--accent)]"
            required
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-strong)] disabled:pointer-events-none disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}