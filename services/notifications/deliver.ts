import "server-only";
import type { Notification } from "@prisma/client";
import prisma from "~/lib/prisma";
import { emailTransport } from "./email";
import { pushTransport } from "./push";

export async function deliver(n: Notification): Promise<void> {
  const user = await prisma.user.findUnique({ where: { id: n.userId } });
  if (!user) return;

  const channels: Promise<void>[] = [];

  if (user.emailNotifications && user.email) {
    channels.push(emailTransport.send(n, user));
  }

  if (user.pushNotifications) {
    const subscriptions = await prisma.pushSubscription.count({
      where: { userId: user.id },
    });

    if (subscriptions > 0) {
      channels.push(pushTransport.send(n, user));
    }
  }

  if (channels.length === 0) return;

  const results = await Promise.allSettled(channels);
  const rejected = results.filter(
    (result): result is PromiseRejectedResult => result.status === "rejected",
  );

  if (rejected.length === results.length) {
    throw rejected[0].reason;
  }

  for (const result of rejected) {
    console.error("[notifications] канал не доставлен:", result.reason);
  }
}
