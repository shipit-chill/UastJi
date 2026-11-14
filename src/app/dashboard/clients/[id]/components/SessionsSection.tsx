import type { Session } from "@prisma/client";
import { formattedDate } from "@/app/utils/date";
import EmptyState from "./EmptyState";

type SessionsSectionProps = {
  session: Session[];
};

export default function SessionsSection({ session }: SessionsSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Посещения</h2>
      <p className="mt-1 text-sm text-slate-500">
        Занятия, которые посетил клиент.
      </p>

      {session.length === 0 ? (
        <EmptyState
          title="Посещений пока нет"
          description="Здесь появится история занятий клиента."
        />
      ) : (
        <ul className="mt-5 space-y-3">
          {session.map((item) => {
            const sessionDate = formattedDate(item.date);
            const sessionCreated = formattedDate(item.createdAt);

            return (
              <li
                key={item.id}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
              >
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600"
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
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4" />
                    <path d="M8 2v4" />
                    <path d="M3 10h18" />
                  </svg>
                </span>

                <div className="min-w-0">
                  <p className="font-medium text-slate-900">Занятие</p>
                  <p className="text-sm text-slate-600">{sessionDate}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Запись создана: {sessionCreated}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
