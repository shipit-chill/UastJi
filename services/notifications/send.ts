import prisma from "~/lib/prisma";
import { deliver } from "./deliver";
import { MAX_ATTEMPTS } from "./notifications";

export async function sendPending(
  limit = 50,
  deliverN = deliver,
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
      await deliverN(notification);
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
