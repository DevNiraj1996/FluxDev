"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Spinner } from "@/components/shared/Spinner";
import { redirectToRolePortal } from "@/utils/role-routing";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { status, user } = useAuth();

  useEffect(() => {
    if (status === "guest") {
      const next = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
      router.replace(`/login${next}`);
    }

    if (status === "authenticated" && user && user.role !== "developer") {
      redirectToRolePortal(user.role);
    }
  }, [pathname, router, status, user]);

  if (
    status === "loading" ||
    status === "guest" ||
    (status === "authenticated" && user?.role !== "developer")
  ) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner label="Preparing your workspace" />
      </div>
    );
  }

  return <>{children}</>;
}
