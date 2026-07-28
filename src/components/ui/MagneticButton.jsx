import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const MAX_OFFSET = 8

export function MagneticButton({ children, href, onClick, as = 'a', ...props }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.4 })

  function handlePointerMove(e) {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
    const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)
    x.set(relX * MAX_OFFSET)
    y.set(relY * MAX_OFFSET)
  }

  function handlePointerLeave() {
    x.set(0)
    y.set(0)
  }

  const Comp = motion[as]

  return (
    <Comp
      ref={ref}
      href={href}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-signal)] px-7 py-3.5 font-body text-sm font-medium text-[var(--color-signal)] transition-colors duration-[260ms]"
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 bg-[var(--color-signal)] transition-transform duration-[260ms] ease-[var(--ease-out-signal)] group-hover:scale-x-100"
      />
      <span className="relative z-10 transition-colors duration-[260ms] group-hover:text-[var(--color-void)]">
        {children}
      </span>
    </Comp>
  )
}
