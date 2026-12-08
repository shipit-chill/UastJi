import { Suspense } from "react";

import Clients from "./Clients";
import FindClients from "./FindClients";
import { ParseResult } from "./utils/searchParams";

const ListClients = ({
  searchParamsResult,
}: {
  searchParamsResult: ParseResult;
}) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
      <div className="lg:sticky lg:top-0 lg:z-10 lg:bg-white">
        <header className="p-6 pb-4">
          <h2 className="text-lg font-semibold text-slate-900">Все клиенты</h2>
          <p className="mt-1 text-sm text-slate-500">
            Список ваших клиентов и дата добавления.
          </p>
        </header>

        <FindClients searchParamsResult={searchParamsResult} />
      </div>

      <ul className="flex flex-col gap-3 px-6 pb-6">
        <Suspense fallback={<ClientsSkeleton />}>
          <Clients searchParamsResult={searchParamsResult} />
        </Suspense>
      </ul>
    </section>
  );
};

function ClientsSkeleton() {
  return (
    <>
      {[0, 1, 2].map((item) => (
        <li
          key={item}
          aria-hidden="true"
          className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="flex flex-1 items-center gap-3">
              <span className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-slate-100" />
              <span className="flex-1 space-y-2">
                <span className="block h-3.5 w-32 animate-pulse rounded bg-slate-100" />
                <span className="block h-3 w-24 animate-pulse rounded bg-slate-100" />
              </span>
            </span>
            <span className="h-3 w-28 animate-pulse rounded bg-slate-100 sm:self-end" />
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3 sm:p-4">
            <span className="block h-9 w-full animate-pulse rounded-lg bg-slate-200/70" />
          </div>
        </li>
      ))}
    </>
  );
}

export default ListClients;
