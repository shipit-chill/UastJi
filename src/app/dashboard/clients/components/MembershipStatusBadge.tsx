import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { common } from "@/content/common";
import type { MembershipStatus } from "@/lib/membershipStatus";

export const statusMap: Record<MembershipStatus, string> = {
  ACTIVE: common.membershipStatus.active,
  EXPIRED: common.membershipStatus.expired,
  DEPLETED: common.membershipStatus.depleted,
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
