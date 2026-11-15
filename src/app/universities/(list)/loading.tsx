export default function Loading() {
  return (
    <div className="container-page py-14" aria-busy="true" aria-live="polite">
      <div className="h-9 w-2/3 max-w-md animate-pulse rounded-lg bg-surface-muted" />
      <div className="mt-4 h-5 w-full max-w-xl animate-pulse rounded bg-surface-muted" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card h-60 animate-pulse bg-surface-sunken" />
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
