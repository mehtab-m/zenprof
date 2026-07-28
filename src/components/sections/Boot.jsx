import { useEffect, useRef, useState } from 'react'
import { site } from '../../site.config'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const LINES = [
  `> init ${site.name.toLowerCase()}.runtime`,
  '> loading nodes ......... 12',
  '> resolving media source /videos.json',
  '> ready',
]

const CHAR_MS = 28
const HARD_CAP_MS = 1400
const STORAGE_KEY = 'zentro-boot-shown'

export function Boot({ onDone }) {
  const reducedMotion = usePrefersReducedMotion()
  const alreadyShown = typeof window !== 'undefined' && sessionStorage.getItem(STORAGE_KEY) === '1'
  const [skip] = useState(alreadyShown || reducedMotion)
  const [typed, setTyped] = useState('')
  const [exiting, setExiting] = useState(false)
  const doneRef = useRef(false)

  useEffect(() => {
    if (skip) {
      finish()
      return
    }

    sessionStorage.setItem(STORAGE_KEY, '1')
    const fullText = LINES.join('\n')
    let i = 0
    const typeInterval = setInterval(() => {
      i += 1
      setTyped(fullText.slice(0, i))
      if (i >= fullText.length) clearInterval(typeInterval)
    }, CHAR_MS)

    const capTimeout = setTimeout(finish, HARD_CAP_MS)

    return () => {
      clearInterval(typeInterval)
      clearTimeout(capTimeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function finish() {
    if (doneRef.current) return
    doneRef.current = true
    setExiting(true)
    setTimeout(() => onDone(), reducedMotion || skip ? 0 : 260)
  }

  if (skip) return null

  return (
    <div
      className={`fixed inset-0 z-200 flex items-center justify-center bg-[var(--color-void)] transition-all duration-300 ${
        exiting ? 'scale-[0.94] opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      <pre className="mono px-6 text-[var(--color-body-on-void)] whitespace-pre-wrap">{typed}</pre>
      <button
        type="button"
        onClick={finish}
        className="mono absolute right-6 bottom-6 text-[var(--color-wire)] hover:text-[var(--color-signal)]"
      >
        Skip
      </button>
    </div>
  )
}
