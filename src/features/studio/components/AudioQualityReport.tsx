import { useEffect, useRef, useState } from 'react'
import { api } from '../../../shared/api/client'
import type { Take } from '../../../shared/types/voiceTake'
import { PlaybackAudio } from '../../../shared/components/PlaybackAudio'

type Warning = { line: number; code: string; message: string; playable: boolean }
type Report = { total: number; checked: number; warnings: Warning[] }

export function AudioQualityReport({ take }: { take: Take }) {
  const [report, setReport] = useState<Report>()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [preview, setPreview] = useState<number>()
  const audio = useRef<HTMLAudioElement>(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')
    setReport(undefined)
    setPreview(undefined)
    api<Report>(`/takes/${take.id}/quality`, { signal: controller.signal })
      .then(value => { if (!controller.signal.aborted) setReport(value) })
      .catch(reason => { if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : 'Audio review unavailable.') })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [take.id, attempt])
  return <details className="panel audio-quality-report">
    <summary>Audio review{loading ? ' · Checking…' : report ? ` · ${report.warnings.length} possible issues` : ' · Unavailable'}</summary>
    <p>Signal checks only. Pronunciation, missing words and repeated dialogue still need listening. No audio is changed.</p>
    {loading && <p role="status">Checking saved segments…</p>}
    {error && <p role="alert">{error}</p>}
    {report && <>
      <p role="status">{report.checked} of {report.total} segment files checked.{report.warnings.length === 0 && ' No signal issues flagged; this does not guarantee perfect audio.'}</p>
      <ul>{report.warnings.map(warning => <li key={`${warning.line}-${warning.code}`}>
        <strong>Line {warning.line}</strong> — {warning.message}
        <p lang={take.language === 'hi' ? 'hi' : undefined}>{take.scenes[warning.line - 1]?.text}</p>
        {warning.playable && <button type="button" onClick={() => { audio.current?.pause(); setPreview(warning.line) }}>Preview line {warning.line}</button>}
      </li>)}</ul>
      {preview !== undefined && <PlaybackAudio key={`${take.id}-${preview}`} audioRef={audio}
        label={`Audio review line ${preview}`} src={`/api/takes/${take.id}/segments/${preview - 1}/wav`}
        onPlay={() => document.querySelectorAll('audio').forEach(element => { if (element !== audio.current) element.pause() })} />}
    </>}
    <button type="button" disabled={loading} onClick={() => setAttempt(value => value + 1)}>Check again</button>
  </details>
}
