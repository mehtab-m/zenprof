import { useEffect, useRef } from 'react'

export function ProgressHairline() {
  const fillRef = useRef(null)

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 right-0 z-30 hidden h-full w-px bg-[var(--color-wire)] md:block"
    >
      <div
        ref={fillRef}
        className="h-full w-full origin-top bg-[var(--color-signal)]"
        style={{ transform: 'scaleY(0)' }}
      />
    </div>
  )
}
