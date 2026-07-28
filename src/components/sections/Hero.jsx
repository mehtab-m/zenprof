import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { MagneticButton } from '../ui/MagneticButton'
import { WireCanvas } from '../three/WireCanvas'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const HEADLINE_LINES = ['AUTOMATE THE WORK', 'NOBODY SHOULD DO.']

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()
  const headlineRef = useRef(null)
  const lineRefs = useRef([])
  const restRef = useRef(null)

  useEffect(() => {
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'cubic-bezier(0.16, 1, 0.3, 1)' } })

      tl.fromTo(
        lineRefs.current,
        { yPercent: 105 },
        { yPercent: 0, duration: 0.9, stagger: 0.09 },
        0,
      )
        .fromTo(
          headlineRef.current,
          { fontVariationSettings: "'wdth' 100" },
          { fontVariationSettings: "'wdth' 125", duration: 1.1, ease: 'none' },
          0,
        )
        .fromTo(
          restRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.35,
        )
    })

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="trigger"
      data-node="trigger"
      aria-label="Introduction"
      className="relative flex min-h-[90svh] flex-col justify-between overflow-hidden px-[var(--spacing-gutter)] pt-28 pb-12"
    >
      <div className="absolute inset-0 z-0">
        <WireCanvas />
      </div>

      <div className="mono relative z-10 flex items-center gap-2 text-[var(--color-signal)]">
        <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-[var(--color-signal)]" />
        Runtime active
      </div>

      <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-12 md:grid-cols-12">
        <div className="order-2 md:order-1 md:col-span-7">
          <p className="mono mb-4 text-[var(--color-wire)]">node_00 · trigger</p>
          <h1
            ref={headlineRef}
            className="font-display text-hero leading-[0.92] font-extrabold tracking-tight text-white"
            style={{ fontVariationSettings: "'wdth' 125" }}
          >
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <span
                  ref={(el) => (lineRefs.current[i] = el)}
                  className="block"
                  style={reducedMotion ? undefined : { willChange: 'transform' }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div ref={restRef}>
            <p className="mt-8 max-w-md text-lg text-[var(--color-body-on-void)]">
              Automation-first studio. We also build web and mobile products.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <MagneticButton href="#hook">Start a workflow</MagneticButton>
              <a href="#work" className="group inline-flex items-center gap-2 text-[var(--color-body-on-void)]">
                See the work
                <span aria-hidden="true" className="transition-transform group-hover:translate-y-1">
                  ↓
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 md:col-span-5" aria-hidden="true" />
      </div>

      <div className="mono relative z-10 flex items-center gap-3 text-[var(--color-wire)]">
        <span className="scroll-cue-line h-6 w-px bg-[var(--color-wire)]" />
        Scroll to execute
      </div>
    </section>
  )
}
