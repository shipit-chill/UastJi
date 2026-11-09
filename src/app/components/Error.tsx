export type ErrorNotificationProps = {
  message?: string | null;
};
export default function ErrorNotification({ message }: ErrorNotificationProps) {
  return (
    <div className="fixed right-4 bottom-4 left-4 z-50 flex justify-end sm:right-6 sm:bottom-6 sm:left-auto">
      <div
        role="alert"
        aria-live="assertive"
        className="animate-notification-in w-full max-w-md overflow-hidden rounded-xl border border-red-200 bg-white shadow-lg ring-1 ring-black/5"
      >
        <div className="h-1 w-full bg-red-500" />

        <div className="flex items-start gap-3 p-4">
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
            <p className="mt-1 text-sm break-words text-slate-600">
              {message ||
                "Произошла непредвиденная ошибка. Попробуйте ещё раз."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
