import { stackGroups } from '../../data/process'
import { NodeLabel } from '../ui/NodeLabel'
import { Reveal } from '../ui/Reveal'

export function Stack() {
  return (
    <section
      id="stack"
      data-node="deps"
      aria-labelledby="stack-heading"
      className="px-[var(--spacing-gutter)] py-[var(--spacing-section-y)]"
    >
      <NodeLabel>Node_05 · dependencies</NodeLabel>
      <h2 id="stack-heading" className="sr-only">
        Stack
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
        {stackGroups.map((group, i) => (
          <Reveal key={group.label} delay={i * 80}>
            <p className="mono mb-3 text-[var(--color-wire)]">{group.label}</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {group.items.map((item) => (
                <li key={item}>
                  <span className="group relative text-[var(--color-body-on-void)] transition-colors hover:text-[var(--color-signal)]">
                    {item}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--color-signal)] transition-all duration-300 group-hover:w-full"
                    />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
