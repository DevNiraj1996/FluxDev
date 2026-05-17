"use client";

import { useRouter } from "next/navigation";
import { getDeveloperPortalUrl } from "@/utils/portal-links";
import { Button } from "@/components/shared/Button";

export function LandingPage() {
  const router = useRouter();

  const handleDeveloperPortalRedirect = () => {
    const developerUrl = getDeveloperPortalUrl();
    window.open(developerUrl, "_blank");
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-zinc-50 text-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.16),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(15,23,42,0.08),_transparent_30%)]" />
      <nav className="relative border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
              Recruiter Portal
            </p>
            <h1 className="mt-1 text-xl font-bold text-slate-900">DevFlow Recruiter</h1>
          </div>
          <button
            onClick={handleDeveloperPortalRedirect}
            className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
          >
            Developer portal
          </button>
        </div>
      </nav>

      <main className="relative mx-auto flex min-h-[calc(100vh-73px)] max-w-6xl flex-col items-center px-6 py-16 lg:py-20">
        <div className="grid w-full gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <aside className="order-2 rounded-2xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/70 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              Hiring workflow
            </p>
            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Search fast</p>
                <p className="mt-1 text-sm text-slate-600">Filter candidates with focused recruiter tools.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Keep it organized</p>
                <p className="mt-1 text-sm text-slate-600">Track conversations, notes, and next steps in one place.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Move confidently</p>
                <p className="mt-1 text-sm text-slate-600">Surface the right developers without visual clutter.</p>
              </div>
            </div>
          </aside>

          <div className="order-1 max-w-2xl lg:order-2 lg:pl-8">
            <p className="inline-flex rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)] shadow-sm">
              Candidate pipeline
            </p>
            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Find and hire top developers with a calm, focused workspace.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Access a curated pool of developers, review profiles, and manage outreach without fighting a dark interface or low-contrast UI.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => router.push("/register/recruiter")}
                className="rounded-md px-6 py-3 text-base shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                Register as recruiter
              </Button>
              <Button
                variant="secondary"
                onClick={() => router.push("/login/recruiter")}
                className="rounded-md px-6 py-3 text-base shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                Sign in
              </Button>
              <button
                onClick={handleDeveloperPortalRedirect}
                className="inline-flex items-center justify-center rounded-md border border-[var(--line)] bg-white px-6 py-3 text-base font-semibold text-[var(--foreground)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
              >
                Looking to build your portfolio?
              </button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <p className="text-2xl font-bold text-[var(--accent)]">10K+</p>
                <p className="mt-2 text-sm text-slate-600">Available developers</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <p className="text-2xl font-bold text-[var(--accent)]">500+</p>
                <p className="mt-2 text-sm text-slate-600">Active recruiters</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <p className="text-2xl font-bold text-[var(--accent)]">48h</p>
                <p className="mt-2 text-sm text-slate-600">Average hire time</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
          <div>
            <p className="text-sm font-semibold text-slate-900">Already have an account?</p>
            <p className="text-sm text-slate-600">Sign in to continue your recruiter workflow.</p>
          </div>
          <Button variant="secondary" onClick={() => router.push("/login/recruiter")} className="rounded-md px-5 py-2.5">
            Sign in
          </Button>
        </div>
      </main>
    </div>
  );
}
