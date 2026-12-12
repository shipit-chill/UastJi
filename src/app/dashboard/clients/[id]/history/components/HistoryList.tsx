import { Purchase, Session } from "@prisma/client";

import EmptyState from "@/app/components/EmptyState";
import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";
import { formattedDate } from "@/lib/date";

interface HistoryListProps {
  items: Purchase[] | Session[] | undefined;
  kind: "sessions" | "purchase" | undefined;
}

const content = clientsContent.history;

const HistoryList = ({ items, kind }: HistoryListProps) => {
  if (!kind) {
    return (
      <div className="u-empty">
        <p className="u-empty__title">{content.chooseTitle}</p>
        <p className="u-empty__text">{content.chooseDescription}</p>
      </div>
    );
  }

  const isSessions = kind === "sessions";

  if (!items || items.length === 0) {
    return (
      <EmptyState
        title={
          isSessions ? content.emptySessionsTitle : content.emptyPurchasesTitle
        }
        description={
          isSessions
            ? content.emptySessionsDescription
            : content.emptyPurchasesDescription
        }
      />
    );
  }

  return (
    <ul className="space-y-2.5">
      {items.map((item) => {
        const createdAt = formattedDate(item.createdAt);

        return (
          <li
            key={item.id}
            className="flex items-start gap-3 rounded-[var(--u-radius-md)] border border-[var(--u-color-line-soft)] bg-[var(--u-color-raised)] p-3.5"
          >
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-[var(--u-radius-sm)] ${
                isSessions
                  ? "bg-[var(--u-color-brand-soft)] text-[var(--u-color-brand)]"
                  : "bg-[var(--u-color-violet-soft)] text-[var(--u-color-violet)]"
              }`}
            >
              <Icon name={isSessions ? "calendar-check" : "ticket"} size={16} />
            </span>

            <div className="min-w-0">
              <p className="text-[0.82rem] font-medium text-[var(--u-color-ink)]">
                {isSessions ? content.itemSession : content.itemPurchase}
              </p>
              <p className="mt-0.5 text-[0.74rem] text-[var(--u-color-muted)]">
                {content.created}: {createdAt}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default HistoryList;
