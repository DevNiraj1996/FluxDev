'use client';

import { useState } from 'react';
import { PortalGate } from "@/components/auth/PortalGate";
import { Header, Drawer, Sidebar } from "@/components/shared/Navigation";
import { useAuth } from "@/hooks/useAuth";
import { usePathname, useRouter } from "next/navigation";

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', href: '/admin', icon: '📊' },
  { id: 'analytics', label: 'Analytics', href: '/admin/analytics', icon: '📈' },
  { id: 'themes', label: 'Theme Management', href: '/admin/themes', icon: '🎨' },
  { id: 'signout', label: 'Sign Out', icon: '🚪', divider: true },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = () => {
    signOut();
    router.push('/admin');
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
    <PortalGate>
      <div className="min-h-screen bg-slate-50">
        <Header
          title="Admin Dashboard"
          onDrawerToggle={() => setIsDrawerOpen(!isDrawerOpen)}
          userName={user?.name || 'Admin'}
          onSignOut={handleSignOut}
        />

        <div className="flex">
          {/* Mobile Drawer */}
          <Drawer
            isOpen={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
            items={navItems}
          />

          {/* Desktop Sidebar */}
          <Sidebar items={navItems} className="sticky top-20 h-[calc(100vh-80px)]" />

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </PortalGate>
  );
}
