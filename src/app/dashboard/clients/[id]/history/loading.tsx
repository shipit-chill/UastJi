const Loading = () => {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <div className="h-3.5 w-32 animate-pulse rounded bg-slate-200/70" />

      <div className="mt-4 space-y-2">
        <div className="h-8 w-64 animate-pulse rounded bg-slate-200/70" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded bg-slate-200/70" />
      </div>

      <div className="mt-8 space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="h-10 w-56 animate-pulse rounded-xl bg-slate-100" />

          <div className="mt-6 space-y-3">
            {[0, 1, 2, 3].map((row) => (
              <div
                key={row}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
              >
                <div className="h-9 w-9 shrink-0 animate-pulse rounded-lg bg-slate-200/70" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-32 animate-pulse rounded bg-slate-200/70" />
                  <div className="h-3 w-24 animate-pulse rounded bg-slate-200/70" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:px-6">
          <div className="h-8 w-24 animate-pulse rounded-lg bg-slate-100" />
          <div className="h-4 w-40 animate-pulse rounded bg-slate-100" />
          <div className="h-8 w-24 animate-pulse rounded-lg bg-slate-100" />
        </div>
      </div>
    </div>
  );
};

export default Loading;
