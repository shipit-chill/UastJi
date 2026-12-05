import prisma from "~/lib/prisma";
import { deliver, type DeliveryResult } from "./deliver";
import { MAX_ATTEMPTS } from "./notifications";
import { getCurrentUser } from "@/lib/getCurrentUser";

export type SendPendingResult = {
  sent: number;
  failed: number;
  deliveries: Array<{
    id: string;
    outcome: "sent" | "failed";
    email: DeliveryResult["email"];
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

      const getUser = await getCurrentUser();
      if (!getUser.success) {
        throw new Error();
      }
      const user = await prisma.user.findUnique({
        where: {
          id: getUser.data.id,
        },
      });

      if (user?.appNotifications) {
        await prisma.notification.update({
          where: { id: notification.id },
          data: { status: "sent", sentAt: new Date() },
        });
        sent += 1;
        deliveries.push({
          id: notification.id,
          outcome: "sent",
          email: result.email,
          notes: result.notes,
        });
      }
      else if(!user?.appNotifications){
     
      }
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
