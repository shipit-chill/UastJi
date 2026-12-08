import "server-only";

import { Resend } from "resend";

import { env } from "@/env";

export type SendEmailInput = {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  idempotencyKey?: string;
  headers?: Record<string, string>;
};

let resend: Resend | null = null;

function getResend(): Resend {
  if (!env.RESEND_API_KEY) {
    throw new Error(
      "RESEND_API_KEY не настроен: отправка email невозможна. Добавьте ключ в переменные окружения.",
    );
  }

  resend ??= new Resend(env.RESEND_API_KEY);
  return resend;
}

/**
 * Single gateway for outgoing email.
 *
 * The Resend client is created lazily, so importing this module never fails
 * when the key is missing. Every message gets an unsubscribe header, and
 * background jobs can pass an idempotency key to make retries safe.
 */
export async function sendEmail({
  to,
  subject,
  text,
  html,
  idempotencyKey,
  headers,
}: SendEmailInput): Promise<void> {
  const client = getResend();
  const from = env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";

  const { error } = await client.emails.send(
    {
      from,
      to,
      subject,
      text,
      html,
      headers: {
        "List-Unsubscribe": `<${env.NEXT_PUBLIC_APP_URL}/dashboard/notifications>`,
        ...headers,
      },
    },
    idempotencyKey ? { idempotencyKey } : undefined,
  );

  if (error) {
    throw new Error(error.message);
  }
}
