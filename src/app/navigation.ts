import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'

export const pages = [
  ['/', 'Home'],
  ['/studio', 'Studio'],
  ['/projects', 'Projects'],
  ['/voices', 'Voice library'],
  ['/help', 'Help'],
] as const

type Route = (typeof pages)[number][0]
export type Navigate = (route: Route, event?: MouseEvent<HTMLAnchorElement>) => void

export function useSite() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/$/, '') || '/')
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname.replace(/\/$/, '') || '/')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const page = pages.find(([route]) => route === path)
  useEffect(() => {
    document.title = page?.[0] === '/' ? 'VoiceTake — Voiceovers for short videos'
      : `${page?.[1] || 'Page not found'} — VoiceTake`
  }, [page])

  const navigate: Navigate = (route, event) => {
    if (event?.metaKey || event?.ctrlKey || event?.shiftKey || event?.altKey) return
    event?.preventDefault()
    if (route === path) return
    window.history.pushState({}, '', route)
    setPath(route)
    window.scrollTo(0, 0)
    requestAnimationFrame(() => document.getElementById('page-title')?.focus({ preventScroll: true }))
  }
  return { path, navigate }
}

