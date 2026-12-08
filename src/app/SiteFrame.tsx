import { useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowUpRight, AudioLines, Menu, X } from 'lucide-react'
import { pages } from './navigation'
import type { Navigate } from '../shared/types/navigation'

export function SiteFrame({
  path,
  navigate,
  children,
}: {
  path: string
  navigate: Navigate
  children: ReactNode
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const goTo: Navigate = (route, event) => {
    setMenuOpen(false)
    navigate(route, event)
  }

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="masthead">
        <div className="masthead-inner">
          <a
            href="/"
            className="identity"
            onClick={(event) => goTo('/', event)}
          >
            <span className="logo">
              <AudioLines size={21} aria-hidden="true" />
            </span>{' '}
            VoiceTake
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setMenuOpen(false)
            }}
          >
            {menuOpen ? (
              <X size={17} aria-hidden="true" />
            ) : (
              <Menu size={17} aria-hidden="true" />
            )}
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <nav
            id="site-navigation"
            className={menuOpen ? 'site-nav is-open' : 'site-nav'}
            aria-label="Main navigation"
            onKeyDown={(event) => {
              if (event.key === 'Escape' && menuOpen) {
                setMenuOpen(false)
                document
                  .querySelector<HTMLButtonElement>('.nav-toggle')
                  ?.focus()
              }
            }}
          >
            {pages.map(([url, label]) => (
              <a
                key={url}
                href={url}
                aria-current={path === url ? 'page' : undefined}
                onClick={(event) => goTo(url, event)}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            className="header-studio-action"
            href="/studio"
            onClick={(event) => goTo('/studio', event)}
          >
            Open Studio <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>
      <main
        id="content"
        className={
          path === '/'
            ? 'home-page'
            : path === '/studio'
              ? 'studio-page'
              : undefined
        }
      >
        {children}
      </main>
      {path === '/' && (
        <footer className="site-footer">
          <div className="footer-invitation">
            <div>
              <span className="footer-eyebrow">ONE IDEA. YOUR NEXT TAKE.</span>
              <h2>Your next story starts here.</h2>
              <p>Bring your words. Find the voice that carries them.</p>
            </div>
            <a href="/studio" onClick={(event) => goTo('/studio', event)}>
              Create a voiceover <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <svg
              className="footer-sound-art"
              viewBox="0 0 600 160"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <path
                  key={index}
                  d={`M-20 ${85 + index * 5} C100 ${15 + index * 8} 180 ${165 - index * 5} 300 ${85 + index * 2} S480 ${15 + index * 5} 620 ${85 + index * 4}`}
                />
              ))}
            </svg>
          </div>
          <div className="site-footer-inner">
            <div className="footer-brand">
              <a
                href="/"
                className="identity"
                onClick={(event) => goTo('/', event)}
              >
                <span className="logo">
                  <AudioLines size={21} aria-hidden="true" />
                </span>{' '}
                VoiceTake
              </a>
              <p>From your first script to your next story.</p>
            </div>
            <nav aria-label="Footer product links">
              <h2>Product</h2>
              <a href="/studio" onClick={(event) => goTo('/studio', event)}>
                Studio
              </a>
              <a href="/projects" onClick={(event) => goTo('/projects', event)}>
                Projects
              </a>
              <a href="/voices" onClick={(event) => goTo('/voices', event)}>
                Voice library
              </a>
            </nav>
            <nav aria-label="Footer support links">
              <h2>
                <a href="/help" onClick={(event) => goTo('/help', event)}>
                  Support
                </a>
              </h2>
              <a href="/help" onClick={(event) => goTo('/help', event)}>
                Help center
              </a>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} VoiceTake</span>
            <span>Built for your next story.</span>
          </div>
        </footer>
      )}
      {['/projects', '/voices', '/help'].includes(path) && (
        <footer className="workspace-footer">
          <span>VoiceTake · Your narration workspace</span>
          <nav aria-label="Workspace footer links">
            <a href="/studio" onClick={(event) => goTo('/studio', event)}>
              Studio
            </a>
            <a href="/help" onClick={(event) => goTo('/help', event)}>
              Help
            </a>
          </nav>
        </footer>
      )}
    </>
  )
}
