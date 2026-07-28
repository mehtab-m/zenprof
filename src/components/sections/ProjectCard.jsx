import { forwardRef } from 'react'
import { MonoChip } from '../ui/MonoChip'
import { VideoFrame } from '../ui/VideoFrame'

export const ProjectCard = forwardRef(function ProjectCard(
  {
    project,
    videoSrc,
    focusAmount = 0,
    isActive = false,
    onOpenLightbox,
    onFocus,
    style,
    className = '',
    tabIndex,
  },
  ref,
) {
  return (
    <article
      ref={ref}
      tabIndex={tabIndex}
      onFocus={onFocus}
      data-project-card
      className={`flex w-[min(85vw,420px)] shrink-0 flex-col rounded-[var(--radius-card)] border bg-[var(--color-panel)] transition-colors duration-300 md:w-[min(32vw,440px)] ${className}`}
      style={{ borderColor: isActive ? 'var(--color-signal)' : 'var(--wire-faint)', ...style }}
    >
      <header className="mono flex items-center justify-between border-b border-[var(--wire-faint)] px-4 py-3">
        <span>
          {project.node} · {project.kind}
        </span>
        <span style={{ color: isActive ? 'var(--color-signal)' : 'var(--color-wire)' }}>
          {isActive ? 'ACTIVE ●' : 'IDLE'}
        </span>
      </header>

      <div className="p-4">
        <VideoFrame
          slug={project.slug}
          src={videoSrc}
          title={project.title}
          focusAmount={focusAmount}
          onOpenLightbox={onOpenLightbox}
        />
      </div>

      <div className="flex flex-1 flex-col px-5 pb-6">
        <h3 className="font-display text-h3 font-bold text-white">{project.title}</h3>
        <p className="mt-1 text-sm text-[var(--color-wire)]">{project.subtitle}</p>

        <p className="mt-4 text-sm text-[var(--color-body-on-void)]">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <MonoChip key={tech}>{tech}</MonoChip>
          ))}
        </div>

        <p className="mono mt-5 text-[var(--color-signal)]">{project.metric}</p>

        <a
          href="#work"
          className="mono mt-auto inline-flex items-center gap-2 pt-6 text-[var(--color-body-on-void)] hover:text-[var(--color-signal)]"
        >
          Read the case →
        </a>
      </div>
    </article>
  )
})
