import Link from "next/link";

import type { Session } from "@prisma/client";

import EmptyState from "@/app/components/EmptyState";
import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";
import { TAKE_LIMIT } from "@/lib/constants";
import { formattedDate } from "@/lib/date";

import WriteOffSession from "./WriteOffSession";

type SessionsSectionProps = {
  sessionData: { session: Session[]; sessionCount: number };
  clientId: string | undefined;
};

const content = clientsContent.profile.sessions;

export default function SessionsSection({
  clientId: id,
  sessionData,
}: SessionsSectionProps) {
  return (
    <section className="u-card overflow-hidden">
      <div className="u-panel-head border-b border-[var(--u-color-line-soft)]">
        <div>
          <h2>{content.title}</h2>
          <p>{content.subtitle}</p>
        </div>
      </div>

      <div className="px-4 pt-4 sm:px-5">
        <WriteOffSession clientId={id} />
      </div>

      {sessionData.session.length === 0 ? (
        <div className="px-4 pb-5 sm:px-5">
          <EmptyState
            title={content.emptyTitle}
            description={content.emptyDescription}
          />
        </div>
      ) : (
        <ul className="mt-4 space-y-2.5 px-4 pb-4 sm:px-5">
          {sessionData.session.map((item, i) => {
            const sessionCreated = formattedDate(item.createdAt);

            return (
              <li
                key={item.id}
                className="flex items-start gap-3 rounded-[var(--u-radius-md)] border border-[var(--u-color-line-soft)] bg-[var(--u-color-raised)] p-3.5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[var(--u-radius-sm)] bg-[var(--u-color-brand-soft)] text-[var(--u-color-brand)]">
                  <Icon name="calendar-check" size={16} />
                </span>

                <div className="min-w-0">
                  <p className="text-[0.82rem] font-medium text-[var(--u-color-ink)]">
                    {content.item}{" "}
                    <span className="text-[0.7rem] font-normal text-[var(--u-color-faint)]">
                      #{i + 1}
                    </span>
                  </p>

                  <p className="mt-0.5 text-[0.72rem] text-[var(--u-color-faint)]">
                    {content.created}: {sessionCreated}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {sessionData.sessionCount > TAKE_LIMIT && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--u-color-line-soft)] px-4 py-3.5 sm:px-5">
          <p className="text-[0.78rem] text-[var(--u-color-subtle)]">
            {content.more}:{" "}
            <span className="font-medium text-[var(--u-color-ink)]">
              {sessionData.sessionCount - TAKE_LIMIT}
            </span>
          </p>
          <Link
            href={`/dashboard/clients/${id}/history?tab=sessions`}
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
