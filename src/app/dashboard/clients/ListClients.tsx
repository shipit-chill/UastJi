import { Suspense } from "react";
import Clients from "./Clients";

const ListClients = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white pb-6 pl-6 pr-6 shadow-sm lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
      <header className="lg:sticky lg:top-0 lg:z-10 lg:bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">Все клиенты</h2>
        <p className="mt-1 text-sm text-slate-500">
          Список ваших клиентов и дата добавления.
        </p>
      </header>

      <ul className="mt-5 flex flex-col gap-3">
        <Suspense fallback={<ClientsSkeleton />}>
          <Clients />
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
          className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="flex flex-1 items-center gap-3">
            <span className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-slate-200/70" />
            <span className="flex-1 space-y-2">
              <span className="block h-3.5 w-32 animate-pulse rounded bg-slate-200/70" />
              <span className="block h-3 w-24 animate-pulse rounded bg-slate-200/70" />
            </span>
          </span>
          <span className="h-3 w-28 animate-pulse rounded bg-slate-200/70 sm:self-end" />
        </li>
      ))}
    </>
  );
}

export default ListClients;
