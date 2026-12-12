import Link from "next/link";

import type { Purchase } from "@prisma/client";

import EmptyState from "@/app/components/EmptyState";
import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";
import { TAKE_LIMIT } from "@/lib/constants";
import { formattedDate } from "@/lib/date";

type PurchasesSectionProps = {
  purchaseData: { purchase: Purchase[]; purchaseCount: number };
  clientId: string | undefined;
};

const content = clientsContent.profile.purchases;

export default function PurchasesSection({
  purchaseData,
  clientId: id,
}: PurchasesSectionProps) {
  return (
    <section className="u-card overflow-hidden">
      <div className="u-panel-head">
        <div>
          <h2>{content.title}</h2>
          <p>{content.subtitle}</p>
        </div>
      </div>

      {purchaseData.purchase.length === 0 ? (
        <div className="px-4 pb-5 sm:px-5">
          <EmptyState
            title={content.emptyTitle}
            description={content.emptyDescription}
          />
        </div>
      ) : (
        <ul className="space-y-2.5 px-4 pb-4 sm:px-5">
          {purchaseData.purchase.map((item) => {
            const purchaseDate = formattedDate(item.createdAt);

            return (
              <li
                key={item.id}
                className="flex items-start gap-3 rounded-[var(--u-radius-md)] border border-[var(--u-color-line-soft)] bg-[var(--u-color-raised)] p-3.5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[var(--u-radius-sm)] bg-[var(--u-color-violet-soft)] text-[var(--u-color-violet)]">
                  <Icon name="ticket" size={16} />
                </span>

                <div className="min-w-0">
                  <p className="text-[0.82rem] font-medium text-[var(--u-color-ink)]">
                    {content.item}
                  </p>
                  <p className="text-[0.78rem] text-[var(--u-color-muted)]">
                    {purchaseDate}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[0.68rem] text-[var(--u-color-faint)]">
                    {content.id}: {item.membershipId}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {purchaseData.purchaseCount > TAKE_LIMIT && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--u-color-line-soft)] px-4 py-3.5 sm:px-5">
          <p className="text-[0.78rem] text-[var(--u-color-subtle)]">
            {content.more}:{" "}
            <span className="font-medium text-[var(--u-color-ink)]">
              {purchaseData.purchaseCount - TAKE_LIMIT}
            </span>
          </p>
          <Link
            href={`/dashboard/clients/${id}/history?tab=purchase`}
            className="u-btn u-btn--secondary u-btn--sm"
          >
            {content.all}
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      )}
    </section>
  );
}
