import "server-only";
import type { Notification } from "@prisma/client";
import prisma from "~/lib/prisma";
import { emailTransport } from "./email";
import { getCurrentUser } from "@/lib/getCurrentUser";

export type ChannelStatus = "sent" | "skipped" | "failed";

export type DeliveryResult = {
  email: ChannelStatus;
  notes: string[];
};

export async function deliver(n: Notification): Promise<DeliveryResult> {
  const getUser = await getCurrentUser();
  const user = await prisma.user.findUnique({ where: { id: n.userId } });

  if (!getUser.success || getUser.data.id !== user?.id) {
    return {
      email: "skipped",
      notes: [getUser?.error ?? "пользователь не найден"],
    };
  }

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
