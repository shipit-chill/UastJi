"use client";

import { useCallback, useEffect, useState } from "react";
import Button from "./Button";

type Status =
  | "checking"
  | "unsupported"
  | "idle"
  | "loading"
  | "subscribed"
  | "error";

type TestState = "idle" | "loading" | "success" | "error";

type PermissionState = NotificationPermission | "unknown";

type EnvInfo = {
  origin: string;
  secure: boolean;
  standalone: boolean;
  ios: boolean;
  swActive: boolean;
};

type ServerState = {
  subscriptions: number;
  vapidConfigured: boolean;
};

function supportsPush() {
  return (
    typeof window !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

function readEnv(swActive: boolean): EnvInfo {
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;

  return {
    origin: window.location.origin,
    secure: window.isSecureContext,
    standalone,
    ios,
    swActive,
  };
}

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
  const [permission, setPermission] = useState<PermissionState>("unknown");
  const [env, setEnv] = useState<EnvInfo | null>(null);
  const [server, setServer] = useState<ServerState | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [testState, setTestState] = useState<TestState>("idle");
  const [testMessage, setTestMessage] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!supportsPush()) {
      setStatus("unsupported");
      return;
    }

    setPermission(Notification.permission);

    try {
      const registration = await navigator.serviceWorker.getRegistration();
      const subscription = await registration?.pushManager.getSubscription();

      setEnv(readEnv(Boolean(registration?.active)));
      setStatus(subscription ? "subscribed" : "idle");
    } catch (error) {
      setEnv(readEnv(false));
      setStatus("error");
      setMessage(error instanceof Error ? error.message : String(error));
    }

    try {
      const response = await fetch("/api/push/status");
      if (response.ok) {
        setServer((await response.json()) as ServerState);
      }
    } catch {
      // статус сервера не критичен для работы кнопки
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(refresh, 0);

    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };

    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", refresh);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", refresh);
    };
  }, [refresh]);

  async function subscribe() {
    setStatus("loading");
    setMessage(null);
    setTestMessage(null);

    try {
      if (!supportsPush()) {
        setStatus("unsupported");
        return;
      }

      const result = await Notification.requestPermission();
      setPermission(result);

      if (result !== "granted") {
        setStatus("idle");
        setMessage(
          result === "denied"
            ? "Браузер блокирует уведомления для этого сайта. Откройте настройки сайта (замок в адресной строке) → Уведомления → Разрешить, затем нажмите «Проверить снова»."
            : "Разрешение не выдано. Нажмите кнопку ещё раз и выберите «Разрешить».",
        );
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
      setMessage("Подписка сохранена на сервере.");
      await refresh();
    } catch (error) {
      console.error("[push] subscribe failed", error);
      setStatus("error");

      if (error instanceof DOMException && error.name === "NotAllowedError") {
        setMessage(
          "Браузер или система запрещают уведомления. Проверьте разрешения для браузера в настройках ОС, затем нажмите «Проверить снова».",
        );
      } else {
        setMessage(error instanceof Error ? error.message : String(error));
      }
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

  const canSubscribe =
    status === "idle" || status === "error" || status === "checking";

  return (
    <div className="space-y-2">
      {status === "unsupported" ? (
        <p className="text-xs text-red-600">
          Браузер не поддерживает push-уведомления. Нужен Chrome, Edge, Firefox
          или Safari 16.4+.
        </p>
      ) : (
        <Button
          variant={status === "subscribed" ? "secondary" : "primary"}
          size="sm"
          fullWidth
          onClick={subscribe}
          loading={status === "loading"}
          disabled={!canSubscribe}
        >
          {status === "subscribed"
            ? "Уведомления включены"
            : status === "checking"
              ? "Проверка…"
              : "Включить уведомления"}
        </Button>
      )}

      {status === "subscribed" && (
        <Button
          variant="secondary"
          size="sm"
          fullWidth
          onClick={sendTest}
          loading={testState === "loading"}
        >
          Отправить тестовое
        </Button>
      )}

      {message && (
        <p
          className={
            status === "error" ? "text-xs text-red-600" : "text-xs text-slate-600"
          }
        >
          {message}
        </p>
      )}

      {permission === "denied" && (
        <p className="text-xs text-red-600">
          Разрешение в браузере: <strong>denied</strong>. Пока оно такое, окно
          «Разрешить» не появится — сначала сбросьте блокировку в настройках
          сайта.
        </p>
      )}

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

      {env?.ios && !env.standalone && (
        <p className="text-xs text-amber-600">
          На iPhone push работает только если сайт добавлен на «Экран Домой».
        </p>
      )}

      <button
        type="button"
        onClick={refresh}
        className="text-xs font-medium text-blue-600 underline-offset-2 hover:underline"
      >
        Проверить снова
      </button>

      <details className="text-xs text-slate-500">
        <summary className="cursor-pointer select-none">Диагностика</summary>
        <ul className="mt-2 space-y-1">
          <li>Разрешение: {permission}</li>
          <li>Origin: {env?.origin ?? "—"}</li>
          <li>HTTPS: {env ? (env.secure ? "да" : "нет") : "—"}</li>
          <li>Service worker активен: {env ? (env.swActive ? "да" : "нет") : "—"}</li>
          <li>Подписок на сервере: {server?.subscriptions ?? "—"}</li>
          <li>
            VAPID на сервере:{" "}
            {server ? (server.vapidConfigured ? "настроен" : "не настроен") : "—"}
          </li>
        </ul>
      </details>
    </div>
  );
}
