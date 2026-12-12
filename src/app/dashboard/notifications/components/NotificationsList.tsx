import Link from "next/link";

import { Icon } from "@/app/components/ui/Icon";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { common } from "@/content/common";
import { notifications as notificationsContent } from "@/content/notifications";
import { formattedDate } from "@/lib/date";

import { getNotificationsData } from "../utils/getNotificationsData";

const statusVariants: Record<string, BadgeVariant> = {
  sent: "success",
  pending: "warning",
  failed: "danger",
};

const statusLabels: Record<string, string> = common.status;

const NotificationsList = async () => {
  const { data, error, message, success } = await getNotificationsData();

  if (!success) {
    return (
      <StateCard
        tone="error"
        title={notificationsContent.errorTitle}
        description={error ?? notificationsContent.errorDescription}
      />
    );
  }

  if (!data) {
    return (
      <StateCard
        title={notificationsContent.emptyTitle}
        description={message ?? notificationsContent.emptyDescription}
      />
    );
  }

  return (
    <ul className="space-y-3">
      {data.map((item) => {
        const dateLabel = item.sentAt
          ? notificationsContent.sent
          : notificationsContent.created;
        const dateValue = formattedDate(
          item.sentAt ?? item.createdAt ?? undefined,
        );
        const variant = statusVariants[item.status] ?? "neutral";
        const statusLabel = statusLabels[item.status] ?? item.status;
        const initial = item.client.name.trim().charAt(0).toUpperCase() || "?";

        return (
          <li key={item.id} className="u-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="u-avatar u-avatar--brand">{initial}</span>

                <div className="min-w-0">
                  <Link
                    href={`/dashboard/clients/${item.client.id}`}
                    className="truncate text-[0.84rem] font-semibold text-[var(--u-color-ink)] transition-colors hover:text-[var(--u-color-brand-strong)]"
                  >
                    {item.client.name}
                  </Link>
                  <p className="truncate text-[0.72rem] text-[var(--u-color-subtle)]">
                    {item.membership
                      ? `${item.membership.name} · ${notificationsContent.membershipRemaining} ${item.membership.remainingSessions}`
                      : notificationsContent.membershipDeleted}
                  </p>
                </div>
              </div>

              <Badge variant={variant}>{statusLabel}</Badge>
            </div>

            <p className="mt-4 rounded-[var(--u-radius-md)] bg-[var(--u-color-raised)] px-4 py-3 text-[0.8rem] leading-relaxed text-[var(--u-color-ink-soft)]">
              {item.text}
            </p>

            <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[0.7rem] text-[var(--u-color-subtle)]">
              <div className="flex gap-1">
                <dt>{dateLabel}:</dt>
                <dd className="font-medium text-[var(--u-color-muted)]">
                  {dateValue}
                </dd>
              </div>
              <div className="flex gap-1">
                <dt>{notificationsContent.recipient}:</dt>
                <dd className="font-medium text-[var(--u-color-muted)]">
                  {item.user.name}
                </dd>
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
          ? "flex flex-col items-center rounded-[var(--u-radius-xl)] border border-[var(--u-color-danger-line)] bg-[var(--u-color-danger-soft)] px-6 py-12 text-center"
          : "u-empty mt-0"
      }
    >
      <span
        className={
          isError
            ? "flex h-12 w-12 items-center justify-center rounded-[var(--u-radius-lg)] bg-[var(--u-color-surface)] text-[var(--u-color-danger)]"
            : "flex h-12 w-12 items-center justify-center rounded-[var(--u-radius-lg)] bg-[var(--u-color-surface)] text-[var(--u-color-subtle)]"
        }
      >
        <Icon name={isError ? "alert" : "mail"} size={22} />
      </span>

      <p className="u-empty__title mt-4">{title}</p>
      <p className="u-empty__text mt-1">{description}</p>
    </div>
  );
}

export default NotificationsList;
