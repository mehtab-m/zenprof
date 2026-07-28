import { useEffect, useRef, useState } from 'react'

const PLAY_THRESHOLD = 0.6

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '00:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function VideoFrame({ slug, src, title, focusAmount = 0, onOpenLightbox }) {
  const videoRef = useRef(null)
  const [hasPoster, setHasPoster] = useState(true)
  const [muted, setMuted] = useState(true)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const inFocus = focusAmount >= PLAY_THRESHOLD

  useEffect(() => {
    const video = videoRef.current
    if (!video || !src) return
    if (inFocus) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [inFocus, src])

  const posterUrl = `/posters/${slug}.jpg`

  if (!src) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-panel)]">
        {hasPoster && (
          <img
            src={posterUrl}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setHasPoster(false)}
          />
        )}
        {!hasPoster && (
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(var(--wire-faint) 1px, transparent 1px), linear-gradient(90deg, var(--wire-faint) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
        )}
        <div className="absolute inset-0 overflow-hidden">
          <div className="scanline absolute inset-x-0 h-px bg-[var(--color-signal)]" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="mono text-[var(--color-wire)]">Awaiting source</span>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative aspect-video w-full overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-panel)]">
      <button
        type="button"
        className="absolute inset-0 h-full w-full cursor-pointer"
        aria-label={`Open ${title} video in lightbox`}
        onClick={() => onOpenLightbox?.()}
      >
        {hasPoster && (
          <img
            src={posterUrl}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
            style={{ opacity: inFocus ? 0 : 1 }}
            onError={() => setHasPoster(false)}
          />
        )}
        <video
          ref={videoRef}
          src={src}
          muted={muted}
          playsInline
          loop
          preload="metadata"
          aria-label={`${title} — project preview video`}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
          style={{ opacity: inFocus ? 1 : hasPoster ? 0 : 1 }}
          onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        />
      </button>

      <div className="mono pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-[var(--color-void)]/80 to-transparent px-3 py-2 text-[var(--color-signal)]">
        <span aria-hidden="true">REC ●</span>
        <span>
          {formatTime(current)} / {formatTime(duration)}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        className="mono absolute right-2 bottom-2 hidden rounded-[var(--radius-card)] border border-[var(--wire-faint)] bg-[var(--color-void)]/80 px-2 py-1 text-[10px] text-[var(--color-body-on-void)] group-hover:block"
        aria-label={muted ? 'Unmute video' : 'Mute video'}
      >
        {muted ? 'Unmute' : 'Mute'}
      </button>
    </div>
  )
}
