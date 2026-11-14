import type { Purchase } from "@prisma/client";
import { formattedDate } from "@/app/utils/date";
import EmptyState from "./EmptyState";

type PurchasesSectionProps = {
  purchase: Purchase[];
};

export default function PurchasesSection({
  purchase,
}: PurchasesSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Покупки</h2>
      <p className="mt-1 text-sm text-slate-500">
        История покупок абонементов.
      </p>

      {purchase.length === 0 ? (
        <EmptyState
          title="Покупок пока нет"
          description="Здесь появятся покупки абонементов клиента."
        />
      ) : (
        <ul className="mt-5 space-y-3">
          {purchase.map((item) => {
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
    </section>
  );
}
