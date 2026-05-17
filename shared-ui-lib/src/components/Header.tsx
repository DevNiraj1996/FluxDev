'use client';

import React, { useState } from 'react';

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
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="px-4 sm:px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        {/* Left: Logo/Title */}
        <div className="flex items-center gap-4">
          <button
            onClick={onDrawerToggle}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Toggle navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              F
            </div>
            <span className="hidden sm:inline font-bold text-slate-900">FluxDev</span>
          </div>

          {title && <h1 className="text-lg font-medium text-slate-900 hidden md:block">{title}</h1>}
        </div>

        {/* Center: Custom content */}
        {rightContent && <div className="hidden md:flex flex-1 justify-center">{rightContent}</div>}

        {/* Right: User Menu */}
        <div className="flex items-center gap-3">
          {userName && (
            <div className="hidden sm:flex items-center gap-2">
              {userAvatar ? (
                <img src={userAvatar} alt={userName} className="w-8 h-8 rounded-full" />
              ) : (
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {userName.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="text-sm text-slate-700">{userName}</span>
            </div>
          )}

          {onSignOut && (
            <button
              onClick={onSignOut}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600"
              aria-label="Sign out"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
