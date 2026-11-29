import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import EnablePushButton from "../components/EnablePushButton";
import UserData from "./UserData";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Дашборд",
};

export default async function DashboardPage() {
   await connection();
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <header className="space-y-2">
        <p className="text-sm font-medium text-blue-600">UastJi</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Дашборд
        </h1>
        <p className="text-slate-600">
          Кратко о вашем аккаунте и быстрый доступ к клиентам.
        </p>
      </header>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Suspense fallback={<ProfileSkeleton />}>
            <UserData />
          </Suspense>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Быстрые действия
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Перейдите к работе с клиентами.
          </p>

          <div className="mt-5 space-y-3">
            <Link
              href="/dashboard/clients"
              className="flex items-center justify-between rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              Клиенты
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/"
              className="flex items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              На главную
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <p className="text-sm font-semibold text-slate-900">
              Push-уведомления
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Напоминания о заканчивающихся абонементах.
            </p>
            <div className="mt-3">
              <EnablePushButton />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 animate-pulse rounded-full bg-slate-100" />
        <div className="space-y-2">
          <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
          <div className="h-3 w-32 animate-pulse rounded bg-slate-100" />
        </div>
      </div>
      <div className="mt-6 space-y-3">
        <div className="h-12 animate-pulse rounded-xl bg-slate-100" />
        <div className="h-12 animate-pulse rounded-xl bg-slate-100" />
        <div className="h-12 animate-pulse rounded-xl bg-slate-100" />
      </div>
    </div>
  );
}
