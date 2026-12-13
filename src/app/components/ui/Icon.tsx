import type { CSSProperties } from "react";

import { cn } from "@/lib/cn";

export type IconName =
  | "home"
  | "users"
  | "user"
  | "bell"
  | "search"
  | "plus"
  | "arrow-right"
  | "arrow-left"
  | "chevron-right"
  | "chevron-left"
  | "phone"
  | "mail"
  | "clock"
  | "calendar"
  | "calendar-check"
  | "ticket"
  | "chart"
  | "settings"
  | "logout"
  | "check"
  | "check-circle"
  | "alert"
  | "x"
  | "menu"
  | "sparkle"
  | "shield"
  | "lock"
  | "list"
  | "eye"
  | "trend-up";

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
  label?: string;
};

/**
 * Renders an icon from `public/icons/*.svg` as a CSS mask, so it inherits the
 * surrounding text colour and stays crisp at any size.
 */
export function Icon({ name, size = 18, className, label }: IconProps) {
  const style = {
    width: size,
    height: size,
    "--u-icon-url": `url("/icons/${name}.svg")`,
  } as CSSProperties;

  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      className={cn("u-icon", className)}
      style={style}
    />
  );
}
