import { Suspense } from "react";

import Link from "next/link";

import NavFallback from "./NavFallback";
import SessionLinks from "./SessionLinks";
import { linkClass } from "./styles";

export default function HeaderNav() {
  return (
    <nav
      aria-label="Основная навигация"
      className="flex flex-wrap items-center gap-1 text-sm"
    >
      <Link href="/" className={linkClass}>
        Главная
      </Link>
      <Suspense fallback={<NavFallback />}>
        <SessionLinks />
      </Suspense>
    </nav>
  );
}
