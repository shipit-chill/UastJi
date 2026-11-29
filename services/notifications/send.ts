import prisma from "~/lib/prisma";
import { deliver, type DeliveryResult } from "./deliver";
import { MAX_ATTEMPTS } from "./notifications";

export type SendPendingResult = {
  sent: number;
  failed: number;
  deliveries: Array<{
    id: string;
    outcome: "sent" | "failed";
    email: DeliveryResult["email"];
    push: DeliveryResult["push"];
    notes: string[];
  }>;
};

export async function sendPending(
  limit = 50,
  deliverN = deliver,
): Promise<SendPendingResult> {
  const pending = await prisma.notification.findMany({
    where: { status: "pending" },
    take: limit,
    orderBy: { createdAt: "asc" },
  });

  let sent = 0;
  let failed = 0;
  const deliveries: SendPendingResult["deliveries"] = [];

  for (const notification of pending) {
    try {
      const result = await deliverN(notification);
      await prisma.notification.update({
        where: { id: notification.id },
        data: { status: "sent", sentAt: new Date() },
      });
      sent += 1;
      deliveries.push({
        id: notification.id,
        outcome: "sent",
        email: result.email,
        push: result.push,
        notes: result.notes,
      });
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
      deliveries.push({
        id: notification.id,
        outcome: "failed",
        email: "skipped",
        push: "skipped",
        notes: [error instanceof Error ? error.message : String(error)],
      });
      console.error(
        `[notifications] не удалось отправить ${notification.id}:`,
        error,
      );
    }
  }

  return { sent, failed, deliveries };
}
