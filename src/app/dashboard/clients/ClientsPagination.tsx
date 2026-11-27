import Link from "next/link";
import { ClientsQuery } from "./searchParams";
import { buildClientsHref } from "./buildClientsHref";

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
      className="flex items-center justify-between gap-3 px-6 pb-6"
    >
      {page > 1 ? (
        <Link href={buildClientsHref(query, page - 1)} scroll={false}>
          ← Назад
        </Link>
      ) : (
        <span aria-disabled="true" className="opacity-40">
          ← Назад
        </span>
      )}

      <span className="text-sm text-slate-500">
        Страница {query.page} из {totalPages} · всего {total}
      </span>

      {page < totalPages ? (
        <Link href={buildClientsHref(query, page + 1)} scroll={false}>
          Вперёд →
        </Link>
      ) : (
        <span aria-disabled="true" className="opacity-40">
          Вперёд →
        </span>
      )}
    </nav>
  );
};

export default ClientsPagination;
