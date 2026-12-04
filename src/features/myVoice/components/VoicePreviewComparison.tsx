import { useEffect, useRef, useState } from 'react'
import { Check, Play } from 'lucide-react'
import type { Language } from '../../../shared/types/voiceTake'
import type { LocalVoiceProfile } from '../types'
import { previewTexts } from '../recordingGuide'

export function VoicePreviewComparison({
  profile,
  configured,
  disabled,
  onPreview,
  onApprove,
}: {
  profile: LocalVoiceProfile
  configured: boolean
  disabled: boolean
  onPreview: (text: string, language: Language) => void
  onApprove: () => void
}) {
  const [language, setLanguage] = useState<Language>(
    profile.preview?.language ?? profile.language,
  )
  const [text, setText] = useState(
    profile.preview?.text ?? previewTexts[profile.language],
  )
  const [reviewAgain, setReviewAgain] = useState(false)
  const [heard, setHeard] = useState(false)
  const reference = useRef<HTMLAudioElement>(null)
  const generated = useRef<HTMLAudioElement>(null)
  useEffect(() => {
    if (profile.preview) {
      setLanguage(profile.preview.language)
      setText(profile.preview.text)
    }
  }, [profile.preview?.id])
  useEffect(() => {
    setHeard(false)
  }, [profile.preview?.id, profile.state])
  const hasPreview = Boolean(
    profile.preview && ['previewed', 'ready'].includes(profile.state),
  )
  const base = `/api/local-voices/${profile.id}/files/`
  return (
    <section
      className="voice-preview-comparison"
      aria-label="Compare your voice"
    >
      <h3>Does it sound like you?</h3>
      <p>
        Compare your recording with a new sentence generated in your voice.
        Similarity is yours to judge; it is not an automatic score.
      </p>
      <div className="voice-ab-players">
        <div>
          <strong>A · Your recording</strong>
          <audio
            ref={reference}
            aria-label="Original voice recording"
            src={base + 'recording.wav'}
            controls
            preload="metadata"
            onPlay={() => generated.current?.pause()}
          />
        </div>
        <div>
          <strong>B · Generated voice</strong>
          {hasPreview && profile.preview ? (
            <audio
              key={profile.preview.id}
              ref={generated}
              aria-label="Generated voice preview"
              src={base + 'preview.wav?v=' + profile.preview.id}
              controls
              preload="metadata"
              onPlay={() => {
                reference.current?.pause()
                setHeard(true)
              }}
              onError={() => setHeard(false)}
            />
          ) : (
            <p className="voice-preview-empty">
              Generate a preview to hear a new sentence.
            </p>
          )}
        </div>
      </div>
      {profile.state === 'ready' && !reviewAgain && (
        <button
          type="button"
          disabled={disabled}
          onClick={() => setReviewAgain(true)}
        >
          Compare another sentence
        </button>
      )}
      {(profile.state !== 'ready' || reviewAgain) && (
        <details
          className="voice-preview-editor"
          open={!hasPreview || reviewAgain}
        >
          <summary>
            {hasPreview ? 'Try another sentence' : 'Create your voice preview'}
          </summary>
          {profile.state === 'ready' && (
            <p>
              Generating a new preview pauses this voice’s availability until
              you review and save it again.
            </p>
          )}
          <div className="voice-record-fields">
            <label>
              Preview language
              <select
                value={language}
                disabled={disabled}
                onChange={(event) => {
                  const next = event.target.value as Language
                  setLanguage(next)
                  setText(previewTexts[next])
                }}
              >
                <option value="hi">Hindi</option>
                <option value="en">English</option>
                <option value="hinglish">Hinglish</option>
              </select>
            </label>
          </div>
          <label>
            New text to speak
            <textarea
              rows={3}
              value={text}
              maxLength={300}
              minLength={5}
              disabled={disabled}
              onChange={(event) => setText(event.target.value)}
            />
          </label>
          <button
            type="button"
            disabled={disabled || !configured || text.trim().length < 5}
            onClick={() => onPreview(text.trim(), language)}
          >
            <Play size={16} />{' '}
            {profile.preview
              ? 'Generate another preview'
              : 'Generate voice preview'}
          </button>
        </details>
      )}
      {hasPreview && profile.preview && (profile.state !== 'ready' || reviewAgain) && (
        <button
          type="button"
          className="primary"
          disabled={disabled || !heard || !configured}
          onClick={onApprove}
        >
          <Check size={16} /> Sounds like me — use in Studio
        </button>
      )}
      {hasPreview && !heard && profile.state !== 'ready' && (
        <p className="voice-privacy-note">
          Play the generated voice, then choose “Sounds like me” to save and
          select it.
        </p>
      )}
      {hasPreview && profile.preview && (
        <p className="voice-preview-metadata">
          {profile.preview.engine} · {profile.preview.language} ·{' '}
          {profile.preview.duration.toFixed(1)}s audio ·{' '}
          {profile.preview.generation_seconds.toFixed(1)}s generation
        </p>
      )}
    </section>
  )
}
