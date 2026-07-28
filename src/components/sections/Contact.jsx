import { useState } from 'react'
import { site } from '../../site.config'
import { Reveal } from '../ui/Reveal'

const CHIPS = ['Automation', 'Web', 'Mobile', 'AI', 'Not sure yet']

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [values, setValues] = useState({ name: '', email: '', company: '', process: '' })
  const [selectedChips, setSelectedChips] = useState([])
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  function toggleChip(chip) {
    setSelectedChips((prev) => (prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]))
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!values.name.trim()) {
      setError('Add your name so we know who to reply to.')
      return
    }
    if (!values.email.trim() || !EMAIL_RE.test(values.email)) {
      setError('Add an email so we can reply.')
      return
    }
    if (!values.process.trim()) {
      setError("Tell us what the manual process is — that's the whole point.")
      return
    }

    setError('')
    setSent(true)
  }

  if (sent) {
    return (
      <section
        id="hook"
        data-node="hook"
        className="px-[var(--spacing-gutter)] py-[var(--spacing-section-y)]"
      >
        <p className="mono text-[var(--color-signal)]">✓ received · we reply within one working day</p>
      </section>
    )
  }

  return (
    <section
      id="hook"
      data-node="hook"
      aria-labelledby="contact-heading"
      className="px-[var(--spacing-gutter)] py-[var(--spacing-section-y)]"
    >
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
        <Reveal>
          <h2 id="contact-heading" className="font-display text-h2 font-extrabold text-white">
            Tell us what your team keeps doing by hand.
          </h2>
          <p className="mt-6 max-w-md text-[var(--color-body-on-void)]">
            Send the details and we'll come back with what we'd automate first, and roughly what it
            would take.
          </p>

          <div className="mono mt-10 space-y-2 text-[var(--color-body-on-void)]">
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-[var(--color-signal)]">
                {site.email}
              </a>
            </p>
            {site.calendly && (
              <p>
                <a
                  href={site.calendly}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-signal)]"
                >
                  Book a call →
                </a>
              </p>
            )}
          </div>
        </Reveal>

        <Reveal
          as="form"
          delay={150}
          onSubmit={handleSubmit}
          noValidate
          className="rounded-[var(--radius-card)] bg-[var(--color-panel)] p-8"
        >
          <Field
            label="Name"
            value={values.name}
            onChange={(v) => setValues((s) => ({ ...s, name: v }))}
          />
          <Field
            label="Email"
            type="email"
            value={values.email}
            onChange={(v) => setValues((s) => ({ ...s, email: v }))}
          />
          <Field
            label="Company"
            value={values.company}
            onChange={(v) => setValues((s) => ({ ...s, company: v }))}
          />
          <Field
            label="What's the manual process?"
            as="textarea"
            value={values.process}
            onChange={(v) => setValues((s) => ({ ...s, process: v }))}
          />

          <div className="mt-6">
            <p className="mono mb-3 text-[var(--color-wire)]">What do you need</p>
            <div className="flex flex-wrap gap-2">
              {CHIPS.map((chip) => {
                const selected = selectedChips.includes(chip)
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => toggleChip(chip)}
                    aria-pressed={selected}
                    className="mono rounded-pill border px-3 py-1.5 transition-colors"
                    style={{
                      borderColor: selected ? 'var(--color-signal)' : 'var(--wire-faint)',
                      color: selected ? 'var(--color-signal)' : 'var(--color-wire)',
                    }}
                  >
                    {chip}
                  </button>
                )
              })}
            </div>
          </div>

          {error && (
            <p role="alert" className="mono mt-6 text-[var(--color-signal)]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mono mt-8 w-full rounded-[var(--radius-card)] border border-[var(--color-signal)] py-3.5 text-[var(--color-signal)] transition-colors hover:bg-[var(--color-signal)] hover:text-[var(--color-void)]"
          >
            Send it over
          </button>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, value, onChange, type = 'text', as = 'input' }) {
  const Comp = as
  return (
    <label className="mb-6 block">
      <span className="mono mb-2 block text-[var(--color-wire)]">{label}</span>
      <Comp
        type={as === 'input' ? type : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={as === 'textarea' ? 4 : undefined}
        className="w-full border-b-2 border-[var(--wire-faint)] bg-transparent py-2 text-[var(--color-body-on-void)] outline-none transition-colors focus:border-[var(--color-signal)]"
      />
    </label>
  )
}
