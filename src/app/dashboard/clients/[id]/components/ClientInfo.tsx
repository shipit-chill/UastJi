import type { Client } from "@prisma/client";

type ClientInfoProps = {
  client: Client | null;
  createdDate: string;
};

export default function ClientInfo({ client, createdDate }: ClientInfoProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600"
          >
            <svg
              className="h-7 w-7"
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
            <p className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
              Клиент
            </p>
            <h2 className="mt-1 truncate text-2xl font-semibold tracking-tight text-slate-900">
              {client?.name || "Неизвестно"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {client?.phone ?? "Телефон не указан"}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 px-4 py-3 text-sm sm:text-right">
          <p className="text-slate-500">Добавлен</p>
          <p className="font-medium text-slate-900">{createdDate}</p>
        </div>
      </div>
    </section>
  );
}
