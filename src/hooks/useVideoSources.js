import { useEffect, useState } from 'react'
import { projects } from '../data/projects'

const slugs = new Set(projects.map((p) => p.slug))

export function useVideoSources() {
  const [sources, setSources] = useState({})
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false

    fetch('/videos.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`videos.json ${res.status}`)
        return res.json()
      })
      .then((json) => {
        if (cancelled) return

        if (import.meta.env.DEV) {
          for (const key of Object.keys(json)) {
            if (!slugs.has(key)) {
              throw new Error(
                `videos.json has key "${key}" with no matching project.slug in data/projects.js`,
              )
            }
          }
        }

        setSources(json)
        setStatus('ready')
      })
      .catch(() => {
        if (cancelled) return
        setSources({})
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [])

  function getSource(slug) {
    const value = sources[slug]
    return value ? value : null
  }

  return { sources, status, getSource }
}
