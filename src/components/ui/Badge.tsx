import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

const variants = {
  neutral: "u-badge--neutral",
  success: "u-badge--success",
  warning: "u-badge--warning",
  danger: "u-badge--danger",
  info: "u-badge--info",
  violet: "u-badge--violet",
} as const;

export type BadgeVariant = keyof typeof variants;

export function Badge({
  variant = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span className={cn("u-badge", variants[variant], className)} {...props} />
  );
}
