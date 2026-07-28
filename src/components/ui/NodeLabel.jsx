export function NodeLabel({ children, active = false }) {
  return (
    <span
      className="mono inline-flex items-center gap-2"
      style={{ color: active ? 'var(--color-signal)' : 'var(--color-wire)' }}
    >
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-full"
        style={{ background: active ? 'var(--color-signal)' : 'var(--color-wire)' }}
      />
      {children}
    </span>
  )
}
