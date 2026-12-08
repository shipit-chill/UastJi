import { Suspense } from "react";

import type { Metadata } from "next";
import { connection } from "next/server";

import NotificationsList from "./components/NotificationsList";
import SubscribeData from "./components/SubscribeData";

export const metadata: Metadata = {
  title: "Уведомления",
};

const NotificationsPage = async () => {
  await connection();
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <header className="space-y-2">
        <p className="text-sm font-medium text-blue-600">UastJi</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Уведомления
        </h1>
        <p className="text-slate-600">
          История напоминаний и настройки email-рассылки.
        </p>
      </header>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="history-heading">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2
              id="history-heading"
              className="text-lg font-semibold text-slate-900"
            >
              История
            </h2>
            <p className="text-sm text-slate-500">
              Напоминания о заканчивающихся абонементах.
            </p>
          </div>

          <div className="mt-4">
            <Suspense fallback={<NotificationsSkeleton />}>
              <NotificationsList />
            </Suspense>
          </div>
        </section>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <Suspense fallback={<SubscribeSkeleton />}>
            <SubscribeData />
          </Suspense>
        </aside>
      </div>
    </div>
  );
};

function NotificationsSkeleton() {
  return (
    <ul className="space-y-3" aria-hidden="true">
      {[0, 1, 2].map((item) => (
        <li
          key={item}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 animate-pulse rounded-full bg-slate-100" />
              <div className="space-y-2">
                <span className="block h-3.5 w-32 animate-pulse rounded bg-slate-100" />
                <span className="block h-3 w-24 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
            <span className="h-6 w-24 animate-pulse rounded-full bg-slate-100" />
          </div>
          <span className="mt-4 block h-16 w-full animate-pulse rounded-xl bg-slate-50" />
        </li>
      ))}
    </ul>
  );
}

function SubscribeSkeleton() {
  return (
    <div className="space-y-4" aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="h-10 w-10 animate-pulse rounded-xl bg-slate-100" />
        <div className="space-y-2">
          <span className="block h-4 w-36 animate-pulse rounded bg-slate-100" />
          <span className="block h-3 w-28 animate-pulse rounded bg-slate-100" />
        </div>
      </div>
      <span className="block h-14 w-full animate-pulse rounded-xl bg-slate-50" />
      <span className="block h-10 w-full animate-pulse rounded-lg bg-slate-100" />
    </div>
  );
}

export default NotificationsPage;
