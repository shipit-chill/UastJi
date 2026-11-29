import "server-only";
import type { Notification } from "@prisma/client";
import prisma from "~/lib/prisma";
import { emailTransport } from "./email";
import { pushTransport } from "./push";

export type ChannelStatus = "sent" | "skipped" | "failed";

export type DeliveryResult = {
  email: ChannelStatus;
  push: ChannelStatus;
  notes: string[];
};

type ChannelName = "email" | "push";

export async function deliver(n: Notification): Promise<DeliveryResult> {
  const user = await prisma.user.findUnique({ where: { id: n.userId } });

  if (!user) {
    return {
      email: "skipped",
      push: "skipped",
      notes: ["пользователь не найден"],
    };
  }

  const channels: Array<{ name: ChannelName; promise: Promise<void> }> = [];
  const notes: string[] = [];

  if (!user.emailNotifications) {
    notes.push("email: отключён пользователем");
  } else if (!user.email) {
    notes.push("email: не указан");
  } else {
    channels.push({ name: "email", promise: emailTransport.send(n, user) });
  }

  if (!user.pushNotifications) {
    notes.push("push: отключён пользователем");
  } else {
    const subscriptions = await prisma.pushSubscription.count({
      where: { userId: user.id },
    });

    if (subscriptions === 0) {
      notes.push("push: нет подписок на устройствах");
    } else {
      channels.push({ name: "push", promise: pushTransport.send(n, user) });
    }
  }

  const statuses: Record<ChannelName, ChannelStatus> = {
    email: "skipped",
    push: "skipped",
  };

  if (channels.length === 0) {
    return { ...statuses, notes };
  }

  const results = await Promise.allSettled(
    channels.map((channel) => channel.promise),
  );
  const errors: string[] = [];

  results.forEach((result, index) => {
    const name = channels[index].name;

    if (result.status === "fulfilled") {
      statuses[name] = "sent";
      return;
    }

    statuses[name] = "failed";
    const message =
      result.reason instanceof Error
        ? result.reason.message
        : String(result.reason);
    errors.push(`${name}: ${message}`);
  });

  if (errors.length === channels.length) {
    throw new Error(errors.join("; "));
  }

  if (errors.length > 0) {
    console.error("[notifications] часть каналов не доставлена:", errors);
  }

  return { ...statuses, notes: [...notes, ...errors] };
}
