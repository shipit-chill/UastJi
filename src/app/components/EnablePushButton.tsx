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

const statusText: Partial<Record<Status, string>> = {
  unsupported: "Браузер не поддерживает push-уведомления.",
  denied: "Уведомления запрещены в настройках браузера.",
  subscribed: "Push-уведомления включены.",
  error: "Не удалось включить уведомления. Попробуйте ещё раз.",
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

    check().catch(() => {
      if (!cancelled) setStatus("error");
    });

    return () => {
      cancelled = true;
    };
  }, []);

  async function subscribe() {
    setStatus("loading");

    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setStatus(permission === "denied" ? "denied" : "idle");
        return;
      }

      const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
      if (!publicKey) {
        throw new Error("NEXT_PUBLIC_VAPID_PUBLIC_KEY is not set");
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
        throw new Error(`Subscribe request failed: ${response.status}`);
      }

      setStatus("subscribed");
    } catch (error) {
      console.error("[push] subscribe failed", error);
      setStatus("error");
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
    </div>
  );
}
