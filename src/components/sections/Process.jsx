import { processSteps } from '../../data/process'
import { Reveal } from '../ui/Reveal'

export function Process() {
  return (
    <section
      id="process"
      data-node="spec"
      aria-labelledby="process-heading"
      className="relative bg-[var(--color-blueprint)] px-[var(--spacing-gutter)] py-[var(--spacing-section-y)] text-[var(--color-ink)]"
    >
      <Reveal>
        <p className="mono text-[var(--color-ink)]">Node_spec · process</p>
        <h2 id="process-heading" className="font-display text-h2 mt-4 max-w-2xl font-extrabold">
          Documented, not just running.
        </h2>
      </Reveal>

      <ol className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2">
        {processSteps.map((step, i) => (
          <Reveal key={step.n} as="li" delay={i * 120} className="relative pl-2">
            <span
              aria-hidden="true"
              className="font-display absolute -top-10 -left-2 text-h2 font-extrabold opacity-10 select-none"
            >
              {step.n}
            </span>
            <div className="relative border-l-2 border-[var(--color-ink)] pl-6">
              <h3 className="font-display text-h3 font-bold">{step.title}</h3>
              <p className="mt-2 max-w-sm text-[var(--color-ink)]/80">{step.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
