"use client";
import { getHistory } from "./action";
import { useEffect, useState } from "react";
import { initialStateHistory, State } from "./types";
import { useErrorNotifications } from "@/app/components/NotificationProvider";
import { formattedDate } from "@/app/utils/date";
import EmptyState from "../components/EmptyState";

const DataClientHistory = ({ id }: { id: string }) => {
  const [result, setResult] = useState<State>(initialStateHistory);
  const { showError } = useErrorNotifications();
  useEffect(() => {
    const fetchData = async () => {
      const response = await getHistory(id);
      setResult(response);
      if (!response.success) showError(response.error);
    };
    fetchData();
  }, [id, showError]);
  const { data, error, success } = result;

  const isLoading = success && data === null;

  return (
    <div className="space-y-6">
      {!success && error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
          <p className="font-medium text-red-900">История не найдена</p>
          <p className="mt-1 text-sm text-red-700">{error}</p>
        </div>
      ) : isLoading ? (
        <HistorySkeleton />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <HistorySection
            title="Покупки"
            description="История покупок абонементов."
          >
            {data?.purchases.length === 0 ? (
              <EmptyState
                title="Покупок пока нет"
                description="Здесь появятся покупки абонементов клиента."
              />
            ) : (
              <ul className="mt-5 space-y-3">
                {data?.purchases.map((item) => {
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
                      </span>

                      <div className="min-w-0">
                        <p className="font-medium text-slate-900">Покупка</p>
                        <p className="text-sm text-slate-600">
                          Дата: {createdAt}
                        </p>
                        <p className="mt-1 truncate font-mono text-xs text-slate-400">
                          ID: {item.membershipId}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </HistorySection>

          <HistorySection
            title="Посещения"
            description="Занятия, которые посетил клиент."
          >
            {data?.sessions.length === 0 ? (
              <EmptyState
                title="Посещений пока нет"
                description="Здесь появится история занятий клиента."
              />
            ) : (
              <ul className="mt-5 space-y-3">
                {data?.sessions.map((item) => {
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
                        <p className="font-medium text-slate-900">Посещение</p>
                        <p className="text-sm text-slate-600">
                          Дата: {createdAt}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </HistorySection>
        </div>
      )}
    </div>
  );
};

function HistorySection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
      {children}
    </section>
  );
}

function HistorySkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {[0, 1].map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="h-5 w-28 animate-pulse rounded bg-slate-100" />
          <div className="mt-2 h-3 w-48 animate-pulse rounded bg-slate-100" />
          <div className="mt-5 space-y-3">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
              >
                <div className="h-9 w-9 shrink-0 animate-pulse rounded-lg bg-slate-200/70" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-32 animate-pulse rounded bg-slate-200/70" />
                  <div className="h-3 w-24 animate-pulse rounded bg-slate-200/70" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default DataClientHistory;
