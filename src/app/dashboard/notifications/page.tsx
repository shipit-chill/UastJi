import { Suspense } from "react";

import type { Metadata } from "next";
import { connection } from "next/server";

import { Icon } from "@/app/components/ui/Icon";
import { notifications as notificationsContent } from "@/content/notifications";

import NotificationsList from "./components/NotificationsList";
import SubscribeData from "./components/SubscribeData";

export const metadata: Metadata = {
  title: notificationsContent.meta.title,
  description: notificationsContent.meta.description,
};

const NotificationsPage = async () => {
  await connection();

  return (
    <>
      <header className="u-page-head">
        <div className="u-page-head__text">
          <p className="u-eyebrow">{notificationsContent.kicker}</p>
          <h1 className="u-page-title">{notificationsContent.title}</h1>
          <p className="u-lead">{notificationsContent.lead}</p>
        </div>
      </header>

      <div className="mt-6 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="history-heading">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="u-h3">{notificationsContent.historyTitle}</h2>
              <p className="mt-1 text-[0.78rem] text-[var(--u-color-subtle)]">
                {notificationsContent.historySubtitle}
              </p>
            </div>
            <span className="u-chip u-chip--brand">
              <Icon name="bell" size={13} />
              {notificationsContent.title}
            </span>
          </div>

          <div className="mt-4">
            <Suspense fallback={<NotificationsSkeleton />}>
              <NotificationsList />
            </Suspense>
          </div>
        </section>

        <aside className="u-card u-card--pad">
          <Suspense fallback={<SubscribeSkeleton />}>
            <SubscribeData />
          </Suspense>
        </aside>
      </div>
    </>
  );
};

function NotificationsSkeleton() {
  return (
    <ul className="space-y-3" aria-hidden="true">
      {[0, 1, 2].map((item) => (
        <li key={item} className="u-card p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 animate-pulse rounded-full bg-[var(--u-color-canvas-2)]" />
              <div className="space-y-2">
                <span className="block h-3.5 w-32 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
                <span className="block h-3 w-24 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
              </div>
            </div>
            <span className="h-6 w-24 animate-pulse rounded-full bg-[var(--u-color-canvas-2)]" />
          </div>
          <span className="mt-4 block h-16 w-full animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
        </li>
      ))}
    </ul>
  );
}

function SubscribeSkeleton() {
  return (
    <div className="space-y-4" aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="h-10 w-10 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
        <div className="space-y-2">
          <span className="block h-4 w-36 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
          <span className="block h-3 w-28 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        </div>
      </div>
      <span className="block h-14 w-full animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
      <span className="block h-10 w-full animate-pulse rounded-lg bg-[var(--u-color-canvas-2)]" />
    </div>
  );
}

export default NotificationsPage;
