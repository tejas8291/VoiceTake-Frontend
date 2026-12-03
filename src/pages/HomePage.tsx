import { ArrowRight, Captions, Mic2, RotateCcw } from 'lucide-react'
import type { Navigate } from '../shared/types/navigation'

export function HomePage({
  navigate,
  onRecordVoice,
}: {
  navigate: Navigate
  onRecordVoice: () => void
}) {
  return (
    <>
      <section
        className="home-voice-hero home-creative-hero"
        aria-labelledby="page-title"
      >
        <svg
          className="home-ambient-waves"
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <g className="home-wave-mint">
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                d={`M-40 235 C120 ${270 - i * 7} 190 ${90 + i * 9} 350 ${180 + i * 3} S570 ${340 - i * 9} 730 ${220 - i * 2} S920 ${150 + i * 6} 1040 230`}
              />
            ))}
          </g>
          <g className="home-wave-gold">
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                d={`M-40 235 C140 ${330 - i * 9} 280 ${310 - i * 5} 440 ${205 + i * 2} S660 ${95 + i * 9} 790 ${190 + i * 3} S960 ${300 - i * 7} 1040 230`}
              />
            ))}
          </g>
          <g className="home-wave-fine">
            <path d="M-40 235 C110 180 210 290 360 235 S570 145 730 225 S920 260 1040 230" />
          </g>
        </svg>
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <span className="home-eyebrow">A studio for your next story</span>
            <h1 id="page-title" tabIndex={-1}>
              Har kahani ke liye ek awaaz.
            </h1>
            <p>
              Give every line its moment. Write your script, find your narrator,
              and shape the way your story sounds.
            </p>
            <div className="home-hero-actions">
              <a
                className="home-hero-cta"
                href="/studio"
                onClick={(event) => navigate('/studio', event)}
              >
                Create a voiceover <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                className="home-hero-link"
                href="/voices"
                onClick={(event) => navigate('/voices', event)}
              >
                Explore voices
              </a>
            </div>
          </div>
          <div className="home-creative-art" aria-hidden="true">
            <span className="home-orbit home-orbit-one" />
            <span className="home-orbit home-orbit-two" />
            <Mic2 className="home-feature-microphone" strokeWidth={1} />
            <span className="home-story-note">
              A little suspense.
              <br />A little wonder.
            </span>
            <span className="home-art-caption">
              Made for the stories only you can tell.
            </span>
          </div>
        </div>
      </section>
      <section className="home-record-voice" aria-label="Record your own voice">
        <div>
          <h2>Your voice belongs in your stories.</h2>
          <p>
            Record a clean sample, compare a generated preview, and save your
            own narrator.
          </p>
        </div>
        <button type="button" className="primary" onClick={onRecordVoice}>
          <Mic2 size={17} aria-hidden="true" /> Record your voice
        </button>
      </section>
      <section className="landing-features" aria-labelledby="features-title">
        <h2 id="features-title">Your story, from the first line.</h2>
        <div className="feature-grid">
          <section>
            <Mic2 aria-hidden="true" />
            <h2>Find your narrator</h2>
            <p>
              Compare available voices and choose the one that fits your story.
            </p>
          </section>
          <section>
            <RotateCcw aria-hidden="true" />
            <h2>Retake one line</h2>
            <p>
              Fix a word or change a delivery while keeping the rest of your
              audio in place.
            </p>
          </section>
          <section>
            <Captions aria-hidden="true" />
            <h2>Ready for your edit</h2>
            <p>
              Download WAV or MP3 narration, with SRT captions timed to your
              audio.
            </p>
          </section>
        </div>
      </section>
      <section className="landing-workflow" aria-labelledby="workflow-title">
        <div>
          <h2 id="workflow-title">From script to voiceover</h2>
          <p>
            Keep your story in focus, from the first draft to the final take.
          </p>
        </div>
        <ol>
          <li>
            <strong>Paste your script</strong>
            <span>Choose a language and set the delivery for each line.</span>
          </li>
          <li>
            <strong>Choose and preview a voice</strong>
            <span>
              Listen to available narrators before generating your take.
            </span>
          </li>
          <li>
            <strong>Export your take</strong>
            <span>
              Download the narration and timed captions for your video.
            </span>
          </li>
        </ol>
      </section>
    </>
  )
}
