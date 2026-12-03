import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  Headphones,
  Mic2,
  ShieldCheck,
  Square,
  Trash2,
  Upload,
} from 'lucide-react'
import type { Language } from '../../../shared/types/voiceTake'
import { useVoiceRecording } from '../hooks/useVoiceRecording'
import { recordingGuides, recordingLimits } from '../recordingGuide'
import { MicrophoneWaveform } from './MicrophoneWaveform'

export function VoiceSampleRecorder({
  disabled,
  onUpload,
  savedVoiceCount = 0,
  onViewSaved,
}: {
  disabled: boolean
  savedVoiceCount?: number
  onViewSaved?: () => void
  onUpload: (data: FormData) => Promise<void>
}) {
  const recording = useVoiceRecording()
  const referencePlayer = useRef<HTMLAudioElement>(null)
  const uploadInput = useRef<HTMLInputElement>(null)
  const recordButton = useRef<HTMLButtonElement>(null)
  const [language, setLanguage] = useState<Language>('hi')
  const [name, setName] = useState('')
  const [source, setSource] = useState<'record' | 'upload'>('record')
  const [sampleUrl, setSampleUrl] = useState('')
  const [consent, setConsent] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  useEffect(() => {
    if (!recording.file) {
      setSampleUrl('')
      return
    }
    const url = URL.createObjectURL(recording.file)
    setSampleUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [recording.file])
  const blocked = disabled || recording.recording || recording.opening
  const time = `${Math.floor(recording.seconds / 60)}:${String(recording.seconds % 60).padStart(2, '0')}`
  return (
    <form
      className="voice-record-form"
      onSubmit={(event) => {
        event.preventDefault()
        if (!recording.file || !consent || blocked) return
        const data = new FormData()
        data.set('audio', recording.file)
        data.set('name', name.trim())
        data.set('language', language)
        data.set('consent', 'true')
        void onUpload(data)
      }}
    >
      <div className="recording-workspace" data-guide-open={guideOpen}>
        <div className="recording-main">
          <div className="recording-toolbar">
            <div
              className="recording-source-switch"
              aria-label="Recording source"
            >
              <button
                type="button"
                disabled={blocked}
                aria-pressed={source === 'record'}
                onClick={() => {
                  setSource('record')
                  recording.chooseFile()
                }}
              >
                <Mic2 size={15} /> Record my voice
              </button>
              <button
                type="button"
                disabled={blocked}
                aria-pressed={source === 'upload'}
                onClick={() => {
                  setSource('upload')
                  recording.chooseFile()
                }}
              >
                <Upload size={15} /> Upload audio
              </button>
            </div>
            {savedVoiceCount > 0 && (
              <button
                type="button"
                className="recording-existing-voices"
                disabled={recording.recording || recording.opening}
                onClick={onViewSaved}
              >
                Saved voices ({savedVoiceCount})
              </button>
            )}
          </div>
          <div
            className="voice-listening-stage"
            data-recording={recording.recording}
          >
            <div className="recording-stage-top">
              <span className="recording-live-state">
                <i />
                {recording.recording
                  ? 'LISTENING TO YOUR VOICE'
                  : 'YOUR PERSONAL RECORDING ROOM'}
              </span>
              <span>01 / 03</span>
            </div>
            <div className="voice-orbit-art" aria-hidden="true">
              <span className="voice-orbit-ring ring-one" />
              <span className="voice-orbit-ring ring-two" />
              <span className="voice-orbit-ring ring-three" />
              <span className="voice-mic-orb">
                <Mic2 size={48} strokeWidth={1.4} />
              </span>
            </div>
            <strong className="recording-stage-title" role="status">
              {recording.recording
                ? 'We’re listening.'
                : recording.opening
                  ? 'Opening your microphone…'
                  : source === 'upload'
                    ? 'Bring your voice along.'
                    : 'Let’s hear your voice.'}
            </strong>
            <p className="recording-stage-hint">
              {recording.recording
                ? 'Speak naturally. Let the words flow.'
                : 'A quiet room. Your normal voice. One clean take.'}
            </p>
            <MicrophoneWaveform stream={recording.stream} />
            {source === 'record' ? (
              <>
                <div className="recording-clock">
                  <strong>{time}</strong>
                  <span>
                    {recording.recording &&
                    recording.seconds < recordingLimits.minimumSeconds
                      ? `${30 - recording.seconds}s to the minimum`
                      : '30–60 seconds is a good start'}
                  </span>
                </div>
                {recording.recording ? (
                  <button
                    type="button"
                    className="voice-stop"
                    onClick={recording.stop}
                  >
                    <Square size={15} /> Finish recording
                  </button>
                ) : (
                  <button
                    type="button"
                    className="record-start-button"
                    ref={recordButton}
                    disabled={blocked}
                    onClick={() => void recording.start()}
                  >
                    <span>
                      <Mic2 size={18} />
                    </span>
                    {recording.file ? 'Record a fresh take' : 'Start recording'}
                    <ArrowRight size={17} />
                  </button>
                )}
              </>
            ) : (
              <label className="voice-upload-field">
                Choose your recording
                <input
                  ref={uploadInput}
                  type="file"
                  accept=".wav,.mp3,.m4a,.mp4,.webm,.ogg"
                  disabled={blocked}
                  onChange={(event) =>
                    recording.chooseFile(event.target.files?.[0])
                  }
                />
                <small>30–120 seconds · maximum 15 MB</small>
              </label>
            )}
            <button type="button" className="recording-guide-toggle" aria-expanded={guideOpen} onClick={() => setGuideOpen(!guideOpen)}>{guideOpen ? "Hide reading guide" : "Need something to read?"}</button>
            <div className="recording-stage-bottom">
              <span>
                <ShieldCheck size={13} /> Local recording
              </span>
              <span>Hindi · English · Hinglish</span>
            </div>
          </div>
          {recording.error && (
            <p role="alert" className="voice-error">
              {recording.error}
            </p>
          )}
          {sampleUrl && (
            <div className="voice-reference-player">
              <div className="recording-review-heading">
                <h3><Headphones size={17} /> Your take is ready to review</h3>
                <button
                  type="button"
                  className="discard-recording-button"
                  disabled={blocked}
                  onClick={() => {
                    referencePlayer.current?.pause()
                    recording.discard()
                    setConsent(false)
                    if (uploadInput.current) uploadInput.current.value = ''
                    if (source === 'upload') uploadInput.current?.focus()
                    else recordButton.current?.focus()
                  }}
                >
                  <Trash2 size={16} /> Discard recording
                </button>
              </div>
              <audio
                ref={referencePlayer}
                aria-label="Unsaved reference recording"
                src={sampleUrl}
                controls
                preload="metadata"
              />
            </div>
          )}
        </div>
        <aside
          hidden={!guideOpen}
          className="recording-script-panel"
          aria-label="Recording guide and details"
        >
          <div className="recording-guide-heading">
            <span>MAKE IT SOUND LIKE YOU</span>
            <h3>
              Take a breath.
              <br />
              Tell a little story.
            </h3>
            <p>
              Read the guide in your normal voice, or speak freely for at least
              30 seconds.
            </p>
          </div>
          <label>
            Recording language
            <select
              value={language}
              disabled={blocked}
              onChange={(event) => setLanguage(event.target.value as Language)}
            >
              <option value="hi">Hindi</option>
              <option value="en">English</option>
              <option value="hinglish">Hinglish</option>
            </select>
          </label>
          <div className="voice-reading-guide">
            <p lang={language === 'en' ? 'en' : 'hi'}>
              {recordingGuides[language]}
            </p>
          </div>
          <div className="recording-guidance">
            <strong>
              <Check size={15} /> A clean recording goes a long way.
            </strong>
            <p>
              Switch off music and noisy fans. Keep other voices out. Background
              noise can reduce similarity; you do not need to shout or perform
              every emotion.
            </p>
          </div>
        </aside>
      </div>
      {sampleUrl && <div className="recording-save-area">
        <label className="recording-name-field">
          Give this voice a name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            maxLength={60}
            placeholder="My storytelling voice"
            disabled={blocked}
          />
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            disabled={blocked}
            required
          />
          This is my voice, or I have the speaker’s permission to clone it. Save
          this recording on this computer.
        </label>
        <button
          className="primary"
          disabled={blocked || !recording.file || !consent || !name.trim()}
        >
          Check recording <ArrowRight size={16} />
        </button>
      </div>}
    </form>
  )
}
