import type { Metadata } from "next";
import Link from "next/link";

import { UserCard } from "./UserCard";

export const instant = false;

export const metadata: Metadata = {
  title: "Профиль клиента",
};

interface IProps {
  params: Promise<{ id: string }>;
}

const UserPage = async ({ params }: IProps) => {
  const { id } = await params;

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/clients"
        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
      >
        <span aria-hidden="true">←</span>
        Все клиенты
      </Link>

      <header className="mt-4 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Профиль клиента
        </h1>
        <p className="text-slate-600">
          Абонементы, посещения и покупки клиента.
        </p>
      </header>

      <div className="mt-8">
        <UserCard id={id} />
      </div>
    </div>
  );
};

export default UserPage;
