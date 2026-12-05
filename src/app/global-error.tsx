"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="ru" className="h-full">
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900 antialiased">
        <main className="flex flex-1 items-center justify-center px-4 py-16">
          <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <span
              aria-hidden="true"
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600"
            >
              <svg
                className="h-7 w-7"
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

            <h1 className="mt-5 text-2xl font-semibold tracking-tight text-slate-900">
              Критическая ошибка
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Приложение не смогло загрузиться. Обновите страницу — если ошибка
              повторится, попробуйте позже.
            </p>

            {error.digest ? (
              <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-slate-400">
                Код: {error.digest}
              </p>
            ) : null}

            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex w-full cursor-pointer items-center justify-center rounded-lg border border-blue-600 bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2"
            >
              Перезагрузить
            </button>
          </section>
        </main>
      </body>
    </html>
  );
}
