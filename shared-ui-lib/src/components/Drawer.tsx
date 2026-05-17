'use client';

import React from 'react';

interface DrawerItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  divider?: boolean;
}

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: DrawerItem[];
}

export const Drawer = ({ isOpen, onClose, items }: DrawerProps) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Drawer Panel */}
      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300
          lg:hidden
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-slate-200">
            <h2 className="font-bold text-slate-900">Navigation</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Close drawer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {items.map((item) => {
                if (item.divider) {
                  return <li key={item.id} className="my-4 border-t border-slate-200" />;
                }

                return (
                  <li key={item.id}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className={`
                          flex items-center gap-3 px-4 py-2 rounded-lg transition-colors
                          ${
                            item.active
                              ? 'bg-blue-100 text-blue-700 font-medium'
                              : 'text-slate-600 hover:bg-slate-100'
                          }
                        `}
                        onClick={onClose}
                      >
                        {item.icon && <span className="flex-shrink-0 w-5 h-5">{item.icon}</span>}
                        {item.label}
                      </a>
                    ) : (
                      <button
                        onClick={() => {
                          item.onClick?.();
                          onClose();
                        }}
                        className={`
                          w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-left
                          ${
                            item.active
                              ? 'bg-blue-100 text-blue-700 font-medium'
                              : 'text-slate-600 hover:bg-slate-100'
                          }
                        `}
                      >
                        {item.icon && <span className="flex-shrink-0 w-5 h-5">{item.icon}</span>}
                        {item.label}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};

export const Sidebar = ({ items, className = '' }: { items: DrawerItem[]; className?: string }) => {
  return (
    <aside className={`hidden lg:flex flex-col w-72 bg-white border-r border-slate-200 rounded-lg overflow-hidden ${className}`}>
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {items.map((item) => {
            if (item.divider) {
              return <li key={item.id} className="my-4 border-t border-slate-200" />;
            }

            return (
              <li key={item.id}>
                {item.href ? (
                  <a
                    href={item.href}
                    className={`
                      flex items-center gap-3 px-4 py-2 rounded-lg transition-colors
                      ${
                        item.active
                          ? 'bg-blue-100 text-blue-600 font-medium'
                          : 'text-slate-600 hover:bg-slate-100'
                      }
                    `}
                  >
                    {item.icon && <span className="flex-shrink-0 w-5 h-5">{item.icon}</span>}
                    {item.label}
                  </a>
                ) : (
                  <button
                    onClick={item.onClick}
                    className={`
                      w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-left
                      ${
                        item.active
                          ? 'bg-blue-100 text-blue-600 font-medium'
                          : 'text-slate-600 hover:bg-slate-100'
                      }
                    `}
                  >
                    {item.icon && <span className="flex-shrink-0 w-5 h-5">{item.icon}</span>}
                    {item.label}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};
