const Loading = () => {
  return (
    <>
      <div className="space-y-2">
        <div className="h-3.5 w-16 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        <div className="h-8 w-48 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
      </div>

      <div className="mt-6 grid items-start gap-4 lg:grid-cols-3">
        <div className="u-card u-card--pad lg:col-span-2">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 animate-pulse rounded-full bg-[var(--u-color-canvas-2)]" />
            <div className="space-y-2">
              <div className="h-4 w-24 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
              <div className="h-3 w-32 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-12 animate-pulse rounded-xl border border-[var(--u-color-line-soft)] bg-[var(--u-color-raised)]"
              />
            ))}
          </div>
        </div>

        <aside className="u-card u-card--pad">
          <div className="h-5 w-40 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
          <div className="mt-2 h-3 w-48 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
          <div className="mt-5 space-y-3">
            <div className="h-16 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
            <div className="h-16 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
          </div>
        </aside>
      </div>
    </>
  );
};

export default Loading;
