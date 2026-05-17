"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { LandingPage } from "@/components/landing/LandingPage";
import { redirectToRolePortal } from "@/utils/role-routing";

export default function Home() {
  const router = useRouter();
  const { status, user } = useAuth();

  useEffect(() => {
    if (status !== "authenticated" || !user) {
      return;
    }

    if (user.role === "recruiter") {
      router.replace("/dashboard");
      return;
    }

    redirectToRolePortal(user.role);
  }, [router, status, user]);

  if (status === "guest") {
    return <LandingPage />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-8 text-center shadow-sm">
        <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-[var(--accent)]"></div>
        <p className="text-slate-600">Loading your recruiter portal...</p>
      </div>
    </div>
  );
}
