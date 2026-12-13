import Link from "next/link";

import type { Client } from "@prisma/client";

import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";
import { common } from "@/content/common";

type ClientInfoProps = {
  client: Client | null;
  createdDate: string;
};

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return (parts.map((part) => part.charAt(0)).join("") || "?").toUpperCase();
}

export default function ClientInfo({ client, createdDate }: ClientInfoProps) {
  const name = client?.name || clientsContent.profile.unknown;

  return (
    <section className="u-card u-card--pad">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <span className="u-avatar u-avatar--brand u-avatar--lg">
            {initialsOf(name)}
          </span>

          <div className="min-w-0">
            <p className="u-eyebrow">{clientsContent.profile.kicker}</p>
            <h2 className="mt-1 truncate font-[family-name:var(--u-font-display)] text-2xl font-bold tracking-tight text-[var(--u-color-ink)]">
              {name.toUpperCase()}
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-[0.82rem] text-[var(--u-color-subtle)]">
              <Icon name="phone" size={14} />
              {client?.phone ?? clientsContent.profile.noPhone}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="rounded-[var(--u-radius-md)] bg-[var(--u-color-raised)] px-4 py-3 text-[0.78rem]">
            <p className="flex items-center gap-1.5 text-[var(--u-color-subtle)]">
              <Icon name="calendar" size={13} />
              {clientsContent.profile.added}
            </p>
            <p className="mt-0.5 font-medium text-[var(--u-color-ink)]">
              {createdDate || common.unknown.date}
            </p>
          </div>

          <Link
            href={`/dashboard/clients/${client?.id}/history`}
            className="u-btn u-btn--secondary"
          >
            {clientsContent.profile.fullHistory}
            <Icon name="arrow-right" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
