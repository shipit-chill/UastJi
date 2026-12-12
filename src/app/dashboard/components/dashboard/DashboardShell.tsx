"use client";

import { Suspense, useState } from "react";

import Link from "next/link";

import SignOutButton from "@/app/components/SignOutButton";
import { Icon } from "@/app/components/ui/Icon";
import { Logo } from "@/app/components/ui/Logo";
import { dashboard as dashboardContent } from "@/content/dashboard";
import { NavItem } from "./NavItem";

export default function DashboardShell({
  children,
  userSlot,
}: {
  children: React.ReactNode;
  userSlot: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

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
         
          <Suspense fallback={"Загрузка..."}>
            <NavItem closeMenu={closeMenu} />
          </Suspense>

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
