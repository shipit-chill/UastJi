import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";

type LogoProps = {
  href?: string;
  className?: string;
  priority?: boolean;
};

export function Logo({ href = "/", className, priority = false }: LogoProps) {
  return (
    <Link href={href} className={cn("u-logo", className)} aria-label="UastJi">
      <Image
        src="/brand/uastji-logo.svg"
        alt="UastJi"
        width={755}
        height={173}
        className="u-logo__image"
        priority={priority}
        unoptimized
      />
    </Link>
  );
}

type LogoMarkProps = {
  className?: string;
  size?: number;
  variant?: "mark" | "tile" | "circle";
  alt?: string;
};

const marks = {
  mark: "/brand/uastji-mark.svg",
  tile: "/brand/uastji-mark-tile.svg",
  circle: "/brand/uastji-mark-circle.svg",
} as const;

export function LogoMark({
  className,
  size = 40,
  variant = "mark",
  alt = "",
}: LogoMarkProps) {
  return (
    <Image
      src={marks[variant]}
      alt={alt}
      width={size}
      height={size}
      className={cn("block h-auto w-auto", className)}
      style={{ width: size, height: size }}
      unoptimized
    />
  );
}
