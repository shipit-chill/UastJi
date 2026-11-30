import "server-only";
import type { Notification } from "@prisma/client";
import prisma from "~/lib/prisma";
import { emailTransport } from "./email";

export type ChannelStatus = "sent" | "skipped" | "failed";

export type DeliveryResult = {
  email: ChannelStatus;
  notes: string[];
};

export async function deliver(n: Notification): Promise<DeliveryResult> {
  const user = await prisma.user.findUnique({ where: { id: n.userId } });

  if (!user) {
    return { email: "skipped", notes: ["пользователь не найден"] };
  }

  if (!user.emailNotifications) {
    return { email: "skipped", notes: ["email: отключён пользователем"] };
  }

  if (!user.email) {
    return { email: "skipped", notes: ["email: не указан"] };
  }

  await emailTransport.send(n, user);

  return { email: "sent", notes: [] };
}
