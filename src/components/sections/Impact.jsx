import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { impactMetrics } from '../../data/process'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Reveal } from '../ui/Reveal'

gsap.registerPlugin(ScrollTrigger)

function Counter({ value, prefix, suffix }) {
  const ref = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reducedMotion) {
      el.textContent = `${prefix}${value}${suffix}`
      return
    }

    const counter = { n: 0 }
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(counter, {
          n: value,
          duration: 1.6,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counter.n)}${suffix}`
          },
        })
      },
    })

    return () => st.kill()
  }, [value, prefix, suffix, reducedMotion])

  return (
    <span ref={ref} className="font-display text-h2 font-extrabold text-white">
      {prefix}0{suffix}
    </span>
  )
}

export function Impact() {
  return (
    <section
      id="impact"
      data-node="out"
      aria-labelledby="impact-heading"
      className="px-[var(--spacing-gutter)] py-[var(--spacing-section-y)]"
    >
      <h2 id="impact-heading" className="sr-only">
        Impact
      </h2>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {impactMetrics.map((m, i) => (
          <Reveal key={m.label} delay={i * 100}>
            <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} />
            <p className="mono mt-3 text-[var(--color-wire)]">{m.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
