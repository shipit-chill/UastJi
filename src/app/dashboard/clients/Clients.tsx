import { requireUser } from "@/lib/requireUser";
import Link from "next/link";
import prisma from "~/lib/prisma";

const Clients = async () => {
  const { data } = await requireUser();
  if (data === null || data.id === null) return null;

  const listClients = await prisma.client.findMany({
    where: { ownerId: data?.id },
  });

  if (listClients.length === 0) {
    return (
      <li className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center">
        <p className="font-medium text-slate-900">Пока нет клиентов</p>
        <p className="mt-1 text-sm text-slate-500">
          Добавьте первого клиента через форму слева.
        </p>
      </li>
    );
  }

  return (
    <>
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
            className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center gap-3">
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
                <p className="truncate font-medium text-slate-900">
                  {item.name}
                </p>
                <p className="text-sm text-slate-500">
                  {item.phone || "Телефон не указан"}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 sm:text-right">
              Добавлен: {formattedDate}
            </p>

            <p className="text-xs text-blue-600 sm:text-right hover:text-blue-300">
              <Link href={`/dashboard/clients/${item.id}`}>
                Перейти в профиль клиента
              </Link>
            </p>
          </li>
        );
      })}
    </>
  );
};

export default Clients;
