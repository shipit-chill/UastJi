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
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 animate-pulse rounded-full bg-slate-100" />
            <div className="space-y-2">
              <div className="h-4 w-40 animate-pulse rounded bg-slate-100" />
              <div className="h-3 w-28 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="h-16 animate-pulse rounded-xl bg-slate-50" />
            <div className="h-16 animate-pulse rounded-xl bg-slate-50" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="h-5 w-40 animate-pulse rounded bg-slate-100" />
          <div className="mt-4 space-y-3">
            <div className="h-12 animate-pulse rounded-xl bg-slate-50" />
            <div className="h-12 animate-pulse rounded-xl bg-slate-50" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
