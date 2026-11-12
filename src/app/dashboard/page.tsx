import type { Metadata } from "next";
import UserData from "./UserData";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 flex-col gap-6">
      <h1 className="text-4xl font-bold tracking-wide text-slate-900">
        DASHBOARD
      </h1>

      <Suspense fallback={"Загрузка данных..."}>
        <UserData />
      </Suspense>
    </main>
  );
}
