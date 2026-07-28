export function MonoChip({ children }) {
  return (
    <span className="mono inline-flex items-center gap-1 rounded-pill border border-[var(--wire-faint)] px-3 py-1 text-[var(--color-wire)]">
      {children}
    </span>
  )
}
