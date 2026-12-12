import type { Membership } from "@prisma/client";

import { clients as clientsContent } from "@/content/clients";
import { getMembershipStatus } from "@/lib/membershipStatus";

import MembershipStatusBadge from "./components/MembershipStatusBadge";

const VISIBLE_COUNT = 2;

function MembershipRow({ membership }: { membership: Membership }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-lg border border-[var(--u-color-line-soft)] bg-[var(--u-color-raised)] px-3 py-2">
      <p className="min-w-0 truncate text-[0.76rem] font-medium text-[var(--u-color-ink)]">
        {membership.name}
      </p>
      <div className="flex shrink-0 items-center gap-2">
        <span className="hidden text-[0.68rem] text-[var(--u-color-subtle)] sm:inline">
          {clientsContent.list.all.remaining} {membership.remainingSessions}
        </span>
        <MembershipStatusBadge status={getMembershipStatus(membership)} />
      </div>
    </li>
  );
}

export default function StatusClientMemberships({
  memberships,
}: {
  memberships: Membership[];
}) {
  if (memberships.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-[var(--u-color-line-strong)] bg-[var(--u-color-raised)] px-3 py-2.5 text-[0.74rem] text-[var(--u-color-subtle)]">
        {clientsContent.list.all.membershipsEmpty}
      </p>
    );
  }

  const visible = memberships.slice(0, VISIBLE_COUNT);
  const hidden = memberships.slice(VISIBLE_COUNT);

  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col gap-2">
        {visible.map((membership) => (
          <MembershipRow key={membership.id} membership={membership} />
        ))}
      </ul>

      {hidden.length > 0 ? (
        <details className="group">
          <summary className="cursor-pointer list-none text-[0.72rem] font-semibold text-[var(--u-color-muted)] transition-colors hover:text-[var(--u-color-ink)]">
            {clientsContent.list.all.more} {hidden.length}
          </summary>
          <ul className="mt-2 flex flex-col gap-2">
            {hidden.map((membership) => (
              <MembershipRow key={membership.id} membership={membership} />
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}
