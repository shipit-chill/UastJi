import "server-only";
import {
  sendNotification,
  setVapidDetails,
  WebPushError,
} from "web-push";
import prisma from "~/lib/prisma";
import type { Transport } from "./notifications";

let vapidConfigured = false;

function ensureVapid() {
  if (vapidConfigured) return;

  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT;

  if (!publicKey || !privateKey || !subject) {
    throw new Error("VAPID keys are not configured");
  }

  setVapidDetails(subject, publicKey, privateKey);
  vapidConfigured = true;
}

export const pushTransport: Transport = {
  async send(n, user) {
    ensureVapid();

    const subscriptions = await prisma.pushSubscription.findMany({
      where: { userId: user.id },
    });
    if (subscriptions.length === 0) return; // нет подписок — это не ошибка

    const payload = JSON.stringify({
      title: "Абонемент",
      body: n.text,
      url: "/dashboard/clients",
    });

    let delivered = 0;
    let failed = 0;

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
        delivered += 1;
      } catch (error) {
        failed += 1;

        if (error instanceof WebPushError) {
          if (error.statusCode === 404 || error.statusCode === 410) {
            await prisma.pushSubscription.deleteMany({
              where: { id: subscription.id },
            });
          } else {
            console.error("[push] ошибка", error.statusCode, error.body);
          }
        } else {
          console.error("[push] ошибка", error);
        }
      }
    }

    if (delivered === 0 && failed > 0) {
      throw new Error(`push: не доставлено ни одной подписки (${failed})`);
    }
  },
};
