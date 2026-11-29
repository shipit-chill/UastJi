import { getCurrentUser } from "@/lib/getCurrentUser";
import { NextResponse } from "next/server";
import prisma from "~/lib/prisma";

export async function GET() {
  const { data: user } = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 },
    );
  }

  const subscriptions = await prisma.pushSubscription.count({
    where: { userId: user.id },
  });

  return NextResponse.json({
    ok: true,
    subscriptions,
    vapidConfigured: Boolean(
      process.env.VAPID_PUBLIC_KEY &&
        process.env.VAPID_PRIVATE_KEY &&
        process.env.VAPID_SUBJECT,
    ),
  });
}
