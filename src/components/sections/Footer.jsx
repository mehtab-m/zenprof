import { site } from '../../site.config'

export function Footer() {
  const socialEntries = Object.entries(site.socials).filter(([, url]) => url)

  return (
    <footer className="border-t border-[var(--wire-faint)] px-[var(--spacing-gutter)] py-12">
      <div
        className="font-display text-hero relative font-extrabold text-white"
        style={{ fontVariationSettings: "'wdth' 125", lineHeight: 0.85 }}
      >
        {site.name}
        <span
          aria-hidden="true"
          className="ml-2 inline-block h-3 w-3 rounded-full align-middle"
          style={{ background: 'var(--color-signal)', boxShadow: '0 0 12px var(--signal-glow)' }}
        />
      </div>

      <div className="mono mt-8 flex flex-wrap items-center justify-between gap-4 text-[var(--color-wire)]">
        <div className="flex gap-6">
          {socialEntries.length > 0 ? (
            socialEntries.map(([key, url]) => (
              <a key={key} href={url} target="_blank" rel="noreferrer" className="hover:text-[var(--color-signal)]">
                {key}
              </a>
            ))
          ) : (
            <span>{site.location}</span>
          )}
        </div>
        <p>&gt; exec complete · 0 errors</p>
      </div>
    </footer>
  )
}
