import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, LoaderCircle, Mic2, Plus, Trash2 } from 'lucide-react'
import { api, json } from '../../../shared/api/client'
import type { Language, Voice } from '../../../shared/types/voiceTake'
import type { LocalVoiceLibrary, LocalVoiceProfile } from '../types'
import { VoiceSampleRecorder } from './VoiceSampleRecorder'
import { VoicePreviewComparison } from './VoicePreviewComparison'
import '../myVoice.css'
import '../savedVoices.css'

export function LocalVoiceStudio({
  disabled,
  onSelect,
  onLibraryChange,
  presentation = 'page',
  onNewRecording,
  catalogRevision = 0,
}: {
  disabled: boolean
  presentation?: 'page' | 'dialog'
  onNewRecording?: () => void
  catalogRevision?: number
  onSelect: (voice: Voice) => void
  onLibraryChange: (deletedId?: string) => void
}) {
  const [library, setLibrary] = useState<LocalVoiceLibrary>()
  const [selected, setSelected] = useState<string>()
  const [adding, setAdding] = useState(presentation === 'dialog')
  const [reviewingRecording, setReviewingRecording] = useState(false)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [elapsed, setElapsed] = useState(0)
  const refresh = useCallback(
    async () => setLibrary(await api<LocalVoiceLibrary>('/local-voices')),
    [],
  )
  useEffect(() => {
    void refresh().catch((failure) => setError(failure.message))
  }, [refresh, catalogRevision])
  const hasPending = library?.profiles.some(
    (profile) => profile.state === 'previewing',
  )
  useEffect(() => {
    if (!hasPending) return
    const timer = setInterval(() => {
      void refresh().catch(() => undefined)
    }, 3000)
    return () => clearInterval(timer)
  }, [hasPending, refresh])
  useEffect(() => {
    if (!busy) {
      setElapsed(0)
      return
    }
    const started = Date.now()
    const timer = setInterval(
      () => setElapsed(Math.floor((Date.now() - started) / 1000)),
      1000,
    )
    return () => clearInterval(timer)
  }, [busy])
  const profile =
    library?.profiles.find((item) => item.id === selected) ||
    library?.profiles[0]
  const blocked = disabled || Boolean(busy) || Boolean(hasPending)
  async function perform(label: string, action: () => Promise<void>) {
    if (blocked) return
    setBusy(label)
    setError('')
    try {
      await action()
      await refresh()
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : 'This voice operation could not finish.',
      )
      await refresh().catch(() => undefined)
    } finally {
      setBusy('')
    }
  }
  return (
    <section
      className={`local-voice-studio ${presentation === 'dialog' ? 'local-voice-dialog-content' : 'saved-voice-page'}`}
      aria-label="Local voice profiles"
    >
      {presentation === 'page' && (
        <header className="my-voice-heading">
          <span className="icon-tile">
            <Mic2 size={22} />
          </span>
          <div>
            <span className="my-voice-label">MY VOICE · EXPERIMENTAL</span>
            <h2 id="local-voice-title">Your saved voices</h2>
            <p>
              Listen, compare and choose a narrator. Add a new recording
              whenever you need one.
            </p>
          </div>
          <button
            type="button"
            className="primary my-voice-new-recording"
            disabled={blocked || !library?.engine.enabled}
            onClick={onNewRecording}
          >
            <Plus size={17} /> New recording
          </button>
        </header>
      )}
      {presentation === 'dialog' && (
        <ol className="my-voice-steps" aria-label="Voice setup progress">
          {['Record', 'Review', 'Compare'].map((label, index) => (
            <li
              key={label}
              aria-current={
                (adding || !profile ? (reviewingRecording ? 1 : 0) : 2) ===
                index
                  ? 'step'
                  : undefined
              }
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {label}
            </li>
          ))}
        </ol>
      )}
      {library && (presentation === 'page' || !library.engine.configured) && (
        <p className="local-engine-status" role="status">
          {library.engine.message}
        </p>
      )}

      {!library && !error && <p role="status">Loading your voice profiles…</p>}
      {error && (
        <div className="notice error" role="alert">
          <p>{error}</p>
          <button
            type="button"
            disabled={blocked}
            onClick={() =>
              void refresh()
                .then(() => setError(''))
                .catch((failure) => setError(failure.message))
            }
          >
            Refresh profiles
          </button>
        </div>
      )}
      {hasPending && !busy && (
        <p className="voice-render-status" role="status">
          A saved voice preview is still generating. Open Saved voices to check
          it; CPU generation can take several minutes.
        </p>
      )}
      {disabled && !busy && !hasPending && (
        <p className="voice-render-status" role="status">
          Another Studio operation is running. Recording controls will become
          available when it finishes.
        </p>
      )}
      {busy && (
        <div className="voice-render-status" role="status">
          <LoaderCircle className="voice-loading-spinner" size={20} />
          <div>
            <strong>
              {busy}… {elapsed}s
            </strong>
            <p>
              {busy.includes('preview')
                ? 'The local model may need time to load. You can return to My voice to check the saved result.'
                : 'Checking and saving your local voice profile.'}
            </p>
          </div>
        </div>
      )}
      {library?.engine.enabled && (
        <div
          className={
            presentation === 'page' && profile && !adding
              ? 'my-voice-saved-layout'
              : undefined
          }
        >
          {library.profiles.length > 0 && !adding && (
            <div
              className="my-voice-profile-list"
              aria-label="Saved voice recordings"
            >
              {library.profiles.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  disabled={blocked}
                  aria-pressed={!adding && profile?.id === item.id}
                  onClick={() => {
                    setSelected(item.id)
                    setAdding(false)
                  }}
                >
                  <strong>{item.name}</strong>
                  <span>
                    {item.state === 'ready'
                      ? 'Ready for Studio'
                      : item.state === 'previewing'
                        ? 'Generating preview'
                        : 'Preview and review'}
                  </span>
                </button>
              ))}
              {presentation === 'dialog' && (
                <button
                  type="button"
                  disabled={blocked}
                  onClick={() => setAdding(true)}
                >
                  <Plus size={17} /> New recording
                </button>
              )}
            </div>
          )}
          {presentation === 'page' && !profile ? (
            <div className="my-voice-empty" role="status">
              <Mic2 size={28} aria-hidden="true" />
              <h3>Your voice library starts here.</h3>
              <p>
                Choose New recording to record or upload, review your sample and
                compare a generated preview.
              </p>
            </div>
          ) : presentation === 'dialog' && (adding || !profile) ? (
            <VoiceSampleRecorder
              onReviewChange={setReviewingRecording}
              savedVoiceCount={library.profiles.length}
              onViewSaved={() => setAdding(false)}
              disabled={blocked}
              onUpload={async (data) => {
                await perform('Saving recording', async () => {
                  const saved = await api<LocalVoiceProfile>('/local-voices', {
                    method: 'POST',
                    body: data,
                  })
                  setSelected(saved.id)
                  setAdding(false)
                })
              }}
            />
          ) : profile ? (
            <div className="my-voice-review" key={profile.id}>
              <div className="my-voice-profile-title">
                <div>
                  <h3>{profile.name}</h3>
                  <span className="saved-voice-state">
                    {profile.state === 'ready'
                      ? 'Ready for Studio'
                      : profile.state === 'previewing'
                        ? 'Generating preview'
                        : 'Listen and review'}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={blocked}
                  onClick={() => {
                    if (
                      !window.confirm(
                        `Delete ${profile.name}, its recording and generated preview from this computer? Existing narration takes stay available.`,
                      )
                    )
                      return
                    void perform('Deleting voice', async () => {
                      await api('/local-voices/' + profile.id, {
                        method: 'DELETE',
                      })
                      setSelected(undefined)
                      onLibraryChange('local_' + profile.id)
                    })
                  }}
                >
                  <Trash2 size={15} /> Delete
                </button>
              </div>
              {profile.quality.warnings.map((warning) => (
                <p className="recording-quality-warning" key={warning}>
                  {warning}
                </p>
              ))}
              <details className="saved-voice-details">
                <summary>Recording details</summary>
                <p>
                  {profile.quality.duration.toFixed(1)}s recording ·{' '}
                  {profile.quality.level_dbfs} dBFS ·{' '}
                  {profile.quality.reference_seconds}s reference excerpt
                </p>
                <p>
                  These checks measure volume, clipping and quiet sections. They
                  cannot identify every background sound or verify the speaker’s
                  identity.
                </p>
              </details>
              {profile.error && (
                <p role="alert" className="voice-error">
                  {profile.error}
                </p>
              )}
              {profile.state === 'previewing' && (
                <p role="status">
                  Your preview is being generated. This page will check for the
                  result.
                </p>
              )}
              <VoicePreviewComparison
                profile={profile}
                configured={Boolean(library.engine.configured)}
                disabled={blocked}
                onPreview={(text: string, language: Language) =>
                  void perform('Generating voice preview', async () => {
                    await api(
                      '/local-voices/' + profile.id + '/preview',
                      json('POST', { text, language }),
                    )
                    onLibraryChange()
                  })
                }
                onApprove={() =>
                  void perform('Saving voice', async () => {
                    await api(
                      '/local-voices/' + profile.id + '/approve',
                      json('POST', {
                        preview_id: profile.preview?.id,
                        similarity_confirmed: true,
                      }),
                    )
                    onLibraryChange()
                    onSelect({
                      id: 'local_' + profile.id,
                      name: profile.name,
                      age: '',
                      sound: 'My voice · Experimental',
                      languages: ['hi', 'en', 'hinglish'],
                      preview_url: `/api/local-voices/${profile.id}/files/preview.wav`,
                    })
                  })
                }
              />
              {profile.state === 'ready' && (
                <button
                  type="button"
                  className="primary"
                  disabled={blocked || !library.engine.configured}
                  onClick={() =>
                    onSelect({
                      id: 'local_' + profile.id,
                      name: profile.name,
                      age: '',
                      sound: 'My voice · Experimental',
                      languages: ['hi', 'en', 'hinglish'],
                      preview_url: `/api/local-voices/${profile.id}/files/preview.wav`,
                    })
                  }
                >
                  Use this voice in Studio <ArrowRight size={17} />
                </button>
              )}
            </div>
          ) : null}
        </div>
      )}
    </section>
  )
}
