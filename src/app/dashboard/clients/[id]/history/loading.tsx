const Loading = () => {
  return (
    <>
      <div className="space-y-2">
        <div className="h-3.5 w-32 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        <div className="h-3 w-16 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        <div className="h-8 w-64 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
      </div>

      <div className="mt-6 space-y-4">
        <div className="u-card u-card--pad">
          <div className="h-10 w-56 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />

          <div className="mt-6 space-y-3">
            {[0, 1, 2, 3].map((row) => (
              <div
                key={row}
                className="flex items-start gap-3 rounded-xl border border-[var(--u-color-line-soft)] bg-[var(--u-color-raised)] p-4"
              >
                <div className="h-9 w-9 shrink-0 animate-pulse rounded-lg bg-[var(--u-color-canvas-2)]" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-32 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
                  <div className="h-3 w-24 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="u-card flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="h-8 w-24 animate-pulse rounded-lg bg-[var(--u-color-canvas-2)]" />
          <div className="h-4 w-40 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
          <div className="h-8 w-24 animate-pulse rounded-lg bg-[var(--u-color-canvas-2)]" />
        </div>
      </div>
    </>
  );
};

export default Loading;
