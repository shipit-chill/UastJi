import "server-only";

import { sendEmail } from "@/lib/email/sendEmail";

import type { Transport } from "./notifications";
import { buildNotificationEmail } from "./templates";

export const emailTransport: Transport = {
  async send(notification, user) {
    const { subject, text, html } = buildNotificationEmail(notification);

    await sendEmail({
      to: user.email,
      subject,
      text,
      html,
      idempotencyKey: notification.id,
    });
  },
};
