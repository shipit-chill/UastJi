import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import type { MembershipStatus } from "@/lib/membershipStatus";

export const statusMap: Record<MembershipStatus, string> = {
  ACTIVE: "Активен",
  EXPIRED: "Истёк",
  DEPLETED: "Заканчивается",
};

const statusVariants: Record<MembershipStatus, BadgeVariant> = {
  ACTIVE: "success",
  EXPIRED: "neutral",
  DEPLETED: "warning",
};

export default function MembershipStatusBadge({
  status,
}: {
  status: MembershipStatus;
}) {
  return <Badge variant={statusVariants[status]}>{statusMap[status]}</Badge>;
}
