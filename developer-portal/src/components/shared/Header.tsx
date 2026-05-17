"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/shared/Button";

export function Header() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  function handleSignOut() {
    signOut();
    router.replace("/login");
  }

  return (
    <header className="border-b border-[var(--line)] bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            Developer Portal
          </p>
          <h1 className="headline-serif text-2xl text-[var(--accent-strong)]">
            Build and publish your developer story.
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden rounded-full border border-[var(--line)] px-3 py-1 text-sm text-black/65 sm:block">
            API {process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api"}
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold">{user?.name ?? "Developer"}</p>
            <p className="text-xs text-black/55">{user?.email ?? "Not signed in"}</p>
          </div>
          <Button variant="secondary" onClick={handleSignOut}>
            Sign out
          </Button>
        </div>
      </div>
    </header>
  );
}
