import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Download,
  Mic2,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import type { MouseEvent } from 'react'
import type { Navigate } from '../shared/types/navigation'
import './helpPage.css'

export function HelpPage({ navigate }: { navigate: Navigate }) {
  const topics = [
    {
      id: 'getting-started',
      title: 'Getting started',
      icon: BookOpen,
      description: 'Your first script, narrator and finished take.',
      questions: [
        {
          question: 'How do I create my first voiceover?',
          answer: (
            <>
              Open{' '}
              <a href="/studio" onClick={(event) => navigate('/studio', event)}>
                Studio
              </a>
              , paste or write your script, and choose a narrator. Preview a
              line, adjust its delivery if needed, then choose Generate
              narration. Your finished take appears in the bottom player.
            </>
          ),
        },
        {
          question: 'How do I choose the right narrator?',
          answer: (
            <>
              Visit the{' '}
              <a href="/voices" onClick={(event) => navigate('/voices', event)}>
                Voice Library
              </a>{' '}
              to listen to available voices. Omega and Psi read the same Hindi
              paragraph so you can compare them. Choose the voice you prefer
              before generating your next take.
            </>
          ),
        },
        {
          question: 'Can I mix Hindi and English?',
          answer: (
            <>
              Choose Hinglish in Studio. For local voices, write Hindi words in
              देवनागरी and English words in Latin script. Preview names and
              mixed-language passages: pronunciation depends on the selected
              voice and model.
            </>
          ),
        },
      ],
    },
    {
      id: 'my-voice',
      title: 'My voice',
      icon: Mic2,
      description: 'Record, review and create your own narrator.',
      questions: [
        {
          question: 'How do I use my own voice?',
          answer: (
            <>
              Choose Record your voice on Home, or New recording under{' '}
              <a href="/voices" onClick={(event) => navigate('/voices', event)}>
                Voice Library → My voice
              </a>
              . Record or upload clean solo speech, review it, and generate a
              new sentence. Listen to the comparison and approve the preview to
              select your narrator in Studio. Local cloning requires its
              optional model setup; built-in Kokoro voices remain available.
            </>
          ),
        },
        {
          question: 'What makes a good recording?',
          answer: (
            <>
              Start with 30–60 seconds of clear, natural speech in a quiet room.
              Avoid music, other speakers and clipping. Listen before
              continuing; Discard recording clears an unsaved sample so you can
              try again. The quality checks cannot detect every background sound
              or guarantee a matching voice.
            </>
          ),
        },
        {
          question: 'Why can’t VoiceTake open my microphone?',
          answer: (
            <>
              Allow microphone access in your browser’s site settings and your
              computer’s privacy settings, then reload and try again. Check that
              the correct microphone is connected. If the in-app browser cannot
              record, try Chrome or upload an existing recording.
            </>
          ),
        },
      ],
    },
    {
      id: 'editing',
      title: 'Editing narration',
      icon: SlidersHorizontal,
      description: 'Fine-tune words, pauses and individual lines.',
      questions: [
        {
          question: 'Can I fix just one line?',
          answer: (
            <>
              Edit the line and choose Retake line. Keep “Keep later lines at
              their current times” on when later dialogue needs to stay in sync.
              Retakes keep the original take’s voice and language; use Generate
              narration to change them.
            </>
          ),
        },
        {
          question: 'How do I fix a pronunciation?',
          answer: (
            <>
              Open Pronunciations in Studio and save the word with the wording
              you want spoken. Use “This project” for a story-specific name or
              “All projects” for a reusable rule. Preview the correction before
              generating. Suggestions highlight possible risks, not confirmed
              audio errors.
            </>
          ),
        },
        {
          question: 'What do storytelling presets change?',
          answer: (
            <>
              With Kokoro, presets adjust pacing, pauses and volume. They do not
              provide true emotion or whisper prompting. Use Preview line to
              hear the result, and open Line settings for more control over
              supported speed, gain and pauses.
            </>
          ),
        },
        {
          question: 'What if generation is interrupted?',
          answer: (
            <>
              Reopen the project to reconnect to its saved job. If it was
              interrupted, choose Resume narration or Retry narration when
              available. Older takes may need a new generation. VoiceTake
              verifies completed line files and reuses valid audio; changed
              settings or missing files may require regeneration. Resume does
              not start automatically after a backend restart.
            </>
          ),
        },
      ],
    },
    {
      id: 'downloads',
      title: 'Downloads & projects',
      icon: Download,
      description: 'Export audio, captions and find saved work.',
      questions: [
        {
          question: 'Which files can I download?',
          answer: (
            <>
              Open Export in the Studio player for WAV audio, MP3 audio or SRT
              captions. Captions follow the actual generated line boundaries.
              Keep the WAV for further editing; use MP3 when you need a smaller
              audio file.
            </>
          ),
        },
        {
          question: 'Why does my browser ask to allow downloads?',
          answer: (
            <>
              Your browser may ask for permission when you download several
              formats. Allow downloads for your local VoiceTake site if you want
              all of them, and check the browser’s download list for completion.
              A downloaded file can be opened from your Downloads folder.
            </>
          ),
        },
        {
          question: 'Where are my projects and recordings saved?',
          answer: (
            <>
              Draft projects are saved in this browser. Generated takes and
              saved voice recordings are stored by the backend on this computer.
              Clearing browser storage removes local drafts. Downloading the
              code from Git does not transfer your projects, recordings,
              generated audio or model files.
            </>
          ),
        },
      ],
    },
  ]

  function focusTopic(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    document
      .getElementById(event.currentTarget.hash.slice(1))
      ?.focus({ preventScroll: true })
  }

  return (
    <section className="help-page help-dashboard" aria-labelledby="page-title">
      <header className="help-dashboard-hero">
        <div>
          <span className="help-eyebrow">
            <Sparkles size={15} aria-hidden="true" /> THE VOICETAKE GUIDE
          </span>
          <h1 id="page-title" tabIndex={-1}>
            How can we help?
          </h1>
          <p>A little guidance, from your first script to your final take.</p>
          <a
            className="help-hero-link"
            href="/studio"
            onClick={(event) => navigate('/studio', event)}
          >
            Back to Studio <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="help-hero-art" aria-hidden="true">
          <span className="help-art-orbit" />
          <BookOpen size={66} strokeWidth={1.2} />
          <span className="help-art-spark">
            <Sparkles size={23} />
          </span>
        </div>
      </header>

      <nav className="help-topics" aria-label="Help topics">
        {topics.map(({ id, title, icon: Icon, description }, index) => (
          <a
            className="help-topic-card"
            href={`#${id}`}
            onClick={focusTopic}
            key={id}
          >
            <span className="help-topic-top">
              <span className="help-topic-icon">
                <Icon size={23} aria-hidden="true" />
              </span>
              <span className="help-topic-number">0{index + 1}</span>
            </span>
            <h2>{title}</h2>
            <p>{description}</p>
            <span className="help-topic-action">
              View guide <ArrowDown size={15} aria-hidden="true" />
            </span>
          </a>
        ))}
      </nav>

      <div className="help-guide-intro">
        <span className="help-eyebrow">FIND YOUR ANSWER</span>
        <h2>Less guessing. More creating.</h2>
        <p>Choose a topic above, or explore the guides below.</p>
      </div>
      <div className="help-guide-groups">
        {topics.map(({ id, title, icon: Icon, description, questions }) => (
          <section className="help-guide-group" key={id} aria-labelledby={id}>
            <header className="help-group-heading">
              <span className="help-topic-icon">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h2 id={id} tabIndex={-1}>
                  {title}
                </h2>
                <p>{description}</p>
              </div>
            </header>
            <div className="help-questions">
              {questions.map(({ question, answer }) => (
                <details key={question} name={`help-${id}`}>
                  <summary>
                    {question}
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <div className="help-answer">
                    <p>{answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <aside className="help-ready">
        <div>
          <h2>Ready for your next take?</h2>
          <p>Pick up your script and put it into practice.</p>
        </div>
        <a href="/studio" onClick={(event) => navigate('/studio', event)}>
          Open Studio <ArrowRight size={18} aria-hidden="true" />
        </a>
      </aside>
    </section>
  )
}
