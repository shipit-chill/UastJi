import "server-only";
import type { Notification } from "@prisma/client";
import prisma from "~/lib/prisma";

const DAY_MS = 24 * 60 * 60 * 1000;
const NOTIFICATION_TYPE = "subscription_expiring";

export async function createDailyNotifications(): Promise<{ created: number }> {
  const now = new Date();
  const start = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 3),
  );
  const end = new Date(start.getTime() + DAY_MS);

  const memberships = await prisma.membership.findMany({
    where: {
      expiresAt: { gte: start, lt: end },
    },
    include: { client: true },
  });

  if (memberships.length === 0) {
    return { created: 0 };
  }

  const data = memberships.map((membership) => ({
    clientId: membership.clientId,
    membershipId: membership.id,
    userId: membership.client.ownerId,
    type: NOTIFICATION_TYPE,
    text: `Абонемент «${membership.name}» клиента ${membership.client.name} заканчивается ${formatDate(membership.expiresAt)}.`,
    dedupeKey: `${membership.id}:${NOTIFICATION_TYPE}:${toDateKey(membership.expiresAt)}`,
  }));

  const result = await prisma.notification.createMany({
    data,
    skipDuplicates: true,
  });

  return { created: result.count };
}

function toDateKey(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export type Transport = {
  send: (notification: Notification) => Promise<void>;
};

export const consoleTransport: Transport = {
  async send(notification) {
    console.log(
      `[${notification.type}] ${notification.clientId} — ${notification.text}`,
    );
  },
};

export const transport: Transport = consoleTransport;

const MAX_ATTEMPTS = 3;

export async function sendPending(
  limit = 50,
  transportImpl: Transport = transport,
): Promise<{ sent: number; failed: number }> {
  const pending = await prisma.notification.findMany({
    where: { status: "pending" },
    take: limit,
    orderBy: { createdAt: "asc" },
  });

  let sent = 0;
  let failed = 0;

  for (const notification of pending) {
    try {
      await transportImpl.send(notification);
      await prisma.notification.update({
        where: { id: notification.id },
        data: { status: "sent", sentAt: new Date() },
      });
      sent += 1;
    } catch (error) {
      const attempts = notification.attempts + 1;
      await prisma.notification.update({
        where: { id: notification.id },
        data: {
          attempts,
          status: attempts >= MAX_ATTEMPTS ? "failed" : "pending",
        },
      });
      failed += 1;
      console.error(
        `[notifications] не удалось отправить ${notification.id}:`,
        error,
      );
    }
  }

  return { sent, failed };
}
