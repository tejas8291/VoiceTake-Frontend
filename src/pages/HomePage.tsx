import { ArrowRight, Check, Mic2 } from 'lucide-react'
import type { Navigate } from '../shared/types/navigation'
import { HomeSoundArtwork } from './components/HomeSoundArtwork'
import { HomeUseCaseCarousel } from './components/HomeUseCaseCarousel'
import './homePage.css'

export function HomePage({
  navigate,
  onRecordVoice,
}: {
  navigate: Navigate
  onRecordVoice: () => void
}) {
  return (
    <>
      <section className="home-blue-hero" aria-labelledby="page-title">
        <div className="home-blue-copy">
          <span className="home-kicker">
            <span className="home-kicker-dot" /> A LITTLE MORE HUMAN
          </span>
          <h1 id="page-title" tabIndex={-1}>
            Your words.
            <br />A voice of
            <br />
            <em>their own.</em>
          </h1>
          <p>
            Turn your script into narration.
            <br />
            Shape the delivery. Tell it your way.
          </p>
          <div className="home-blue-actions">
            <a
              className="home-primary-link"
              href="/studio"
              onClick={(event) => navigate('/studio', event)}
            >
              Create a voiceover <ArrowRight size={18} aria-hidden="true" />
            </a>
            <button
              className="home-text-button"
              type="button"
              onClick={onRecordVoice}
            >
              Record my voice <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
          <span className="home-blue-note">
            From the first line to the final take.
          </span>
        </div>
        <HomeSoundArtwork />
      </section>
      <section
        className="home-personal-voice home-section"
        aria-labelledby="home-personal-voice-title"
      >
        <div className="home-personal-icon" aria-hidden="true">
          <Mic2 size={38} strokeWidth={1.4} />
        </div>
        <div>
          <span className="home-kicker">SOMETHING ONLY YOU CAN BRING</span>
          <h2 id="home-personal-voice-title">
            Your voice belongs in your stories.
          </h2>
          <p>
            Record a clean sample, listen to a generated preview and decide if
            it sounds like you.
          </p>
          <span className="home-personal-note">
            <Check size={14} aria-hidden="true" /> Review before saving your
            narrator.
          </span>
        </div>
        <button type="button" className="primary" onClick={onRecordVoice}>
          Record your voice <ArrowRight size={17} aria-hidden="true" />
        </button>
      </section>
      <HomeUseCaseCarousel />
      <section
        className="home-workflow home-section"
        aria-labelledby="home-workflow-title"
      >
        <div className="home-section-heading">
          <div>
            <span className="home-kicker">LESS FRICTION. MORE CREATING.</span>
            <h2 id="home-workflow-title">A clear path from script to sound.</h2>
          </div>
          <a href="/help" onClick={(event) => navigate('/help', event)}>
            See how it works <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ol>
          {[
            [
              'Write your story',
              'Paste a script, split it into lines and assign your speakers.',
            ],
            [
              'Find the right delivery',
              'Preview a voice, adjust pauses and retake only what needs work.',
            ],
            [
              'Take it to your next edit',
              'Download WAV or MP3 audio and captions timed to your narration.',
            ],
          ].map(([title, copy], index) => (
            <li key={title}>
              <span className="home-step-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
