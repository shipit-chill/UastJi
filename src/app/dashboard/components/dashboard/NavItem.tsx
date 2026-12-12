"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon} from "@/app/components/ui/Icon";
import { navItems, TNavItem } from "./nav-items";

export function NavItem({
  closeMenu,
}: {
  closeMenu: () => void;
}) {
  const pathname = usePathname();

  const isActive = (item: TNavItem) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href);

  return (
    <>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="app-nav__link"
          data-active={isActive(item)}
          onClick={closeMenu}
        >
          <Icon name={item.icon} />
          {item.label}
        </Link>
      ))}
    </>
  );
}
