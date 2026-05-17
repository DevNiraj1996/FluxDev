"use client";

import { useEffect, useState } from "react";
import { adminApi, type AnalyticsOverview } from "@/services/api";

export function AnalyticsPanel() {
  const [analytics, setAnalytics] = useState<AnalyticsOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await adminApi.getAnalytics();
        setAnalytics(response);
      } catch (loadError) {
        const message =
          loadError instanceof Error
            ? loadError.message
            : "Failed to load analytics overview.";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    }

    void load();
  }, []);

  return (
    <section className="rounded-2xl border border-black/10 bg-white p-6">
      <h2 className="text-xl font-semibold text-slate-900">Analytics Overview</h2>
      <p className="mt-2 text-sm text-slate-600">
        Live platform metrics from admin analytics APIs.
      </p>

      {error ? (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {isLoading ? (
        <p className="mt-4 text-sm text-slate-600">Loading analytics...</p>
      ) : null}

      {analytics ? (
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <article className="rounded-xl border border-black/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
              Users
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{analytics.users.total}</p>
            <p className="mt-2 text-xs text-slate-600">
              Dev {analytics.users.developer} | Recruiter {analytics.users.recruiter} | Admin {analytics.users.admin}
            </p>
          </article>

          <article className="rounded-xl border border-black/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
              Conversations
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {analytics.messaging.conversationsTotal}
            </p>
            <p className="mt-2 text-xs text-slate-600">Total recruiter-developer threads</p>
          </article>

          <article className="rounded-xl border border-black/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
              Messages
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{analytics.messaging.messagesTotal}</p>
            <p className="mt-2 text-xs text-slate-600">Total exchanged messages</p>
          </article>

          <article className="rounded-xl border border-black/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
              Themes
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{analytics.themes.total}</p>
            <p className="mt-2 text-xs text-slate-600">Managed admin themes</p>
          </article>
        </div>
      ) : null}
    </section>
  );
}