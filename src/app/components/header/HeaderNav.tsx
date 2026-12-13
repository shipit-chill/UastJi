import Link from "next/link";

import { landing } from "@/content/landing";

export default function HeaderNav() {
  return (
    <nav aria-label="Основная навигация" className="u-topnav">
      {landing.nav.map((item) => (
        <Link key={item.label} href={item.href} className="u-topnav__link">
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
