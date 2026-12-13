const Loading = () => {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 animate-pulse rounded-xl bg-slate-100" />
          <div className="space-y-2">
            <span className="block h-4 w-20 animate-pulse rounded bg-slate-100" />
            <span className="block h-3 w-32 animate-pulse rounded bg-slate-100" />
          </div>
        </div>

        <div className="mt-8 space-y-2">
          <span className="block h-8 w-24 animate-pulse rounded bg-slate-200/70" />
          <span className="block h-4 w-72 max-w-full animate-pulse rounded bg-slate-100" />
        </div>

        <div className="mt-6 space-y-3">
          <span className="block h-12 w-full animate-pulse rounded-lg bg-slate-100" />
          <span className="block h-12 w-full animate-pulse rounded-lg bg-slate-100" />
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <span className="mx-auto block h-3 w-56 max-w-full animate-pulse rounded bg-slate-100" />
        </div>
      </section>
    </main>
  );
};

export default Loading;
