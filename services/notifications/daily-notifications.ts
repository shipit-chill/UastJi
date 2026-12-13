import { DAY_MS, NOTIFICATION_TYPE } from "@/lib/constants";

import prisma from "~/lib/prisma";

import { RULES } from "./notifications";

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

export async function createDailyNotifications(): Promise<{ created: number }> {
  const now = new Date();
  let total = 0;

  for (const rule of RULES) {
    const start = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate() + rule.days,
      ),
    );
    const end = new Date(start.getTime() + DAY_MS);

    const memberships = await prisma.membership.findMany({
      where: {
        expiresAt: { gte: start, lt: end },
        remainingSessions: { gt: 0 }, // не напоминать про уже отработанные
      },
      include: { client: true },
    });

    if (memberships.length === 0) continue;

    const data = memberships.map((m) => ({
      clientId: m.clientId,
      membershipId: m.id,
      userId: m.client.ownerId,
      type: NOTIFICATION_TYPE,
      text: `Абонемент «${m.name}» клиента ${m.client.name} ${rule.label} (${formatDate(m.expiresAt)}), осталось ${m.remainingSessions} занятий.`,
      dedupeKey: `${m.id}:${NOTIFICATION_TYPE}:${rule.key}:${toDateKey(m.expiresAt)}`,
    }));

    const result = await prisma.notification.createMany({
      data,
      skipDuplicates: true,
    });
    total += result.count;
  }

  return { created: total };
}
