import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
};

const baseClasses =
  "inline-flex items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 rounded-md";

const sizeClasses = {
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2 text-sm gap-2",
  lg: "px-6 py-3 text-base gap-2",
};

const variantClasses = {
  primary:
    "bg-[var(--primary)] text-white hover:bg-[var(--primary-light)] active:bg-[var(--primary-light)] focus-visible:ring-[var(--primary)] shadow-sm hover:shadow-md",
  secondary:
    "border border-[var(--line)] bg-white text-[var(--foreground)] hover:bg-[var(--surface-alt)] active:bg-[var(--surface-strong)] focus-visible:ring-[var(--primary)]",
  ghost:
    "text-[var(--foreground)] hover:bg-[var(--surface-alt)] active:bg-[var(--surface-strong)] focus-visible:ring-[var(--primary)]",
  danger:
    "bg-[var(--danger)] text-white hover:bg-red-700 active:bg-red-700 focus-visible:ring-[var(--danger)] shadow-sm hover:shadow-md",
  success:
    "bg-[var(--success)] text-white hover:bg-green-600 active:bg-green-600 focus-visible:ring-[var(--success)] shadow-sm hover:shadow-md",
};

export function Button({
  className = "",
  variant = "primary",
  size = "md",
  fullWidth = false,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`.trim()}
      {...props}
    />
  );
}