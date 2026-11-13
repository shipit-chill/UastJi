export default function NavFallback() {
  return (
    <span aria-hidden="true" className="flex items-center gap-1">
      <span className="h-7 w-16 animate-pulse rounded-lg bg-slate-100" />
      <span className="h-7 w-20 animate-pulse rounded-lg bg-slate-100" />
    </span>
  );
}
