"use client";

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
      className={`relative w-full overflow-hidden rounded-xl border border-red-200 bg-white shadow-lg ring-1 ring-black/5 ${
        leaving ? "animate-notification-out" : "animate-notification-in"
      }`}
    >
      <div className="h-1 w-full bg-red-500" />

      <div className="flex items-start gap-3 p-4 pr-12">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600"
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
          <h2 className="text-sm font-semibold text-slate-900">
            Что-то пошло не так
          </h2>
          <p className="mt-1 text-sm break-words text-slate-600">{message}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Закрыть уведомление"
        className="absolute top-2 right-2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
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
