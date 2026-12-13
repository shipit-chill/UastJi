import Link from "next/link";
import { redirect } from "next/navigation";

import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";
import { getCurrentUser } from "@/lib/getCurrentUser";
import { getClientsPage } from "@/server/queries/clients";

import ClientsPagination from "./ClientsPagination";
import StatusClientMemberships from "./StatusClientMemberships";
import { buildClientsHref } from "./utils/buildClientsHref";
import { ParseResult } from "./utils/searchParams";

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return (parts.map((part) => part.charAt(0)).join("") || "?").toUpperCase();
}

const Clients = async ({
  searchParamsResult,
}: {
  searchParamsResult: ParseResult;
}) => {
  const user = await getCurrentUser();
  if (!user.success) return null;

  const { name, phone, page, pageSize } = searchParamsResult.query;
  const currentPage = page ?? 1;

  const { total, items: listClients } = await getClientsPage(user.data.id, {
    name,
    phone,
    page: currentPage,
    pageSize,
  });

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const hasFilters = Boolean(name || phone);

  if (total === 0) {
    return hasFilters ? <EmptySearch /> : <EmptyList />;
  }

  if (currentPage > totalPages) {
    redirect(buildClientsHref(searchParamsResult.query, totalPages));
  }

  if (listClients.length === 0) {
    return <EmptySearch />;
  }

  return (
    <>
      <li className="border-b border-[var(--u-color-line-soft)] px-4 py-3 sm:px-5">
        <ClientsPagination
          query={searchParamsResult.query}
          total={total}
          totalPages={totalPages}
        />
      </li>

      {listClients.map((item) => {
        const formattedDate = item.createdAt
          ? new Date(item.createdAt).toLocaleDateString("ru-RU", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          : clientsContent.list.all.emptyTitle;

        return (
          <li
            key={item.id}
            className="border-t border-[var(--u-color-line-soft)] transition-colors first:border-t-0 hover:bg-[var(--u-color-raised)]"
          >
            <Link
              href={`/dashboard/clients/${item.id}`}
              className="group flex flex-col gap-3 p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--u-color-brand)] focus-visible:ring-inset sm:flex-row sm:items-center sm:justify-between sm:px-5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span className="u-avatar u-avatar--brand u-avatar--md">
                  {initialsOf(item.name)}
                </span>

                <div className="min-w-0">
                  <p className="truncate text-[0.86rem] font-semibold text-[var(--u-color-ink)] group-hover:text-[var(--u-color-brand-strong)]">
                    {item.name.toUpperCase()}
                  </p>
                  <p className="truncate text-[0.74rem] text-[var(--u-color-subtle)]">
                    {item.phone || clientsContent.list.all.emptyPhone}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-1 sm:text-right">
                <p className="text-[0.68rem] text-[var(--u-color-faint)]">
                  {clientsContent.list.all.addedPrefix}: {formattedDate}
                </p>
                <span className="inline-flex items-center gap-1 text-[0.72rem] font-semibold text-[var(--u-color-brand)] transition-colors group-hover:text-[var(--u-color-brand-strong)]">
                  {clientsContent.list.all.profileLink}
                  <Icon name="chevron-right" size={13} />
                </span>
              </div>
            </Link>

            <div className="px-4 pb-4 sm:px-5">
              <StatusClientMemberships memberships={item.memberships} />
            </div>
          </li>
        );
      })}
    </>
  );
};

export default Clients;

const EmptySearch = () => {
  return (
    <li className="px-4 py-4 sm:px-5">
      <div className="u-empty">
        <p className="u-empty__title">
          {clientsContent.list.all.emptySearchTitle}
        </p>
        <p className="u-empty__text">
          {clientsContent.list.all.emptySearchDescription}
        </p>
      </div>
    </li>
  );
};

const EmptyList = () => {
  return (
    <li className="px-4 py-4 sm:px-5">
      <div className="u-empty">
        <p className="u-empty__title">{clientsContent.list.all.emptyTitle}</p>
        <p className="u-empty__text">
          {clientsContent.list.all.emptyDescription}
        </p>
      </div>
    </li>
  );
};
