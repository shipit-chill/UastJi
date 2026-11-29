import { getCurrentUser } from "@/lib/getCurrentUser";
import { NextResponse } from "next/server";
import { sendTestPush } from "~/services/notifications/push";

export async function POST() {
  const { data: user } = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 },
    );
  }

  try {
    const result = await sendTestPush(user.id);

    if (result.subscriptions === 0) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Нет активной подписки на этом устройстве. Включите уведомления и разрешите их в браузере.",
          ...result,
        },
        { status: 409 },
      );
    }

    if (result.sent === 0) {
      return NextResponse.json(
        {
          ok: false,
          error: `Не удалось доставить push: ${result.errors.join("; ")}`,
          ...result,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[push] test failed", error);
    return NextResponse.json(
      { ok: false, error: message },
      { status: 500 },
    );
  }
}
