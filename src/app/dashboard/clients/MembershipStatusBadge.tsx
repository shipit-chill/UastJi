import type { MembershipStatus } from "@/lib/membershipStatus";

export const statusMap: Record<MembershipStatus, string> = {
  ACTIVE: "Активен",
  EXPIRED: "Истёк",
  DEPLETED: "Заканчивается",
};

export const statusClasses: Record<MembershipStatus, string> = {
  ACTIVE: "border-emerald-200 bg-emerald-50 text-emerald-700",
  EXPIRED: "border-slate-200 bg-slate-100 text-slate-600",
  DEPLETED: "border-amber-200 bg-amber-50 text-amber-700",
};

export default function MembershipStatusBadge({
  status,
}: {
  status: MembershipStatus;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-xs font-medium ${statusClasses[status]}`}
    >
      {statusMap[status]}
    </span>
  );
}
