import { useEffect, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { ArrowRight, AudioLines, Captions, ChevronDown, Menu, Mic2, RotateCcw, X } from 'lucide-react'

const pages = [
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

export function SiteFrame({ path, navigate, children }: {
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
      <a className="skip-link" href="#content">Skip to content</a>
      <header className={path === '/' ? 'masthead' : 'masthead workspace-header'}>
        <div className="masthead-inner">
          <a href="/" className="identity" onClick={event => goTo('/', event)}>
            <span className="logo"><AudioLines size={21} aria-hidden="true" /></span> VoiceTake
          </a>
          <button type="button" className="nav-toggle" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="site-navigation"
            onClick={() => setMenuOpen(open => !open)} onKeyDown={event => {
              if (event.key === 'Escape') setMenuOpen(false)
            }}>
            {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <nav id="site-navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'}
            aria-label="Main navigation" onKeyDown={event => {
              if (event.key === 'Escape' && menuOpen) {
                setMenuOpen(false)
                document.querySelector<HTMLButtonElement>('.nav-toggle')?.focus()
              }
            }}>
            {pages.map(([url, label]) => (
              <a key={url} href={url} aria-current={path === url ? 'page' : undefined}
                onClick={event => goTo(url, event)}>{label}</a>
            ))}
          </nav>
        </div>
      </header>
      <main id="content" className={path === '/' ? 'home-page' : path === '/studio' ? 'studio-page' : undefined}>{children}</main>
      {path === '/' && <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand">
            <a href="/" className="identity" onClick={event => goTo('/', event)}>
              <span className="logo"><AudioLines size={21} aria-hidden="true" /></span> VoiceTake
            </a>
            <p>A voiceover studio for short videos.</p>
          </div>
          <nav aria-label="Footer product links">
            <h2>Product</h2>
            <a href="/studio" onClick={event => goTo('/studio', event)}>Studio</a>
            <a href="/projects" onClick={event => goTo('/projects', event)}>Projects</a>
            <a href="/voices" onClick={event => goTo('/voices', event)}>Voice Library</a>
          </nav>
          <nav aria-label="Footer support links">
            <h2>Support</h2>
            <a href="/help" onClick={event => goTo('/help', event)}>Help center</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VoiceTake</span>
          <span>Built for your next story.</span>
        </div>
      </footer>}
      {['/projects', '/voices', '/help'].includes(path) && <footer className="workspace-footer">
        <span>VoiceTake · Your narration workspace</span>
        <nav aria-label="Workspace footer links">
          <a href="/studio" onClick={event => goTo('/studio', event)}>Studio</a>
          <a href="/help" onClick={event => goTo('/help', event)}>Help</a>
        </nav>
      </footer>}
    </>
  )
}

export function Home({ navigate }: { navigate: Navigate }) {
  return (
    <>
      <section className="home-voice-hero home-creative-hero" aria-labelledby="page-title">
        
        <svg className="home-ambient-waves" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <g className="home-wave-mint">{Array.from({ length: 9 }, (_, i) =>
            <path key={i} d={`M-40 235 C120 ${270 - i * 7} 190 ${90 + i * 9} 350 ${180 + i * 3} S570 ${340 - i * 9} 730 ${220 - i * 2} S920 ${150 + i * 6} 1040 230`} />
          )}</g>
          <g className="home-wave-gold">{Array.from({ length: 9 }, (_, i) =>
            <path key={i} d={`M-40 235 C140 ${330 - i * 9} 280 ${310 - i * 5} 440 ${205 + i * 2} S660 ${95 + i * 9} 790 ${190 + i * 3} S960 ${300 - i * 7} 1040 230`} />
          )}</g>
          <g className="home-wave-fine"><path d="M-40 235 C110 180 210 290 360 235 S570 145 730 225 S920 260 1040 230" /></g>
        </svg>
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <span className="home-eyebrow">A studio for your next story</span>
            <h1 id="page-title" tabIndex={-1}>Har kahani ke liye ek awaaz.</h1>
            <p>Give every line its moment. Write your script, find your narrator, and shape the way your story sounds.</p>
            <div className="home-hero-actions">
              <a className="home-hero-cta" href="/studio" onClick={event => navigate('/studio', event)}>
                Create a voiceover <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="home-hero-link" href="/voices" onClick={event => navigate('/voices', event)}>Explore voices</a>
            </div>
          </div>
          <div className="home-creative-art" aria-hidden="true">
            <span className="home-orbit home-orbit-one" /><span className="home-orbit home-orbit-two" />
            <Mic2 className="home-feature-microphone" strokeWidth={1} />
            <span className="home-story-note">A little suspense.<br />A little wonder.</span>
            <span className="home-art-caption">Made for the stories only you can tell.</span>
          </div>
        </div>
      </section>
      <section className="landing-features" aria-labelledby="features-title">
        <h2 id="features-title">Your story, from the first line.</h2>
        <div className="feature-grid">
        <section><Mic2 aria-hidden="true" /><h2>Find your narrator</h2><p>Compare available voices and choose the one that fits your story.</p></section>
        <section><RotateCcw aria-hidden="true" /><h2>Retake one line</h2><p>Fix a word or change a delivery while keeping the rest of your audio in place.</p></section>
        <section><Captions aria-hidden="true" /><h2>Ready for your edit</h2><p>Download WAV or MP3 narration, with SRT captions timed to your audio.</p></section>
        </div>
      </section>
      <section className="landing-workflow" aria-labelledby="workflow-title">
        <div>
          <h2 id="workflow-title">From script to voiceover</h2>
          <p>Keep your story in focus, from the first draft to the final take.</p>
        </div>
        <ol>
          <li><strong>Paste your script</strong><span>Choose a language and set the delivery for each line.</span></li>
          <li><strong>Choose and preview a voice</strong><span>Listen to available narrators before generating your take.</span></li>
          <li><strong>Export your take</strong><span>Download the narration and timed captions for your video.</span></li>
        </ol>
      </section>
    </>
  )
}

export function Help({ navigate }: { navigate: Navigate }) {
  const questions = [
    {
      question: 'Can I use my own voice?',
      answer: <>In the <a href="/voices" onClick={event => navigate('/voices', event)}>Voice Library</a>, you can record or upload a sample. Local Kokoro does not clone voices; generation in your own voice requires a compatible connected voice service.</>,
    },
    {
      question: 'How do storytelling presets work?',
      answer: 'With the local Kokoro engine, presets adjust pacing, pauses and volume. They do not provide true emotion or whisper prompting. Preview a line to hear the result before generating the full narration.',
    },
    {
      question: 'Can I mix Hindi and English in one script?',
      answer: 'Yes. Choose Hinglish in the Studio. With local voices, write Hindi words in देवनागरी and English words in Latin script.',
    },
    {
      question: 'Can I fix one line after generating?',
      answer: 'Yes. Edit the line and choose Retake line. Keep the timing option on if later lines need to stay in sync with your video.',
    },
    {
      question: 'What can I download?',
      answer: 'Download WAV or MP3 narration and SRT captions from Export in the Studio player. Captions follow the generated audio segment timings.',
    },
  ]

  return (
    <section className="help-page" aria-labelledby="page-title">
      <header className="help-heading workspace-banner">
        <div><span className="workspace-eyebrow">A LITTLE GUIDANCE</span>
        <h1 id="page-title" tabIndex={-1}>Make room for your best take.</h1>
        <p>From your first script to a narration ready for your next edit.</p></div>
      </header>
      <nav className="help-shortcuts" aria-label="Help shortcuts">
        <a href="/studio" onClick={event => navigate('/studio', event)}>Create a voiceover <ArrowRight size={17} aria-hidden="true" /></a>
        <a href="/voices" onClick={event => navigate('/voices', event)}>Choose a narrator <ArrowRight size={17} aria-hidden="true" /></a>
      </nav>
      <h2 className="help-faq-heading">Good to know</h2>
      <div className="faq">
        {questions.map(({ question, answer }) => (
          <details key={question} name="voice-take-faq">
            <summary>{question}<ChevronDown aria-hidden="true" size={19} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
