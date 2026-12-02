import { useEffect, useRef, useState } from 'react'
import { History, LoaderCircle } from 'lucide-react'
import { api } from '../../../shared/api/client'
import { voiceName } from '../../../shared/lib/voiceName'
import type { Scene, Take } from '../../../shared/types/voiceTake'
import { PlaybackAudio } from '../../../shared/components/PlaybackAudio'

type Version = {
  take_id: string; scene: Scene; current: boolean; available: boolean
  duration: number | null; error: string | null
}
type Props = {
  take: Take; index: number; takeIds: string[]; disabled: boolean; canRestore: boolean; restoring: boolean
  onRestore: (sourceTakeId: string) => void
}

export function LineTakeHistory({ take, index, takeIds, disabled, canRestore, restoring, onRestore }: Props) {
  const [open, setOpen] = useState(false)
  const [versions, setVersions] = useState<Version[]>([])
  const [selectedId, setSelectedId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const currentAudio = useRef<HTMLAudioElement>(null)
  const earlierAudio = useRef<HTMLAudioElement>(null)
  useEffect(() => {
    if (!open) return
    const controller = new AbortController()
    setLoading(true)
    setError('')
    setVersions([])
    api<{ versions: Version[] }>(`/takes/${take.id}/segments/${index}/history`, { signal: controller.signal })
      .then(result => {
        if (controller.signal.aborted) return
        setVersions(result.versions)
        setSelectedId(result.versions.find(version => !version.current)?.take_id || '')
      })
      .catch(reason => { if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : 'Line history unavailable.') })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [take.id, index, open, attempt])

  const earlier = versions.find(version => version.take_id === selectedId)
  const current = versions.find(version => version.current)
  const takeLabel = (id: string) => {
    const position = takeIds.indexOf(id)
    return position >= 0 ? `Take ${position + 1}` : `Saved take ${id.slice(0, 8)}`
  }
  function pauseOtherAudio(playing: HTMLAudioElement | null) {
    document.querySelectorAll('audio').forEach(element => { if (element !== playing) element.pause() })
  }
  function player(version: Version, previous: boolean) {
    const ref = previous ? earlierAudio : currentAudio
    return <section className="line-version-card">
      <strong>{previous ? takeLabel(version.take_id) : `Current · ${takeLabel(take.id)}`}</strong>
      <p>{version.scene.speaker && version.scene.speaker !== 'narrator' ? voiceName(version.scene.speaker) : voiceName(take.voice_name || 'Narrator')}
        {version.duration !== null && ` · ${version.duration.toFixed(1)} s`}</p>
      <blockquote>{version.scene.text}</blockquote>
      <small>{version.scene.style} · {version.scene.speed || 'normal'} speed · {version.scene.gain_db || 0} dB · before {version.scene.pause_before_ms || 0} ms · after {version.scene.pause_after_ms || 0} ms</small>
      {version.available ? <PlaybackAudio key={version.take_id} audioRef={ref}
        label={`${previous ? 'Earlier' : 'Current'} version of line ${index + 1}`}
        src={`/api/takes/${version.take_id}/segments/${index}/wav`}
        onPlay={() => pauseOtherAudio(ref.current)} /> : <p role="status">{version.error}</p>}
    </section>
  }
  return <details className="line-take-history" onToggle={event => {
    setOpen(event.currentTarget.open)
    if (!event.currentTarget.open) { currentAudio.current?.pause(); earlierAudio.current?.pause() }
  }}>
    <summary><History size={15} aria-hidden="true" /> Line versions</summary>
    {open && <>
      <p className="help">Compare saved audio from this take’s retake history. Listening does not generate audio.</p>
      {loading && <p role="status">Loading line versions…</p>}
      {error && <><p role="alert">{error}</p><button type="button" onClick={() => setAttempt(value => value + 1)}>Retry history</button></>}
      {!loading && !error && <>
        {versions.filter(version => !version.current).length > 0 ? <>
          <label>Earlier version
            <select aria-label={`Earlier version of line ${index + 1}`} value={selectedId} disabled={disabled}
              onChange={event => { earlierAudio.current?.pause(); setSelectedId(event.target.value) }}>
              {versions.filter(version => !version.current).map(version => <option key={version.take_id} value={version.take_id}>
                {takeLabel(version.take_id)}{!version.available ? ' · Audio unavailable' : ''}
              </option>)}
            </select>
          </label>
          <div className="line-version-comparison">
            {current && player(current, false)}
            {earlier && player(earlier, true)}
          </div>
          <p className="help">Restore copies this version’s text, settings and audio into a new take. Other lines and original takes stay saved. The timing checkbox below controls whether later lines keep their current times.</p>
          {!canRestore && <p className="help">Match the saved take’s line count and gap, and resolve edits to other lines before restoring.</p>}
          <button type="button" aria-busy={restoring} disabled={disabled || !canRestore || !earlier?.available}
            onClick={() => earlier && onRestore(earlier.take_id)}>{restoring ? <><LoaderCircle className="playback-loader" size={15} aria-hidden="true" /> Restoring saved audio…</> : 'Restore this line version'}</button>
        </> : <p className="help">No earlier distinct version of this line in this take’s history yet. Retake the line to compare versions here.</p>}
      </>}
    </>}
  </details>
}
