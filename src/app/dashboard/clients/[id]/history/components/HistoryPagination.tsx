import Link from "next/link";

import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";

import { buildHistoryHref } from "../utils/buildHistoryHref";

interface HistoryPaginationProps {
  tab: "sessions" | "purchase" | undefined;
  page: number;
  totalPages: number | undefined;
  total: number;
  id: string;
}

const linkClass = "u-btn u-btn--secondary u-btn--sm";
const disabledClass =
  "u-btn u-btn--secondary u-btn--sm pointer-events-none opacity-50";

const labels = clientsContent.history.pagination;

const HistoryPagination = ({
  tab,
  page,
  totalPages,
  total,
  id,
}: HistoryPaginationProps) => {
  return (
    <nav
      aria-label={labels.aria}
      className="u-card flex flex-wrap items-center justify-between gap-3 px-4 py-3"
    >
      {page > 1 ? (
        <Link
          href={`/dashboard/clients/${id}/history${buildHistoryHref(tab, page - 1)}`}
          scroll={false}
          className={linkClass}
        >
          <Icon name="arrow-left" size={14} />
          {labels.back}
        </Link>
      ) : (
        <span aria-disabled="true" className={disabledClass}>
          <Icon name="arrow-left" size={14} />
          {labels.back}
        </span>
      )}

      <span className="text-[0.72rem] text-[var(--u-color-subtle)]">
        {labels.page} {page} {labels.of} {totalPages} · {labels.total} {total}
      </span>

      {page < (totalPages ?? 1) ? (
        <Link
          href={`/dashboard/clients/${id}/history${buildHistoryHref(tab, page + 1)}`}
          scroll={false}
          className={linkClass}
        >
          {labels.next}
          <Icon name="arrow-right" size={14} />
        </Link>
      ) : (
        <span aria-disabled="true" className={disabledClass}>
          {labels.next}
          <Icon name="arrow-right" size={14} />
        </span>
      )}
    </nav>
  );
};

export default HistoryPagination;
