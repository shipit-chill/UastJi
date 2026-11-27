import { formattedDate } from "@/app/utils/date";
import { Purchase, Session } from "@prisma/client";
import EmptyState from "../../components/EmptyState";

interface HistoryListProps {
  items: Purchase[] | Session[] | undefined;
  kind: "sessions" | "purchase" | undefined;
}

const HistoryList = ({ items, kind }: HistoryListProps) => {
  if (!kind) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center">
        <p className="font-medium text-slate-900">Выберите раздел истории</p>
        <p className="mt-1 text-sm text-slate-500">
          Перейдите на вкладку «Посещения» или «Покупки», чтобы увидеть записи.
        </p>
      </div>
    );
  }

  const isSessions = kind === "sessions";

  if (!items || items.length === 0) {
    return (
      <EmptyState
        title={isSessions ? "Посещений пока нет" : "Покупок пока нет"}
        description={
          isSessions
            ? "Здесь появится история занятий клиента."
            : "Здесь появятся покупки абонементов клиента."
        }
      />
    );
  }

  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => {
        const createdAt = formattedDate(item.createdAt);

        return (
          <li
            key={item.id}
            className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600"
            >
              {isSessions ? (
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
              ) : (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                  <path d="M8 7h8" />
                  <path d="M8 11h8" />
                  <path d="M8 15h5" />
                </svg>
              )}
            </span>

            <div className="min-w-0">
              <p className="font-medium text-slate-900">
                {isSessions ? "Посещение" : "Покупка"}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Создана: {createdAt}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default HistoryList;
