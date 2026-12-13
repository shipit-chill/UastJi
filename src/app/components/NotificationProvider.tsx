"use client";

import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { common } from "@/content/common";

import ErrorNotification from "./ErrorToast";

const AUTO_DISMISS_MS = 6000;
const EXIT_ANIMATION_MS = 250;
const DEFAULT_MESSAGE = common.errors.default;

type NotificationItem = {
  id: string;
  message: string;
  leaving: boolean;
};

type NotificationContextValue = {
  showError: (message?: string | null) => void;
};

const NotificationContext = createContext<NotificationContextValue | null>(
  null,
);

let notificationCounter = 0;

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const timers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    const activeTimers = timers.current;

    return () => {
      activeTimers.forEach((timer) => clearTimeout(timer));
      activeTimers.clear();
    };
  }, []);

  const remove = useCallback((id: string) => {
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }

    setNotifications((items) => items.filter((item) => item.id !== id));
  }, []);

  const dismiss = useCallback(
    (id: string) => {
      const timer = timers.current.get(id);
      if (timer) {
        clearTimeout(timer);
        timers.current.delete(id);
      }

      setNotifications((items) =>
        items.map((item) =>
          item.id === id ? { ...item, leaving: true } : item,
        ),
      );

      const removeTimer = setTimeout(() => remove(id), EXIT_ANIMATION_MS);
      timers.current.set(id, removeTimer);
    },
    [remove],
  );

  const showError = useCallback(
    (message?: string | null) => {
      notificationCounter += 1;
      const id = `${Date.now()}-${notificationCounter}`;
      const text = message?.trim() || DEFAULT_MESSAGE;

      setNotifications((items) => [
        ...items,
        { id, message: text, leaving: false },
      ]);

      const dismissTimer = setTimeout(() => dismiss(id), AUTO_DISMISS_MS);
      timers.current.set(id, dismissTimer);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ showError }), [showError]);

  return (
    <NotificationContext.Provider value={value}>
      {children}

      <div
        role="region"
        aria-label={common.notificationsToast.region}
        className="pointer-events-none fixed right-4 bottom-4 left-4 z-50 flex max-h-[calc(100dvh-2rem)] flex-col gap-3 overflow-y-auto sm:right-6 sm:bottom-6 sm:left-auto sm:w-full sm:max-w-md"
      >
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="pointer-events-auto w-full overflow-hidden"
          >
            <ErrorNotification
              message={notification.message}
              leaving={notification.leaving}
              onClose={() => dismiss(notification.id)}
            />
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useErrorNotifications() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useErrorNotifications must be used within NotificationProvider",
    );
  }

  return context;
}
