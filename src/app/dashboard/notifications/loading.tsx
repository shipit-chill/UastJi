const Loading = () => {
  return (
    <>
      <div className="space-y-2">
        <div className="h-3.5 w-16 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        <div className="h-8 w-48 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
      </div>

      <div className="mt-6 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="u-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 animate-pulse rounded-full bg-[var(--u-color-canvas-2)]" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-32 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
                    <div className="h-3 w-24 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
                  </div>
                </div>
                <div className="h-6 w-24 animate-pulse rounded-full bg-[var(--u-color-canvas-2)]" />
              </div>
              <div className="mt-4 h-16 w-full animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
            </div>
          ))}
        </div>

        <aside className="u-card u-card--pad">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
            <div className="space-y-2">
              <div className="h-4 w-36 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
              <div className="h-3 w-28 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
            </div>
          </div>
          <div className="mt-4 h-14 w-full animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
          <div className="mt-3 h-10 w-full animate-pulse rounded-lg bg-[var(--u-color-canvas-2)]" />
        </aside>
      </div>
    </>
  );
};

export default Loading;
