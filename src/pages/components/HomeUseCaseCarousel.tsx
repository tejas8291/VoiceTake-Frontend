import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  BookOpen,
  MessageCircle,
  Video,
} from 'lucide-react'
import { carouselBoundaries } from './homeCarousel'

const useCases = [
  {
    label: 'Storytelling',
    title: 'Make the next line matter.',
    description: 'Shape pacing and pauses, one story at a time.',
    icon: BookOpen,
  },
  {
    label: 'Your own voice',
    title: 'A familiar sound. A new story.',
    description: 'Record your voice and compare a personal preview.',
    icon: AudioLines,
  },
  {
    label: 'Creator voiceovers',
    title: 'Your next edit starts here.',
    description: 'Export narration and timed captions for your video editor.',
    icon: Video,
  },
  {
    label: 'Character dialogue',
    title: 'Keep every character distinct.',
    description: 'Assign supported voices to narration and dialogue.',
    icon: MessageCircle,
  },
]

export function HomeUseCaseCarousel() {
  const rail = useRef<HTMLDivElement>(null)
  const [bounds, setBounds] = useState({ atStart: true, atEnd: false })
  useEffect(() => {
    const element = rail.current
    if (!element) return
    const update = () =>
      setBounds(
        carouselBoundaries(
          element.scrollLeft,
          element.clientWidth,
          element.scrollWidth,
        ),
      )
    const observer = new ResizeObserver(update)
    observer.observe(element)
    element.addEventListener('scroll', update, { passive: true })
    update()
    return () => {
      observer.disconnect()
      element.removeEventListener('scroll', update)
    }
  }, [])
  function move(direction: number) {
    const element = rail.current
    const card = element?.firstElementChild
    if (!element || !card) return
    element.scrollBy({
      left: direction * (card.getBoundingClientRect().width + 20),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    })
  }
  return (
    <section
      className="home-use-cases home-section"
      aria-labelledby="home-use-cases-title"
    >
      <div className="home-section-heading">
        <div>
          <span className="home-kicker">MAKE IT YOURS</span>
          <h2 id="home-use-cases-title">What will you give a voice?</h2>
          <p>A story, an idea, or something entirely yours.</p>
        </div>
        <div className="home-carousel-controls" aria-label="Use case controls">
          <button
            type="button"
            aria-label="Previous use cases"
            aria-controls="home-use-case-rail"
            aria-disabled={bounds.atStart}
            onClick={() => {
              if (!bounds.atStart) move(-1)
            }}
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next use cases"
            aria-controls="home-use-case-rail"
            aria-disabled={bounds.atEnd}
            onClick={() => {
              if (!bounds.atEnd) move(1)
            }}
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        id="home-use-case-rail"
        ref={rail}
        className="home-use-case-rail"
        tabIndex={0}
        role="region"
        aria-label="VoiceTake use cases"
        onKeyDown={(event) => {
          if (
            event.target !== event.currentTarget ||
            !['ArrowLeft', 'ArrowRight'].includes(event.key)
          )
            return
          event.preventDefault()
          move(event.key === 'ArrowRight' ? 1 : -1)
        }}
      >
        {useCases.map(({ label, title, description, icon: Icon }, index) => (
          <article className="home-use-case" key={label}>
            <div
              className={`home-use-case-art home-use-case-art-${index}`}
              aria-hidden="true"
            >
              <span className="home-card-orbit" />
              <span className="home-card-orbit second" />
              <Icon size={52} strokeWidth={1.2} />
            </div>
            <div className="home-use-case-copy">
              <span className="home-kicker">
                0{index + 1} / {label}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
