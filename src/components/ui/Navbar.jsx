import { useState } from 'react'
import { site } from '../../site.config'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#stack', label: 'Stack' },
  { href: '#hook', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--wire-faint)] bg-[var(--color-void)]/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[var(--breakpoint-maxw)] items-center justify-between px-[var(--spacing-gutter)] py-4">
        <a
          href="#main"
          className="font-display text-lg font-extrabold text-white"
          style={{ fontVariationSettings: "'wdth' 125" }}
        >
          {site.name}
        </a>

        <nav className="mono hidden items-center gap-8 text-[var(--color-body-on-void)] md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-[var(--color-signal)]">
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#hook"
          className="mono hidden rounded-[var(--radius-card)] border border-[var(--color-signal)] px-4 py-2 text-[var(--color-signal)] transition-colors hover:bg-[var(--color-signal)] hover:text-[var(--color-void)] md:inline-block"
        >
          Start a workflow
        </a>

        <button
          type="button"
          className="mono text-[var(--color-body-on-void)] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="mono flex flex-col gap-1 border-t border-[var(--wire-faint)] px-[var(--spacing-gutter)] py-4 md:hidden"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2 text-[var(--color-body-on-void)] hover:text-[var(--color-signal)]"
            >
              {link.label}
            </a>
          ))}
          <a href="#hook" onClick={() => setOpen(false)} className="mt-2 py-2 text-[var(--color-signal)]">
            Start a workflow →
          </a>
        </nav>
      )}
    </header>
  )
}
