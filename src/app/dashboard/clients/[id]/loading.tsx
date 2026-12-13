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
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 animate-pulse rounded-full bg-[var(--u-color-canvas-2)]" />
            <div className="space-y-2">
              <div className="h-4 w-40 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
              <div className="h-3 w-28 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="h-16 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
            <div className="h-16 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
          </div>
        </div>

        <div className="u-card u-card--pad">
          <div className="h-5 w-40 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
          <div className="mt-4 space-y-3">
            <div className="h-12 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
            <div className="h-12 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;
