'use client';

import { useState } from 'react';
import { RecruiterProtectedRoute } from "@/components/auth/RecruiterProtectedRoute";
import { Header, Drawer, Sidebar } from "@/components/shared/Navigation";
import { useAuth } from "@/hooks/useAuth";
import { usePathname, useRouter } from "next/navigation";

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: '📊' },
  { id: 'candidates', label: 'Candidates', href: '/dashboard/candidates', icon: '👥' },
  { id: 'messages', label: 'Messages', href: '/dashboard/messages', icon: '💬' },
  { id: 'profile', label: 'Profile', href: '/dashboard/profile', icon: '🏢' },
  { id: 'signout', label: 'Sign Out', icon: '🚪', divider: true },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";

  const handleSignOut = () => {
    signOut();
    router.push('/login/recruiter');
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
    <RecruiterProtectedRoute>
      <div className="min-h-screen bg-slate-50">
        <Header
          title="Recruiter Dashboard"
          onDrawerToggle={() => setIsDrawerOpen(!isDrawerOpen)}
          userName={user?.name || 'Recruiter'}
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
            className="sticky top-20 h-[calc(100vh-80px)]"
            collapsed={isSidebarCollapsed}
            onToggleCollapse={() => setIsSidebarCollapsed((previous) => !previous)}
            basePath={basePath}
          />

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </RecruiterProtectedRoute>
  );
}
