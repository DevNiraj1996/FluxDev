"use client";

interface DrawerItem {
  id: string;
  label: string;
  icon?: string;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  divider?: boolean;
}

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: DrawerItem[];
  basePath?: string;
}

interface SidebarProps {
  items: DrawerItem[];
  className?: string;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  basePath?: string;
}

const normalizeBasePath = (basePath?: string) => basePath?.replace(/\/$/, "") ?? "";

const withBasePath = (pathname: string, basePath?: string) => {
  const normalizedBasePath = normalizeBasePath(basePath);

  if (!normalizedBasePath) {
    return pathname;
  }

  if (pathname.startsWith("http://") || pathname.startsWith("https://")) {
    return pathname;
  }

  if (pathname === "/") {
    return normalizedBasePath;
  }

  return `${normalizedBasePath}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
};

export const Drawer = ({ isOpen, onClose, items, basePath }: DrawerProps) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-40 md:hidden"
          onClick={onClose}
        />
      )}

      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-64 transform bg-white shadow-lg transition-transform duration-300
          md:hidden
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex h-full flex-col">
          <div className="sticky top-0 flex items-center justify-between border-b border-[var(--line)] bg-white p-4">
            <h2 className="font-bold text-[var(--gray-900)]">Navigation</h2>
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-[var(--gray-600)] transition-all hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              aria-label="Close drawer"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {items.map((item) => {
                if (item.divider) {
                  return <li key={item.id} className="my-4 border-t border-[var(--line-subtle)]" />;
                }

                return (
                  <li key={item.id}>
                    {item.href ? (
                      <a
                        href={withBasePath(item.href, basePath)}
                        className={`
                          flex items-center gap-3 rounded-lg px-4 py-2.5 font-medium transition-all
                          ${
                            item.active
                              ? "bg-[var(--primary-lightest)] text-[var(--primary)] border-l-4 border-[var(--primary)]"
                              : "text-[var(--gray-600)] hover:bg-[var(--surface-alt)]"
                          }
                        `}
                        onClick={() => {
                          item.onClick?.();
                          onClose();
                        }}
                      >
                        {item.icon && <span className="flex-shrink-0 text-lg">{item.icon}</span>}
                        {item.label}
                      </a>
                    ) : (
                      <button
                        onClick={() => {
                          item.onClick?.();
                          onClose();
                        }}
                        className={`
                          w-full rounded-lg px-4 py-2.5 text-left font-medium transition-all
                          flex items-center gap-3
                          ${
                            item.active
                              ? "bg-[var(--primary-lightest)] text-[var(--primary)] border-l-4 border-[var(--primary)]"
                              : "text-[var(--gray-600)] hover:bg-[var(--surface-alt)]"
                          }
                        `}
                      >
                        {item.icon && <span className="flex-shrink-0 text-lg">{item.icon}</span>}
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

export const Sidebar = ({
  items,
  className = "",
  collapsed = false,
  onToggleCollapse,
  basePath,
}: SidebarProps) => {
  return (
    <aside
      className={`hidden flex-col border-r border-[var(--line)] bg-white transition-all duration-200 md:flex ${
        collapsed ? "w-20" : "w-72"
      } ${className}`}
    >
      {onToggleCollapse && (
        <div className="border-b border-[var(--line)] p-2">
          <button
            type="button"
            onClick={onToggleCollapse}
            className="flex w-full items-center justify-center rounded-lg p-2 text-[var(--gray-600)] transition-all hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={collapsed ? "M13 5l7 7-7 7M5 5l7 7-7 7" : "M11 19l-7-7 7-7m8 14l-7-7 7-7"}
              />
            </svg>
          </button>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {items.map((item) => {
            if (item.divider) {
              return <li key={item.id} className="my-4 border-t border-[var(--line-subtle)]" />;
            }

            return (
              <li key={item.id}>
                {item.href ? (
                  <a
                    href={withBasePath(item.href, basePath)}
                    className={`
                      flex items-center rounded-lg px-4 py-2.5 font-medium transition-all
                      ${collapsed ? "justify-center" : "gap-3"}
                      ${
                        item.active
                          ? "bg-[var(--primary-lightest)] text-[var(--primary)] border-l-4 border-[var(--primary)]"
                          : "text-[var(--gray-600)] hover:bg-[var(--surface-alt)]"
                      }
                    `}
                    onClick={item.onClick}
                    title={collapsed ? item.label : undefined}
                  >
                    {item.icon && <span className="flex-shrink-0 text-lg">{item.icon}</span>}
                    {!collapsed && item.label}
                  </a>
                ) : (
                  <button
                    onClick={item.onClick}
                    className={`
                      w-full rounded-lg px-4 py-2.5 text-left font-medium transition-all
                      flex items-center
                      ${collapsed ? "justify-center" : "gap-3"}
                      ${
                        item.active
                          ? "bg-[var(--primary-lightest)] text-[var(--primary)] border-l-4 border-[var(--primary)]"
                          : "text-[var(--gray-600)] hover:bg-[var(--surface-alt)]"
                      }
                    `}
                    title={collapsed ? item.label : undefined}
                  >
                    {item.icon && <span className="flex-shrink-0 text-lg">{item.icon}</span>}
                    {!collapsed && item.label}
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