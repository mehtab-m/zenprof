import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { projects } from '../../data/projects'
import { ProjectCard } from './ProjectCard'
import { Lightbox } from '../ui/Lightbox'
import { useVideoSources } from '../../hooks/useVideoSources'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useMediaQuery } from '../../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const EASE_INOUT = 'cubic-bezier(0.65, 0, 0.35, 1)'

export function ProjectRail() {
  const reducedMotion = usePrefersReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const usePinnedRail = isDesktop && !reducedMotion

  const { getSource } = useVideoSources()
  const [lightboxSlug, setLightboxSlug] = useState(null)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [pinActive, setPinActive] = useState(false)

  const pinRef = useRef(null)
  const railRef = useRef(null)
  const cardRefs = useRef([])
  const stRef = useRef(null)
  const activeIndexRef = useRef(-1)

  useEffect(() => {
    if (!usePinnedRail) return

    const ctx = gsap.context(() => {
      const rail = railRef.current
      const cards = cardRefs.current.filter(Boolean)

      const setters = cards.map((el) => ({
        rotationY: gsap.quickSetter(el, 'rotationY', 'deg'),
        z: gsap.quickSetter(el, 'z', 'px'),
        scale: gsap.quickSetter(el, 'scale'),
        opacity: gsap.quickSetter(el, 'opacity'),
      }))

      function applyFrame() {
        const viewportCenter = window.innerWidth / 2
        let closestIndex = -1
        let closestAbsD = Infinity

        cards.forEach((el, i) => {
          const rect = el.getBoundingClientRect()
          const center = rect.left + rect.width / 2
          const d = gsap.utils.clamp(-1, 1, (center - viewportCenter) / viewportCenter)
          const absD = Math.abs(d)

          setters[i].rotationY(-18 * d)
          setters[i].z(-220 * absD)
          setters[i].scale(1 - 0.14 * absD)
          setters[i].opacity(1 - 0.55 * absD)
          el.style.filter = absD > 0.02 ? `blur(${3 * absD}px)` : 'none'

          if (absD < closestAbsD) {
            closestAbsD = absD
            closestIndex = i
          }
        })

        const nextActive = closestAbsD < 0.2 ? closestIndex : -1
        if (activeIndexRef.current !== nextActive) {
          activeIndexRef.current = nextActive
          setActiveIndex(nextActive)
        }
      }

      const tween = gsap.to(rail, {
        x: () => -(rail.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: pinRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => '+=' + (rail.scrollWidth - window.innerWidth),
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: applyFrame,
          onEnter: () => setPinActive(true),
          onEnterBack: () => setPinActive(true),
          onLeave: () => setPinActive(false),
          onLeaveBack: () => setPinActive(false),
        },
      })

      stRef.current = tween.scrollTrigger
      applyFrame()
    }, pinRef)

    return () => ctx.revert()
  }, [usePinnedRail])

  function scrollToIndex(index) {
    const st = stRef.current
    const rail = railRef.current
    const card = cardRefs.current.filter(Boolean)[index]
    if (!st || !rail || !card) return

    const maxRailX = rail.scrollWidth - window.innerWidth
    const targetRailX = card.offsetLeft + card.offsetWidth / 2 - window.innerWidth / 2
    const progress = gsap.utils.clamp(0, 1, targetRailX / maxRailX)
    const scrollPos = st.start + progress * (st.end - st.start)
    gsap.to(window, { scrollTo: scrollPos, duration: 0.9, ease: EASE_INOUT })
  }

  function onRailKeyDown(e) {
    if (!usePinnedRail) return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollToIndex(Math.min(projects.length - 1, Math.max(0, activeIndex) + 1))
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollToIndex(Math.max(0, (activeIndex < 0 ? 0 : activeIndex) - 1))
    }
  }

  const lightboxProject = projects.find((p) => p.slug === lightboxSlug)

  return (
    <section
      id="work"
      ref={pinRef}
      data-node="wf_01-05"
      aria-label="Projects"
      onKeyDown={onRailKeyDown}
      className={usePinnedRail ? 'relative' : 'relative px-[var(--spacing-gutter)] py-[var(--spacing-section-y)]'}
    >
      <div className={usePinnedRail ? 'flex h-[100svh] items-center overflow-hidden' : ''}>
        <div
          ref={railRef}
          className={
            usePinnedRail
              ? 'flex items-center gap-8 pl-[var(--spacing-gutter)]'
              : 'flex flex-col items-stretch gap-10'
          }
          style={usePinnedRail ? { perspective: '1600px', transformStyle: 'preserve-3d' } : undefined}
        >
          <RailPanel usePinnedRail={usePinnedRail}>
            <p className="mono text-[var(--color-signal)]">05 workflows in production</p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-white">The work rail.</h2>
            <p className="mt-4 max-w-xs text-[var(--color-body-on-void)]">
              Scroll to pan across five workflows currently running for real teams.
            </p>
          </RailPanel>

          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              ref={(el) => (cardRefs.current[i] = el)}
              tabIndex={usePinnedRail ? 0 : -1}
              project={project}
              videoSrc={getSource(project.slug)}
              isActive={usePinnedRail ? activeIndex === i : true}
              focusAmount={usePinnedRail ? (activeIndex === i ? 1 : 0) : 1}
              onOpenLightbox={() => setLightboxSlug(project.slug)}
              onFocus={() => usePinnedRail && scrollToIndex(i)}
              className={usePinnedRail ? '' : 'mx-auto w-full max-w-md'}
            />
          ))}

          <RailPanel usePinnedRail={usePinnedRail}>
            <p className="mono text-[var(--color-wire)]">wf-06 · open</p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-white">
              Yours is the sixth.
            </h2>
            <a
              href="#hook"
              className="mono mt-6 inline-block text-[var(--color-signal)] hover:underline"
            >
              Start a workflow →
            </a>
          </RailPanel>
        </div>
      </div>

      {usePinnedRail && (
        <div
          className={`mono pointer-events-none fixed bottom-8 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 transition-opacity duration-300 ${
            pinActive ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="pointer-events-auto flex gap-1.5">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                aria-label={`Go to ${p.title}`}
                onClick={() => scrollToIndex(i)}
                className="h-1.5 w-8 rounded-pill transition-colors"
                style={{ background: activeIndex === i ? 'var(--color-signal)' : 'var(--color-wire)' }}
              />
            ))}
          </div>
          <span className="text-[var(--color-wire)]">
            wf-{String(activeIndex >= 0 ? activeIndex + 1 : 1).padStart(2, '0')} / 05
          </span>
        </div>
      )}

      {lightboxProject && (
        <Lightbox
          src={getSource(lightboxProject.slug)}
          title={lightboxProject.title}
          onClose={() => setLightboxSlug(null)}
        />
      )}
    </section>
  )
}

function RailPanel({ usePinnedRail, children }) {
  return (
    <div
      className={
        usePinnedRail
          ? 'flex h-[62vh] w-[min(85vw,420px)] shrink-0 flex-col justify-center md:w-[min(28vw,380px)]'
          : 'flex flex-col justify-center py-8 text-center'
      }
    >
      {children}
    </div>
  )
}
