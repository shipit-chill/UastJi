import Link from "next/link";

import { buildClientsHref } from "./utils/buildClientsHref";
import { ClientsQuery } from "./utils/searchParams";

const linkClass =
  "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40";

const disabledClass =
  "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-400";

const ClientsPagination = ({
  query,
  total,
  totalPages,
}: {
  query: ClientsQuery;
  total: number;
  totalPages: number;
}) => {
  if (!query) return null;
  const { page: queryPage } = query;
  const page = queryPage ?? 1;

  return (
    <nav
      aria-label="Пагинация клиентов"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3"
    >
      {page > 1 ? (
        <Link
          href={buildClientsHref(query, page - 1)}
          scroll={false}
          className={linkClass}
        >
          <span aria-hidden="true">←</span>
          Назад
        </Link>
      ) : (
        <span aria-disabled="true" className={disabledClass}>
          <span aria-hidden="true">←</span>
          Назад
        </span>
      )}

      <span className="text-sm text-slate-500">
        Страница {query.page} из {totalPages} · всего {total}
      </span>

      {page < totalPages ? (
        <Link
          href={buildClientsHref(query, page + 1)}
          scroll={false}
          className={linkClass}
        >
          Вперёд
          <span aria-hidden="true">→</span>
        </Link>
      ) : (
        <span aria-disabled="true" className={disabledClass}>
          Вперёд
          <span aria-hidden="true">→</span>
        </span>
      )}
    </nav>
  );
};

export default ClientsPagination;
