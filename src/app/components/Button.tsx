import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

const variantClasses = {
  primary: "u-btn--primary",
  secondary: "u-btn--secondary",
  soft: "u-btn--soft",
  danger: "u-btn--danger",
  ghost: "u-btn--ghost",
} as const;

const sizeClasses = {
  sm: "u-btn--sm",
  md: "",
  lg: "u-btn--lg",
} as const;

export type ButtonVariant = keyof typeof variantClasses;
export type ButtonSize = keyof typeof sizeClasses;

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = "",
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "u-btn",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "u-btn--block",
        className,
      )}
      {...props}
    >
      {loading ? <span aria-hidden="true" className="u-spinner" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
}
