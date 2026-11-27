import Link from "next/link";
import { buildHistoryHref } from "../utils/buildHistoryHref";

interface HistoryPaginationProps {
  tab: "sessions" | "purchase" | undefined;
  page: number;
  totalPages: number | undefined;
  total: number;
  id: string;
}

const linkClass =
  "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40";

const disabledClass =
  "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-400";

const HistoryPagination = ({
  tab,
  page,
  totalPages,
  total,
  id,
}: HistoryPaginationProps) => {
  return (
    <nav
      aria-label="Пагинация истории"
      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:px-6"
    >
      {page > 1 ? (
        <Link
          href={`/dashboard/clients/${id}/history/${buildHistoryHref(tab, page - 1)}`}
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
        Страница {page} из {totalPages} · всего {total}
      </span>

      {page < (totalPages ?? 1) ? (
        <Link
          href={`/dashboard/clients/${id}/history/${buildHistoryHref(tab, page + 1)}`}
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

export default HistoryPagination;
