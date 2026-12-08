import "server-only";

import type { Notification } from "@prisma/client";

import prisma from "~/lib/prisma";

import { emailTransport } from "./email";

export type ChannelStatus = "sent" | "skipped" | "failed";

export type DeliveryResult = {
  email: ChannelStatus;
  notes: string[];
};

/**
 * Delivers one notification. The recipient is resolved from the notification
 * itself, so the function works from cron and queue jobs without a session.
 */
export async function deliver(n: Notification): Promise<DeliveryResult> {
  const user = await prisma.user.findUnique({ where: { id: n.userId } });

  if (!user) {
    return { email: "skipped", notes: ["Получатель не найден"] };
  }

  if (!user.emailNotifications) {
    return { email: "skipped", notes: ["email: уведомления отключены"] };
  }

  if (!user.email) {
    return { email: "skipped", notes: ["email: адрес не заполнен"] };
  }

  await emailTransport.send(n, user);

  return { email: "sent", notes: [] };
}
