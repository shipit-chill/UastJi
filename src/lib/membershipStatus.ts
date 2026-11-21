import { Membership } from "@prisma/client";

export type MembershipStatus = "ACTIVE" | "EXPIRED" | "DEPLETED";

export function getMembershipStatus(membership: Membership): MembershipStatus {
  if (membership.remainingSessions <= 0) return "EXPIRED";
  else if (membership.expiresAt < new Date()) return "EXPIRED";
  else if (
    membership.remainingSessions <= 2 &&
    membership.remainingSessions > 0
  )
    return "DEPLETED";
  return "ACTIVE";
}
