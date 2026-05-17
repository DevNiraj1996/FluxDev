"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { redirectToRolePortal } from "@/utils/role-routing";

export function PortalGate({ children }: { children: React.ReactNode }) {
  const { status, user, signIn, signOut } = useAuth();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("password123");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "authenticated" && user && user.role !== "admin") {
      redirectToRolePortal(user.role);
    }
  }, [status, user]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const signedInUser = await signIn({ email, password });
      if (signedInUser.role !== "admin") {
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

  if (status === "authenticated" && user?.role === "admin") {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-black/10 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-700">
            Admin Dashboard
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">
            Admin workspace ready
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Signed in as {user.name} ({user.email}).
          </p>
          <button
            onClick={signOut}
            className="mt-5 rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            Sign out
          </button>
        </div>
        {children}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-700">
        Admin Dashboard
      </p>
      <h1 className="mt-3 text-2xl font-semibold text-slate-900">Sign in as admin</h1>
      <p className="mt-2 text-sm text-slate-600">
        Only admin accounts can stay in this portal.
      </p>
      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        ) : null}
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-xl border border-black/10 px-3 py-2 outline-none focus:border-indigo-700"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="rounded-xl border border-black/10 px-3 py-2 outline-none focus:border-indigo-700"
            required
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-indigo-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-800 disabled:opacity-60"
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}