import Link from "next/link";

import type { Purchase } from "@prisma/client";

import EmptyState from "@/app/components/EmptyState";
import { TAKE_LIMIT } from "@/lib/constants";
import { formattedDate } from "@/lib/date";

type PurchasesSectionProps = {
  purchaseData: { purchase: Purchase[]; purchaseCount: number };
  clientId: string | undefined;
};

export default function PurchasesSection({
  purchaseData,
  clientId: id,
}: PurchasesSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Покупки</h2>
      <p className="mt-1 text-sm text-slate-500">
        История покупок абонементов.
      </p>

      {purchaseData.purchase.length === 0 ? (
        <EmptyState
          title="Покупок пока нет"
          description="Здесь появятся покупки абонементов клиента."
        />
      ) : (
        <ul className="mt-5 space-y-3">
          {purchaseData.purchase.map((item) => {
            const purchaseDate = formattedDate(item.createdAt);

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
                  <p className="font-medium text-slate-900">
                    Покупка абонемента
                  </p>
                  <p className="text-sm text-slate-600">{purchaseDate}</p>
                  <p className="mt-1 truncate font-mono text-xs text-slate-400">
                    ID: {item.membershipId}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {purchaseData.purchaseCount > TAKE_LIMIT && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-sm text-slate-500">
            Ещё покупок:{" "}
            <span className="font-medium text-slate-900">
              {purchaseData.purchaseCount - TAKE_LIMIT}
            </span>
          </p>
          <Link
            href={`/dashboard/clients/${id}/history?tab=purchase`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
          >
            Показать всю историю
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </section>
  );
}
