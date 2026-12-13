"use client";

import { common } from "@/content/common";

export type ErrorNotificationProps = {
  message: string;
  onClose: () => void;
  leaving?: boolean;
};

export default function ErrorNotification({
  message,
  onClose,
  leaving = false,
}: ErrorNotificationProps) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`u-card relative w-full overflow-hidden rounded-xl border border-[var(--u-color-danger-line)] bg-white shadow-lg ring-1 ring-black/5 ${
        leaving ? "u-animate-notification-out" : "u-animate-notification-in"
      }`}
    >
      <div className="h-1 w-full bg-[var(--u-color-danger)]" />

      <div className="flex items-start gap-3 p-4 pr-12">
        <span
          aria-hidden="true"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--u-color-danger-soft)] text-[var(--u-color-danger)]"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5" />
            <path d="M12 16h.01" />
          </svg>
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-[var(--u-color-ink)]">
            {common.notificationsToast.title}
          </h2>
          <p className="mt-1 text-sm break-words text-[var(--u-color-muted)]">
            {message}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label={common.notificationsToast.close}
        className="absolute top-2 right-2 rounded-lg p-1.5 text-[var(--u-color-subtle)] transition-colors hover:bg-[var(--u-color-canvas-2)] hover:text-[var(--u-color-ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
  );
}
