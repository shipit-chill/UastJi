import "server-only";

import type { Notification } from "@prisma/client";

import { env } from "@/env";

export type NotificationEmail = {
  subject: string;
  text: string;
  html: string;
};

const SUBJECTS: Record<string, string> = {
  d3: "Абонемент истекает через 3 дня",
  d1: "Абонемент истекает завтра",
  d0: "Абонемент истекает сегодня",
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Builds subject, plain text and HTML for a membership expiration email. */
export function buildNotificationEmail(
  notification: Notification,
): NotificationEmail {
  const rule = notification.dedupeKey.split(":")[2];
  const subject = SUBJECTS[rule] ?? "Срок абонемента истекает";
  const text = notification.text;

  const html = [
    '<div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a">',
    `<p>${escapeHtml(text)}</p>`,
    '<p style="color:#64748b;font-size:13px">',
    "Это письмо отправлено автоматически. Отключить уведомления можно в",
    ' <a href="' +
      escapeHtml(env.NEXT_PUBLIC_APP_URL) +
      '/dashboard/notifications">настройках</a>.',
    "</p>",
    "</div>",
  ].join("");

  return { subject, text, html };
}
