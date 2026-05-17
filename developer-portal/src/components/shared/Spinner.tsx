export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-sm text-black/60">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--accent)] border-r-transparent" />
      <span>{label}</span>
    </div>
  );
}
