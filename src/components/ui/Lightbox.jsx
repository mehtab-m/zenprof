import { useEffect, useRef } from 'react'

export function Lightbox({ src, title, onClose }) {
  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)
  const returnFocusRef = useRef(document.activeElement)

  useEffect(() => {
    closeBtnRef.current?.focus()
    const previousActive = returnFocusRef.current

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll(
        'button, [href], video, [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (previousActive instanceof HTMLElement) previousActive.focus()
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-[var(--color-void)]/95 p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} video`}
      ref={dialogRef}
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        className="mono absolute top-6 right-6 rounded-[var(--radius-card)] border border-[var(--wire-faint)] px-3 py-2 text-[var(--color-body-on-void)] hover:border-[var(--color-signal)] hover:text-[var(--color-signal)]"
      >
        Close ✕
      </button>
      <video
        src={src}
        controls
        autoPlay
        playsInline
        aria-label={`${title} — full video`}
        className="max-h-[85vh] max-w-[90vw] rounded-[var(--radius-card)]"
      />
    </div>
  )
}
