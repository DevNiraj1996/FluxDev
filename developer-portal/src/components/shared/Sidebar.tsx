"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/messages", label: "Messages" },
  { href: "/resume", label: "Resume" },
  { href: "/settings/profile", label: "Settings" },
  { href: "/analytics", label: "Analytics" },
  { href: "/notifications", label: "Notifications" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="panel h-fit w-full p-4 lg:sticky lg:top-6 lg:w-72">
      <div className="mb-4 rounded-2xl bg-[var(--surface-strong)] p-4">
        <p className="text-sm font-semibold text-[var(--accent-strong)]">Current focus</p>
        <p className="mt-2 text-sm text-black/70">
          Authentication and route foundation are in place. Portfolio and resume forms can now be filled in next.
        </p>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-[var(--accent)] text-white"
                  : "text-black/70 hover:bg-black/5"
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
