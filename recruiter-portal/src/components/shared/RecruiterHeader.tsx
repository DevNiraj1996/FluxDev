"use client";

import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/shared/Button";

export function RecruiterHeader() {
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            Recruiter Portal
          </p>
          <h1 className="text-lg font-semibold text-slate-900">DevFlow Hiring Workspace</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-slate-900">{user?.name ?? "Recruiter"}</p>
            <p className="text-xs text-slate-600">{user?.email ?? "-"}</p>
          </div>
          <Button variant="secondary" onClick={signOut} className="px-3 py-2">
            Sign out
          </Button>
        </div>
      </div>
    </header>
  );
}
