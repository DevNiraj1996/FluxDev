"use client";

import { useRouter } from "next/navigation";
import { getRecruiterPortalUrl } from "@/utils/portal-links";
import { Button } from "@/components/shared/Button";

export function LandingPage() {
  const router = useRouter();

  const handleRecruiterPortalRedirect = () => {
    const recruiterUrl = getRecruiterPortalUrl();
    window.open(recruiterUrl, "_blank");
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-50 text-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(180,83,9,0.16),_transparent_36%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.10),_transparent_32%)]" />
      <nav className="relative border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
              Developer Portal
            </p>
            <h1 className="mt-1 text-xl font-bold text-slate-900">DevFlow</h1>
          </div>
          <button
            onClick={handleRecruiterPortalRedirect}
            className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
          >
            Recruiter portal
          </button>
        </div>
      </nav>

      <main className="relative mx-auto flex min-h-[calc(100vh-73px)] max-w-6xl flex-col items-center px-6 py-16 lg:py-20">
        <div className="grid w-full gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)] shadow-sm">
              Portfolio-first hiring
            </p>
            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Showcase your work to recruiters who are ready to hire.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Build a polished developer profile, publish your resume, and keep your strongest projects visible in one clean workspace.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => router.push("/register/developer")}
                className="rounded-md px-6 py-3 text-base shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                Start your developer portfolio
              </Button>
              <button
                onClick={handleRecruiterPortalRedirect}
                className="inline-flex items-center justify-center rounded-md border border-[var(--line)] bg-white px-6 py-3 text-base font-semibold text-[var(--foreground)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
              >
                Looking for developers?
              </button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <p className="text-2xl font-bold text-[var(--accent)]">10K+</p>
                <p className="mt-2 text-sm text-slate-600">Active developers</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <p className="text-2xl font-bold text-[var(--accent)]">500+</p>
                <p className="mt-2 text-sm text-slate-600">Top recruiters</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <p className="text-2xl font-bold text-[var(--accent)]">95%</p>
                <p className="mt-2 text-sm text-slate-600">Match rate</p>
              </div>
            </div>
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/70">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              What you can publish
            </p>
            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Portfolio projects</p>
                <p className="mt-1 text-sm text-slate-600">Highlight case studies, demos, and shipped work.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Resume summary</p>
                <p className="mt-1 text-sm text-slate-600">Keep your experience readable and up to date.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Visibility controls</p>
                <p className="mt-1 text-sm text-slate-600">Choose what recruiters can see at a glance.</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-16 flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
          <div>
            <p className="text-sm font-semibold text-slate-900">Already have an account?</p>
            <p className="text-sm text-slate-600">Return to your dashboard or sign in to continue.</p>
          </div>
          <Button variant="secondary" onClick={() => router.push("/login")} className="rounded-md px-5 py-2.5">
            Sign in
          </Button>
        </div>
      </main>
    </div>
  );
}
