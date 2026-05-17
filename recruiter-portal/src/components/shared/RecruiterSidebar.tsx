"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/candidates", label: "Candidates" },
  { href: "/dashboard/messages", label: "Messaging" },
  { href: "/dashboard/profile", label: "Profile" },
];

export function RecruiterSidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="px-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
        Navigation
      </p>
      <nav className="mt-3 flex flex-col gap-1">
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
