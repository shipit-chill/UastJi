import "server-only";
import type { Notification, User } from "@prisma/client";

export const DAY_MS = 24 * 60 * 60 * 1000;
export const NOTIFICATION_TYPE = "subscription_expiring";
export const MAX_ATTEMPTS = 3;

export const RULES = [
  { key: "d3", days: 3, label: "заканчивается через 3 дня" },
  { key: "d1", days: 1, label: "заканчивается завтра" },
  { key: "d0", days: 0, label: "заканчивается сегодня" },
];

export type Transport = {
  send: (n: Notification, user: User) => Promise<void>;
};
