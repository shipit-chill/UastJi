import type { Membership } from "@prisma/client";

import { getMembershipStatus } from "@/lib/membershipStatus";

import MembershipStatusBadge from "./components/MembershipStatusBadge";

const VISIBLE_COUNT = 2;

function MembershipRow({ membership }: { membership: Membership }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50/60 px-3 py-2">
      <p className="min-w-0 truncate text-sm font-medium text-slate-900">
        {membership.name}
      </p>
      <div className="flex shrink-0 items-center gap-2">
        <span className="hidden text-xs text-slate-500 sm:inline">
          Осталось {membership.remainingSessions}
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
      <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-500">
        Абонементов пока нет — добавьте первый в карточке клиента.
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
          <summary className="cursor-pointer list-none text-sm font-medium text-slate-600 transition-colors hover:text-slate-900">
            Показать ещё {hidden.length}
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
