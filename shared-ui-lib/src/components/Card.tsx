import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'outlined' | 'muted';
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    { className = '', children, variant = 'default', interactive = false, ...props },
    ref,
  ) => {
    const variantClasses = {
      default:
        'bg-white border border-[var(--line)] shadow-sm hover:shadow-md hover:border-[var(--line-strong)]',
      elevated: 'bg-white border border-transparent shadow-lg',
      outlined: 'bg-[var(--surface-muted)] border border-[var(--line-strong)]',
      muted: 'bg-[var(--surface-alt)] border border-[var(--line-subtle)]',
    };

    const interactiveClass = interactive
      ? 'hover:shadow-lg hover:-translate-y-1 cursor-pointer transition-all duration-200'
      : '';

    return (
      <div
        ref={ref}
        className={`rounded-lg transition-all duration-200 ${variantClasses[variant]} ${interactiveClass} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = 'Card';

export const CardHeader = ({
  className = '',
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <div className={`px-6 py-4 border-b border-[var(--line-subtle)] ${className}`}>
    {children}
  </div>
);

export const CardBody = ({
  className = '',
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => <div className={`px-6 py-4 ${className}`}>{children}</div>;

export const CardFooter = ({
  className = '',
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <div
    className={`px-6 py-3 border-t border-[var(--line-subtle)] bg-[var(--surface-muted)] rounded-b-lg ${className}`}
  >
    {children}
  </div>
);
