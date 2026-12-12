"use client";

import { useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import SignOutButton from "@/app/components/SignOutButton";
import { Icon, type IconName } from "@/app/components/ui/Icon";
import { Logo } from "@/app/components/ui/Logo";
import { dashboard as dashboardContent } from "@/content/dashboard";

type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  exact?: boolean;
};

const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: dashboardContent.sidebar.dashboard,
    icon: "home",
    exact: true,
  },
  {
    href: "/dashboard/clients",
    label: dashboardContent.sidebar.clients,
    icon: "users",
  },
  {
    href: "/dashboard/notifications",
    label: dashboardContent.sidebar.notifications,
    icon: "bell",
  },
];

export default function DashboardShell({
  children,
  userSlot,
}: {
  children: React.ReactNode;
  userSlot: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  const isActive = (item: NavItem) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href);

  return (
    <div className="app-shell">
      {open ? (
        <button
          type="button"
          aria-label={dashboardContent.topbar.closeMenu}
          className="app-overlay"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <aside className="app-sidebar" data-open={open}>
        <div className="app-sidebar__logo">
          <Logo />
        </div>

        <nav className="app-nav" aria-label="Разделы приложения">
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

          <div className="app-nav__sep" />

          <Link href="/" className="app-nav__link" onClick={closeMenu}>
            <Icon name="arrow-left" />
            {dashboardContent.sidebar.home}
          </Link>

          <SignOutButton
            className="mt-1 w-full justify-start px-3 text-[0.84rem]"
            leftIcon={<Icon name="logout" />}
          >
            {dashboardContent.sidebar.logout}
          </SignOutButton>
        </nav>

        {userSlot}
      </aside>

      <div className="app-main">
        <header className="app-topbar">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              className="app-iconbtn app-menu-btn"
              aria-label={dashboardContent.topbar.menu}
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Icon name="menu" />
            </button>

            <form
              action="/dashboard/clients"
              method="get"
              className="app-search"
              role="search"
            >
              <Icon name="search" size={16} />
              <input
                type="search"
                name="name"
                aria-label={dashboardContent.topbar.searchLabel}
                placeholder={dashboardContent.topbar.searchPlaceholder}
              />
            </form>
          </div>

          <div className="app-topbar__actions">
            <Link
              href="/dashboard/notifications"
              className="app-iconbtn hidden sm:grid"
              aria-label={dashboardContent.sidebar.notifications}
            >
              <Icon name="bell" />
              <span className="app-iconbtn__dot" />
            </Link>

            <Link
              href="/dashboard/clients"
              className="app-iconbtn"
              aria-label={dashboardContent.sidebar.clients}
            >
              <Icon name="plus" />
            </Link>

            <span className="u-avatar u-avatar--brand">U</span>
          </div>
        </header>

        <div className="app-content">{children}</div>
      </div>
    </div>
  );
}
