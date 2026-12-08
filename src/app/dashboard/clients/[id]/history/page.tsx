import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DataClientHistory } from "./DataClientHistory";
import { getHistoryPage } from "./utils/getHistoryPage";
import { parseHistoryQuery } from "./utils/parseHistoryQuery";

export const metadata: Metadata = {
  title: "История клиента",
};

interface IProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const ClientHistoryPage = async ({ params, searchParams }: IProps) => {
  const { id } = await params;
  const { page, tab } = parseHistoryQuery({
    ...(await searchParams),
  });
  const kind = tab === "sessions" || tab === "purchase" ? tab : undefined;
  const result = await getHistoryPage({ page, tab: kind, clientId: id });
  if (!result.success || !id) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href={`/dashboard/clients/${id}`}
        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
      >
        <span aria-hidden="true">←</span>
        Профиль клиента
      </Link>

      <header className="mt-4 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          История клиента
        </h1>
        <p className="text-slate-600">
          Все покупки абонементов и посещения занятий клиента.
        </p>
      </header>

      <div className="mt-8">
        <DataClientHistory result={result} tab={kind} page={page} id={id} />
      </div>
    </div>
  );
};

export default ClientHistoryPage;
