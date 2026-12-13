import { Suspense } from "react";

import { clients as clientsContent } from "@/content/clients";

import Clients from "./Clients";
import FindClients from "./FindClients";
import { ParseResult } from "./utils/searchParams";

const ListClients = ({
  searchParamsResult,
}: {
  searchParamsResult: ParseResult;
}) => {
  return (
    <section className="u-card overflow-hidden">
      <div className="u-panel-head border-b border-[var(--u-color-line-soft)]">
        <div>
          <h2>{clientsContent.list.all.title}</h2>
          <p>{clientsContent.list.all.subtitle}</p>
        </div>
      </div>

      <FindClients searchParamsResult={searchParamsResult} />

      <ul className="flex flex-col">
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
          className="border-t border-[var(--u-color-line-soft)] p-4 first:border-t-0"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="flex flex-1 items-center gap-3">
              <span className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-[var(--u-color-canvas-2)]" />
              <span className="flex-1 space-y-2">
                <span className="block h-3.5 w-32 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
                <span className="block h-3 w-24 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
              </span>
            </span>
            <span className="h-3 w-28 animate-pulse rounded bg-[var(--u-color-canvas-2)] sm:self-end" />
          </div>

          <div className="mt-3 rounded-xl border border-[var(--u-color-line-soft)] bg-[var(--u-color-raised)] p-3">
            <span className="block h-9 w-full animate-pulse rounded-lg bg-[var(--u-color-canvas-2)]" />
          </div>
        </li>
      ))}
    </>
  );
}

export default ListClients;
