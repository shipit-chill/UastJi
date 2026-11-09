import { auth } from "@/auth/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) return null;

  const formattedDate = session.user.createdAt
    ? new Date(session.user.createdAt).toLocaleDateString("ru-RU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Неизвестно";
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 flex-col gap-6">
      <h1 className="text-4xl font-bold tracking-wide text-slate-900">
        DASHBOARD
      </h1>

      <p className="text-3xl font-bold tracking-wide text-slate-900">
        {session?.user?.email}
      </p>
      <p className="text-3xl font-bold tracking-wide text-slate-900">
        {session?.user?.id}
      </p>
      <p className="text-3xl font-bold tracking-wide text-slate-900">
        {formattedDate}
      </p>
    </main>
  );
}
