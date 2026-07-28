import { capabilities } from '../../data/capabilities'
import { NodeLabel } from '../ui/NodeLabel'
import { Reveal } from '../ui/Reveal'

export function Capabilities() {
  return (
    <section
      id="capabilities"
      data-node="fn_01"
      aria-labelledby="capabilities-heading"
      className="px-[var(--spacing-gutter)] py-[var(--spacing-section-y)]"
    >
      <Reveal>
        <NodeLabel>Node_01 · function</NodeLabel>
        <h2
          id="capabilities-heading"
          className="font-display text-h2 mt-4 max-w-3xl leading-tight font-extrabold text-white"
        >
          Automation is the practice. The rest is what it needs to run.
        </h2>
      </Reveal>

      <div className="mt-16 border-t border-[var(--wire-faint)]">
        {capabilities.map((cap, i) => (
          <Reveal
            key={cap.n}
            delay={i * 120}
            className="group relative grid grid-cols-[3rem_1fr] gap-6 border-b border-[var(--wire-faint)] py-8 md:grid-cols-[4rem_1fr]"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-px w-0 bg-[var(--color-signal)] transition-[width] duration-300 group-hover:w-full"
            />
            <span className="mono text-[var(--color-wire)] transition-colors group-hover:text-[var(--color-signal)]">
              {cap.n}
            </span>
            <div className="transition-transform duration-300 group-hover:-translate-y-1">
              <h3
                className={
                  cap.primary
                    ? 'font-display text-h3 mb-3 font-bold text-white'
                    : 'font-display mb-3 text-lg font-bold text-white'
                }
              >
                {cap.title}
              </h3>
              <p className="max-w-2xl text-[var(--color-body-on-void)]">{cap.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
