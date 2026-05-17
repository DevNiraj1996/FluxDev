'use client';

import { useState } from 'react';
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Header, Drawer, Sidebar } from "@/components/shared/Navigation";
import { useAuth } from "@/hooks/useAuth";
import { usePathname, useRouter } from "next/navigation";

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', href: '/', icon: '📊' },
  { id: 'portfolio', label: 'Portfolio', href: '/portfolio', icon: '🎨' },
  { id: 'resume', label: 'Resume', href: '/resume', icon: '📄' },
  { id: 'messages', label: 'Messages', href: '/messages', icon: '💬' },
  { id: 'analytics', label: 'Analytics', href: '/analytics', icon: '📈' },
  { id: 'notifications', label: 'Notifications', href: '/notifications', icon: '🔔' },
  { id: 'settings', label: 'Settings', href: '/settings', icon: '⚙️' },
  { id: 'signout', label: 'Sign Out', icon: '🚪', divider: true },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";

  const handleSignOut = () => {
    signOut();
    router.push('/login');
  };

  const handleNavigationClick = (itemId: string) => {
    if (itemId === 'signout') {
      handleSignOut();
      return;
    }
    setIsDrawerOpen(false);
  };

  const navItems = navigationItems.map((item) => {
    const itemHref = item.href ?? '';
    const isActive =
      item.id !== 'signout' &&
      !!pathname &&
      (pathname === itemHref || pathname.startsWith(`${itemHref}/`));

    return {
      ...item,
      active: isActive,
      onClick: () => handleNavigationClick(item.id),
    };
  });

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[var(--background)]">
        <Header
          title="Developer Dashboard"
          onDrawerToggle={() => setIsDrawerOpen(!isDrawerOpen)}
          userName={user?.name || 'Developer'}
          onSignOut={handleSignOut}
        />

        <div className="flex">
          {/* Mobile Drawer */}
          <Drawer
            isOpen={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
            items={navItems}
            basePath={basePath}
          />

          {/* Desktop Sidebar */}
          <Sidebar
            items={navItems}
            className="sticky top-[65px] h-[calc(100vh-65px)]"
            basePath={basePath}
          />

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto bg-[var(--background-alt)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
