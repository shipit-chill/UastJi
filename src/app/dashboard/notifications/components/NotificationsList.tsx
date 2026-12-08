import Link from "next/link";

import { formattedDate } from "@/lib/date";

import { getNotificationsData } from "../utils/getNotificationsData";

const statusStyles: Record<string, string> = {
  sent: "border-emerald-200 bg-emerald-50 text-emerald-700",
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  failed: "border-red-200 bg-red-50 text-red-700",
};

const statusLabels: Record<string, string> = {
  sent: "Отправлено",
  pending: "В очереди",
  failed: "Ошибка",
};

const NotificationsList = async () => {
  const { data, error, message, success } = await getNotificationsData();

  if (!success) {
    return (
      <StateCard
        tone="error"
        title="Не удалось загрузить уведомления"
        description={error ?? "Что-то пошло не так. Повторите попытку позже."}
      />
    );
  }

  if (!data) {
    return (
      <StateCard
        title="Пока нет уведомлений"
        description={
          message ??
          "Когда абонемент клиента будет заканчиваться, здесь появится напоминание."
        }
      />
    );
  }

  return (
    <ul className="space-y-3">
      {data.map((item) => {
        const dateLabel = item.sentAt ? "Отправлено" : "Создано";
        const dateValue = formattedDate(
          item.sentAt ?? item.createdAt ?? undefined,
        );
        const statusClass =
          statusStyles[item.status] ??
          "border-slate-200 bg-slate-100 text-slate-600";
        const statusLabel = statusLabels[item.status] ?? item.status;
        const initial = item.client.name.trim().charAt(0).toUpperCase() || "?";

        return (
          <li
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600"
                >
                  {initial}
                </span>

                <div className="min-w-0">
                  <Link
                    href={`/dashboard/clients/${item.client.id}`}
                    className="truncate font-medium text-slate-900 transition-colors hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
                  >
                    {item.client.name}
                  </Link>
                  <p className="truncate text-xs text-slate-500">
                    {item.membership
                      ? `${item.membership.name} · осталось ${item.membership.remainingSessions}`
                      : "Абонемент удалён"}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-xs font-medium ${statusClass}`}
              >
                {statusLabel}
              </span>
            </div>

            <p className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
              {item.text}
            </p>

            <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-500">
              <div className="flex gap-1">
                <dt>{dateLabel}:</dt>
                <dd className="font-medium text-slate-600">{dateValue}</dd>
              </div>
              <div className="flex gap-1">
                <dt>Получатель:</dt>
                <dd className="font-medium text-slate-600">{item.user.name}</dd>
              </div>
            </dl>
          </li>
        );
      })}
    </ul>
  );
};

function StateCard({
  title,
  description,
  tone = "empty",
}: {
  title: string;
  description: string;
  tone?: "empty" | "error";
}) {
  const isError = tone === "error";

  return (
    <div
      className={
        isError
          ? "rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center"
          : "rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center"
      }
    >
      <span
        aria-hidden="true"
        className={
          isError
            ? "mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-600"
            : "mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400"
        }
      >
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      </span>

      <p className="mt-4 font-medium text-slate-900">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default NotificationsList;
