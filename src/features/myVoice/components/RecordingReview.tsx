import { useEffect, useRef } from 'react'
import { ArrowRight, Headphones, Trash2 } from 'lucide-react'
import type { Language } from '../../../shared/types/voiceTake'

export function RecordingReview({
  sampleUrl,
  name,
  language,
  consent,
  disabled,
  onNameChange,
  onLanguageChange,
  onConsentChange,
  onDiscard,
}: {
  sampleUrl: string
  name: string
  language: Language
  consent: boolean
  disabled: boolean
  onNameChange: (name: string) => void
  onLanguageChange: (language: Language) => void
  onConsentChange: (consent: boolean) => void
  onDiscard: () => void
}) {
  const player = useRef<HTMLAudioElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus()
    const audio = player.current
    return () => audio?.pause()
  }, [])
  return (
    <section
      className="recording-review-screen"
      aria-labelledby="recording-review-title"
    >
      <span className="recording-review-icon">
        <Headphones size={28} />
      </span>
      <h3 id="recording-review-title" ref={heading} tabIndex={-1}>
        How does your recording sound?
      </h3>
      <p>
        Listen for clear speech, without music or other voices. Happy with it?
        Give your narrator a name.
      </p>
      <div className="voice-reference-player">
        <audio
          ref={player}
          aria-label="Unsaved reference recording"
          src={sampleUrl}
          controls
          preload="metadata"
        />
        <button
          type="button"
          className="discard-recording-button"
          disabled={disabled}
          onClick={() => {
            player.current?.pause()
            onDiscard()
          }}
        >
          <Trash2 size={16} /> Discard recording
        </button>
      </div>
      <div className="recording-review-fields">
        <label>
          Give this voice a name
          <input
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            required
            maxLength={60}
            placeholder="My storytelling voice"
            disabled={disabled}
          />
        </label>
        <label>
          Recording language
          <select
            value={language}
            onChange={(event) =>
              onLanguageChange(event.target.value as Language)
            }
            disabled={disabled}
          >
            <option value="hi">Hindi</option>
            <option value="en">English</option>
            <option value="hinglish">Hinglish</option>
          </select>
        </label>
      </div>
      <label className="check">
        <input
          type="checkbox"
          checked={consent}
          onChange={(event) => onConsentChange(event.target.checked)}
          disabled={disabled}
          required
        />
        This is my voice, or I have the speaker’s permission to clone it. Save
        this recording on this computer.
      </label>
      <button
        className="primary"
        disabled={disabled || !consent || !name.trim()}
      >
        Continue to voice preview <ArrowRight size={16} />
      </button>
      <small>
        Next: generate a new sentence and compare it with your recording.
      </small>
    </section>
  )
}
