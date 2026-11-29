"use client";

import { useEffect, useState } from "react";
import Button from "./Button";

type Status =
  | "checking"
  | "unsupported"
  | "denied"
  | "idle"
  | "loading"
  | "subscribed"
  | "error";

type TestState = "idle" | "loading" | "success" | "error";

const statusText: Partial<Record<Status, string>> = {
  unsupported: "Браузер не поддерживает push-уведомления.",
  denied: "Уведомления запрещены в настройках браузера.",
  subscribed: "Push-уведомления включены.",
  error: "Не удалось включить уведомления.",
};

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  const rawData = atob(base64);

  return Uint8Array.from(rawData, (char) => char.charCodeAt(0));
}

export default function EnablePushButton() {
  const [status, setStatus] = useState<Status>("checking");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [testState, setTestState] = useState<TestState>("idle");
  const [testMessage, setTestMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      if (
        !("serviceWorker" in navigator) ||
        !("PushManager" in window) ||
        !("Notification" in window)
      ) {
        setStatus("unsupported");
        return;
      }

      if (Notification.permission === "denied") {
        setStatus("denied");
        return;
      }

      const registration = await navigator.serviceWorker.getRegistration();
      const subscription = await registration?.pushManager.getSubscription();

      if (!cancelled) {
        setStatus(subscription ? "subscribed" : "idle");
      }
    }

    check().catch((error) => {
      if (!cancelled) {
        setStatus("error");
        setErrorMessage(
          error instanceof Error ? error.message : String(error),
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  async function subscribe() {
    setStatus("loading");
    setErrorMessage(null);
    setTestMessage(null);

    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setStatus(permission === "denied" ? "denied" : "idle");
        return;
      }

      const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
      if (!publicKey) {
        throw new Error(
          "NEXT_PUBLIC_VAPID_PUBLIC_KEY не задан при сборке приложения",
        );
      }

      const registration = await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;

      const existing = await registration.pushManager.getSubscription();
      const subscription =
        existing ??
        (await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(publicKey),
        }));

      const response = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subscription.toJSON()),
      });

      if (!response.ok) {
        throw new Error(`Не удалось сохранить подписку (${response.status})`);
      }

      setStatus("subscribed");
    } catch (error) {
      console.error("[push] subscribe failed", error);
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : String(error));
    }
  }

  async function sendTest() {
    setTestState("loading");
    setTestMessage(null);

    try {
      const response = await fetch("/api/push/test", { method: "POST" });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        sent?: number;
        subscriptions?: number;
      };

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? `Ошибка запроса (${response.status})`);
      }

      setTestState("success");
      setTestMessage(
        `Отправлено на подписок: ${data.sent ?? 0} из ${data.subscriptions ?? 0}.`,
      );
    } catch (error) {
      setTestState("error");
      setTestMessage(
        error instanceof Error ? error.message : "Не удалось отправить.",
      );
    }
  }

  const disabled =
    status === "checking" ||
    status === "loading" ||
    status === "subscribed" ||
    status === "unsupported" ||
    status === "denied";

  return (
    <div className="space-y-2">
      <Button
        variant={status === "subscribed" ? "secondary" : "primary"}
        size="sm"
        fullWidth
        onClick={subscribe}
        loading={status === "loading"}
        disabled={disabled}
      >
        {status === "subscribed"
          ? "Уведомления включены"
          : status === "checking"
            ? "Проверка…"
            : "Включить уведомления"}
      </Button>

      {statusText[status] && (
        <p className="text-xs text-slate-500">{statusText[status]}</p>
      )}

      {status === "error" && errorMessage && (
        <p className="text-xs text-red-600">{errorMessage}</p>
      )}

      {status === "subscribed" && (
        <div className="space-y-2">
          <Button
            variant="secondary"
            size="sm"
            fullWidth
            onClick={sendTest}
            loading={testState === "loading"}
          >
            Отправить тестовое
          </Button>

          {testMessage && (
            <p
              className={
                testState === "success"
                  ? "text-xs text-emerald-600"
                  : "text-xs text-red-600"
              }
            >
              {testMessage}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
