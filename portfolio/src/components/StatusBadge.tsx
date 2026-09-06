export function StatusBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3 py-1.5">
      <span aria-hidden className="relative flex h-1.5 w-1.5">
        <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-accent" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      <span className="mono text-[0.6875rem] tracking-wide text-muted">
        {label}
      </span>
    </span>
  );
}
