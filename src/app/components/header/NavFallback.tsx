export default function NavFallback() {
  return (
    <span aria-hidden="true" className="flex items-center gap-2">
      <span className="h-8 w-16 animate-pulse rounded-lg bg-[var(--u-color-canvas-2)]" />
      <span className="h-8 w-28 animate-pulse rounded-lg bg-[var(--u-color-canvas-2)]" />
    </span>
  );
}
