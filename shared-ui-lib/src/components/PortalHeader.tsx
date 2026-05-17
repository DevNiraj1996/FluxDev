"use client";

import React from "react";

interface HeaderProps {
  title?: string;
  onDrawerToggle?: () => void;
  userAvatar?: string;
  userName?: string;
  onSignOut?: () => void;
  rightContent?: React.ReactNode;
}

export const Header = ({
  title,
  onDrawerToggle,
  userAvatar,
  userName,
  onSignOut,
  rightContent,
}: HeaderProps) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-white shadow-md">
      <div className="flex max-w-full items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onDrawerToggle}
            className="rounded-lg p-2 text-[var(--gray-600)] transition-all hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] md:hidden"
            aria-label="Toggle navigation"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] font-bold text-white shadow-sm">
              F
            </div>
            <span className="hidden font-bold text-[var(--gray-900)] sm:inline">FluxDev</span>
          </div>

          {title && <h1 className="hidden text-lg font-semibold text-[var(--gray-900)] md:block">{title}</h1>}
        </div>

        {rightContent && <div className="hidden flex-1 justify-center md:flex">{rightContent}</div>}

        <div className="flex items-center gap-3">
          {userName && (
            <div className="hidden items-center gap-2 sm:flex">
              {userAvatar ? (
                <img src={userAvatar} alt={userName} className="h-8 w-8 rounded-full object-cover" />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--secondary)] text-sm font-semibold text-white">
                  {userName.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="hidden text-sm font-medium text-[var(--gray-700)] md:inline">{userName}</span>
            </div>
          )}

          {onSignOut && (
            <button
              onClick={onSignOut}
              className="rounded-lg p-2 text-[var(--gray-600)] transition-all hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              aria-label="Sign out"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};