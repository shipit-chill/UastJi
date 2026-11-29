import "server-only";
import { sendNotification, setVapidDetails, WebPushError } from "web-push";
import prisma from "~/lib/prisma";
import type { Transport } from "./notifications";

export type PushResult = {
  subscriptions: number;
  sent: number;
  failed: number;
  errors: string[];
};

let vapidConfigured = false;

function ensureVapid() {
  if (vapidConfigured) return;

  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT;

  const missing = [
    !publicKey && "VAPID_PUBLIC_KEY",
    !privateKey && "VAPID_PRIVATE_KEY",
    !subject && "VAPID_SUBJECT",
  ].filter(Boolean);

  if (!publicKey || !privateKey || !subject) {
    throw new Error(`не заданы переменные: ${missing.join(", ")}`);
  }

  if (!subject.startsWith("mailto:") && !subject.startsWith("https://")) {
    throw new Error("VAPID_SUBJECT должен начинаться с mailto: или https://");
  }

  setVapidDetails(subject, publicKey, privateKey);
  vapidConfigured = true;
}

async function sendToUser(userId: string, text: string): Promise<PushResult> {
  const subscriptions = await prisma.pushSubscription.findMany({
    where: { userId },
  });

  if (subscriptions.length === 0) {
    return {
      subscriptions: 0,
      sent: 0,
      failed: 0,
      errors: ["нет подписок у пользователя"],
    };
  }

  ensureVapid();

  const payload = JSON.stringify({
    title: "Абонемент",
    body: text,
    url: "/dashboard/clients",
  });

  let sent = 0;
  let failed = 0;
  const errors: string[] = [];

  for (const subscription of subscriptions) {
    try {
      await sendNotification(
        {
          endpoint: subscription.endpoint,
          keys: {
            p256dh: subscription.p256dh,
            auth: subscription.auth,
          },
        },
        payload,
        { TTL: 24 * 60 * 60, urgency: "normal" },
      );
      sent += 1;
    } catch (error) {
      failed += 1;

      if (error instanceof WebPushError) {
        if (error.statusCode === 404 || error.statusCode === 410) {
          errors.push(`подписка ${subscription.id} удалена (${error.statusCode})`);
          await prisma.pushSubscription.deleteMany({
            where: { id: subscription.id },
          });
        } else {
          errors.push(`подписка ${subscription.id}: ${error.statusCode} ${error.body}`);
          console.error("[push] ошибка", error.statusCode, error.body);
        }
      } else {
        const message = error instanceof Error ? error.message : String(error);
        errors.push(`подписка ${subscription.id}: ${message}`);
        console.error("[push] ошибка", error);
      }
    }
  }

  return {
    subscriptions: subscriptions.length,
    sent,
    failed,
    errors,
  };
}

export const pushTransport: Transport = {
  async send(n, user) {
    const result = await sendToUser(user.id, n.text);

    if (result.sent === 0) {
      throw new Error(`push не доставлен: ${result.errors.join("; ")}`);
    }

    if (result.failed > 0) {
      console.error("[push] часть подписок не доставлена:", result.errors);
    }
  },
};

export async function sendTestPush(userId: string): Promise<PushResult> {
  return sendToUser(
    userId,
    "Тестовое push-уведомление. Если вы его видите, всё работает.",
  );
}
