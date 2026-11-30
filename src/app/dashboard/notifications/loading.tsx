const Loading = () => {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <div className="space-y-2">
        <div className="h-3.5 w-16 animate-pulse rounded bg-slate-200/70" />
        <div className="h-8 w-48 animate-pulse rounded bg-slate-200/70" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-slate-200/70" />
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 animate-pulse rounded-full bg-slate-100" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-32 animate-pulse rounded bg-slate-100" />
                    <div className="h-3 w-24 animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
                <div className="h-6 w-24 animate-pulse rounded-full bg-slate-100" />
              </div>
              <div className="mt-4 h-16 w-full animate-pulse rounded-xl bg-slate-50" />
            </div>
          ))}
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 animate-pulse rounded-xl bg-slate-100" />
            <div className="space-y-2">
              <div className="h-4 w-36 animate-pulse rounded bg-slate-100" />
              <div className="h-3 w-28 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="mt-4 h-14 w-full animate-pulse rounded-xl bg-slate-50" />
          <div className="mt-3 h-10 w-full animate-pulse rounded-lg bg-slate-100" />
        </aside>
      </div>
    </div>
  );
};

export default Loading;
