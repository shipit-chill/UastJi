import { getCurrentUser } from "@/lib/getCurrentUser";
import Link from "next/link";
import prisma from "~/lib/prisma";
import StatusClientMemberships from "./StatusClientMemberships";
import { ParseResult } from "./searchParams";
import { buildClientsHref } from "./buildClientsHref";
import { redirect } from "next/navigation";
import ClientsPagination from "./ClientsPagination";

const Clients = async ({
  searchParamsResult,
}: {
  searchParamsResult: ParseResult;
}) => {
  const user = await getCurrentUser();
  if (!user.success) return null;

  const { name, phone, page, pageSize } = searchParamsResult.query;
  const where = {
    ownerId: user.data.id,
    ...(name && { name: { contains: name, mode: "insensitive" as const } }),
    ...(phone && { phone: { contains: phone } }),
  };
  const currentPage = page ?? 1;

  const [total, listClients] = await prisma.$transaction([
    prisma.client.count({ where }),
    prisma.client.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const isEmpty = listClients.length === 0;
  if (total === 0 || isEmpty) {
    return isEmpty ? <EmptySearch /> : <EmptyList />;
  }

  if (currentPage > totalPages) {
    redirect(buildClientsHref(searchParamsResult.query, totalPages));
  }

  return (
    <>
      <li className="p-4">
        <ClientsPagination
          query={searchParamsResult.query}
          total={total}
          totalPages={totalPages}
        />
      </li>
      {listClients.toReversed().map((item) => {
        const formattedDate = item.createdAt
          ? new Date(item.createdAt).toLocaleDateString("ru-RU", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          : "Неизвестно";
        return (
          <li
            key={item.id}
            className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
          >
            <Link
              href={`/dashboard/clients/${item.id}`}
              className="group flex flex-col gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>

                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-900 group-hover:text-blue-700">
                    {item.name}
                  </p>
                  <p className="truncate text-sm text-slate-500">
                    {item.phone || "Телефон не указан"}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-1 sm:text-right">
                <p className="text-xs text-slate-400">
                  Добавлен: {formattedDate}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition-colors group-hover:text-blue-700">
                  Профиль
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>

            <div className="border-t border-slate-100 pt-3">
              <StatusClientMemberships clientId={item.id} />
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
    <li className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center">
      <p className="font-medium text-slate-900">Некоректный запрос!</p>
      <p className="mt-1 text-sm text-slate-500">
        Не удалось найти клиентов по данному запросу.
      </p>
    </li>
  );
};

const EmptyList = () => {
  return (
    <li className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center">
      <p className="font-medium text-slate-900">Пока нет клиентов</p>
      <p className="mt-1 text-sm text-slate-500">
        Добавьте первого клиента через форму слева.
      </p>
    </li>
  );
};
