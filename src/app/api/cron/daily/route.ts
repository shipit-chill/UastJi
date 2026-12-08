import { NextResponse } from "next/server";

import { timingSafeEqual } from "node:crypto";

import { env } from "@/env";

import { createDailyNotifications } from "~/services/notifications/daily-notifications";
import { sendPending } from "~/services/notifications/send";

export const maxDuration = 60;

export async function GET(request: Request) {
  const secret = env.CRON_SECRET;
  if (!secret) {
    console.error("[cron] CRON_SECRET is not set");
    return NextResponse.json(
      { ok: false, error: "CRON_SECRET is not configured" },
      { status: 500 },
    );
  }

  const authHeader = request.headers.get("authorization") ?? "";
  if (!isAuthorized(authHeader, secret)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 },
    );
  }

  try {
    const { created } = await createDailyNotifications();
    const { sent, failed, deliveries } = await sendPending();

    return NextResponse.json({ ok: true, created, sent, failed, deliveries });
  } catch (error) {
    console.error("[cron] daily run failed", error);
    return NextResponse.json(
      { ok: false, error: "Cron run failed" },
      { status: 500 },
    );
  }
}

function isAuthorized(header: string, secret: string): boolean {
  const provided = Buffer.from(header);
  const expected = Buffer.from(`Bearer ${secret}`);

  return (
    provided.length === expected.length && timingSafeEqual(provided, expected)
  );
}
