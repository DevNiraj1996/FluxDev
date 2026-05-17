"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { redirectToRolePortal } from "@/utils/role-routing";

export function RecruiterProtectedRoute({ children }: { children: React.ReactNode }) {
  const { status, user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (status !== "authenticated" || !user) {
      if (status === "guest") {
        const next = encodeURIComponent(pathname || "/dashboard");
        router.replace(`/login/recruiter?next=${next}`);
      }
      return;
    }

    if (user.role !== "recruiter") {
      redirectToRolePortal(user.role);
    }
  }, [pathname, router, status, user]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-8 text-center shadow-sm">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-[var(--accent)]" />
          <p className="text-slate-600">Checking your recruiter access...</p>
        </div>
      </div>
    );
  }

  if (status !== "authenticated" || user?.role !== "recruiter") {
    return null;
  }

  return <>{children}</>;
}
