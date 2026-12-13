import { Suspense } from "react";

import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";

import { Icon } from "@/app/components/ui/Icon";
import { dashboard as dashboardContent } from "@/content/dashboard";

import DashboardUserData from "./DashboardUserData";

export const metadata: Metadata = {
  title: dashboardContent.meta.title,
};

export default async function DashboardPage() {
  await connection();

  return (
    <>
      <header className="u-page-head">
        <div className="u-page-head__text">
          <p className="u-eyebrow">{dashboardContent.kicker}</p>
          <h1 className="u-page-title">{dashboardContent.title}</h1>
          <p className="u-lead">{dashboardContent.lead}</p>
        </div>

        <Link href="/dashboard/clients" className="u-btn u-btn--primary">
          <Icon name="plus" size={16} />
          {dashboardContent.quick.clients}
        </Link>
      </header>

      <div className="mt-6 grid items-start gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Suspense fallback={<ProfileSkeleton />}>
            <DashboardUserData />
          </Suspense>
        </div>

        <aside className="u-card u-card--pad">
          <h2 className="u-h3">{dashboardContent.quick.title}</h2>
          <p className="mt-1 text-[0.78rem] text-[var(--u-color-subtle)]">
            {dashboardContent.quick.description}
          </p>

          <div className="mt-4 flex flex-col gap-2.5">
            <Link
              href="/dashboard/clients"
              className="u-card u-card--soft flex items-center gap-3 p-3.5 transition-colors hover:border-[var(--u-color-brand)]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-[var(--u-radius-sm)] bg-[var(--u-color-brand-soft)] text-[var(--u-color-brand)]">
                <Icon name="users" size={17} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.82rem] font-semibold">
                  {dashboardContent.quick.clients}
                </span>
                <span className="mt-0.5 block text-[0.7rem] text-[var(--u-color-subtle)]">
                  {dashboardContent.quick.clientsHint}
                </span>
              </span>
              <Icon
                name="chevron-right"
                size={15}
                className="text-[var(--u-color-faint)]"
              />
            </Link>

            <Link
              href="/dashboard/notifications"
              className="u-card u-card--soft flex items-center gap-3 p-3.5 transition-colors hover:border-[var(--u-color-brand)]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-[var(--u-radius-sm)] bg-[var(--u-color-warning-soft)] text-[var(--u-color-warning)]">
                <Icon name="bell" size={17} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.82rem] font-semibold">
                  {dashboardContent.quick.notifications}
                </span>
                <span className="mt-0.5 block text-[0.7rem] text-[var(--u-color-subtle)]">
                  {dashboardContent.quick.notificationsHint}
                </span>
              </span>
              <Icon
                name="chevron-right"
                size={15}
                className="text-[var(--u-color-faint)]"
              />
            </Link>

            <Link
              href="/"
              className="u-card u-card--soft flex items-center gap-3 p-3.5 transition-colors hover:border-[var(--u-color-brand)]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-[var(--u-radius-sm)] bg-[var(--u-color-violet-soft)] text-[var(--u-color-violet)]">
                <Icon name="home" size={17} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.82rem] font-semibold">
                  {dashboardContent.quick.home}
                </span>
                <span className="mt-0.5 block text-[0.7rem] text-[var(--u-color-subtle)]">
                  {dashboardContent.quick.homeHint}
                </span>
              </span>
              <Icon
                name="chevron-right"
                size={15}
                className="text-[var(--u-color-faint)]"
              />
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}

function ProfileSkeleton() {
  return (
    <div className="u-card u-card--pad" aria-hidden="true">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 animate-pulse rounded-full bg-[var(--u-color-canvas-2)]" />
        <div className="space-y-2">
          <div className="h-4 w-24 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
          <div className="h-3 w-32 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        </div>
      </div>
      <div className="mt-6 space-y-3">
        <div className="h-12 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
        <div className="h-12 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
        <div className="h-12 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
      </div>
    </div>
  );
}
