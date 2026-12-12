import Link from "next/link";

import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";

import { buildClientsHref } from "./utils/buildClientsHref";
import { ClientsQuery } from "./utils/searchParams";

const linkClass = "u-btn u-btn--secondary u-btn--sm";
const disabledClass =
  "u-btn u-btn--secondary u-btn--sm pointer-events-none opacity-50";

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
  const labels = clientsContent.list.pagination;

  return (
    <nav
      aria-label={labels.aria}
      className="flex flex-wrap items-center justify-between gap-2"
    >
      {page > 1 ? (
        <Link
          href={buildClientsHref(query, page - 1)}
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
        {labels.page} {query.page} {labels.of} {totalPages} · {labels.total}{" "}
        {total}
      </span>

      {page < totalPages ? (
        <Link
          href={buildClientsHref(query, page + 1)}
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

export default ClientsPagination;
