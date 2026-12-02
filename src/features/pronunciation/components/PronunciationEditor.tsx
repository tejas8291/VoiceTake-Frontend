import { useEffect, useRef, useState } from 'react'
import { Pencil, Play, Trash2 } from 'lucide-react'
import { detectLanguage } from '../../../shared/lib/language'
import { json } from '../../../shared/api/client'
import { PronunciationReview } from './PronunciationReview'
import { pronunciationKey } from '../pronunciationRisks'
import type { PronunciationRisk } from '../pronunciationRisks'
import type { LanguageChoice, Pronunciations, Scene } from '../../../shared/types/voiceTake'

type Props = {
  aliases: Pronunciations
  scenes?: Scene[]
  risks?: PronunciationRisk[]
  disabled: boolean
  localPreview: boolean
  scene?: Scene
  language: LanguageChoice
  voiceId?: string
  projectId: string
  run: (label: string, action: () => Promise<void>) => Promise<void>
  save: (written: string, spoken: string) => Promise<void>
  remove: (written: string) => Promise<void>
}

export function PronunciationEditor(props: Props) {
  const [written, setWritten] = useState('')
  const [spoken, setSpoken] = useState('')
  const [editing, setEditing] = useState(false)
  const [audio, setAudio] = useState<string>()
  const [message, setMessage] = useState('')
  const [reviewKey, setReviewKey] = useState<string>()
  const [wordOnly, setWordOnly] = useState(false)
  const spokenInput = useRef<HTMLInputElement>(null)
  const reviewedLine = props.risks?.find(risk => risk.key === reviewKey)?.lines[0]
  const sourceScene = reviewedLine === undefined ? props.scene : props.scenes?.[reviewedLine]

  const normalizedWord = written.trim().normalize('NFC')
  const escapedWord = normalizedWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const activeText = sourceScene?.text.trim().normalize('NFC') || ''
  const containsWord = Boolean(normalizedWord) && new RegExp(
    `(?<![\\p{L}\\p{N}\\p{M}_\\u200c\\u200d])${escapedWord}(?![\\p{L}\\p{N}\\p{M}_\\u200c\\u200d])`, 'iu',
  ).test(activeText)
  const previewText = !wordOnly && containsWord ? activeText : normalizedWord
  const previewLanguage = props.language === 'auto'
    ? detectLanguage(props.scenes?.map(scene => scene.text).join(' ') || activeText || previewText) : props.language
  useEffect(() => () => { if (audio) URL.revokeObjectURL(audio) }, [audio])
  useEffect(() => setAudio(undefined), [props.scene, props.scenes, props.voiceId, props.language, wordOnly])

  function change(field: 'written' | 'spoken', value: string) {
    setAudio(undefined)
    setMessage('')
    if (field === 'written') { setWritten(value); setReviewKey(undefined) }
    else setSpoken(value)
  }

  function reset() {
    setWritten(''); setSpoken(''); setEditing(false); setAudio(undefined); setReviewKey(undefined); setWordOnly(false)
  }

  function previewPronunciation(useCorrection: boolean) {
    void props.run('Previewing pronunciation', async () => {
      setAudio(undefined)
      const response = await fetch('/api/pronunciations/preview', json('POST', {
        scenes: [{ ...sourceScene, text: previewText, pause_before_ms: 0, pause_after_ms: 0 }], index: 0,
        language: previewLanguage, voice_id: props.voiceId, project_id: props.projectId,
        segment_gap_ms: 0, pronunciation: { written: written.trim(), spoken: useCorrection ? spoken.trim() : written.trim() },
      }))
      if (!response.ok) {
        const error = await response.json().catch(() => ({}))
        throw new Error(typeof error.detail === 'string' ? error.detail : 'Could not preview this pronunciation.')
      }
      setAudio(URL.createObjectURL(await response.blob()))
      setMessage(useCorrection
        ? 'Correction preview only. Save this pronunciation to use it in future generations.'
        : 'As-written preview only. No pronunciation was saved.')
    })
  }

  return <div className="pronunciation-editor">
    {props.risks && <PronunciationReview risks={props.risks} aliases={props.aliases} disabled={props.disabled}
      onReview={risk => {
        const saved = Object.entries(props.aliases).find(([word]) => pronunciationKey(word) === risk.key)
        setWritten(saved?.[0] || risk.text)
        setSpoken(saved?.[1] || '')
        setEditing(Boolean(saved))
        setReviewKey(risk.key)
        setWordOnly(true)
        setAudio(undefined)
        setMessage('Listen as written, or enter your preferred spoken wording to compare before saving.')
        spokenInput.current?.focus()
      }} />}

    <form onSubmit={event => {
      event.preventDefault()
      void props.run('Saving pronunciation', async () => {
        await props.save(written.trim(), spoken.trim())
        reset()
        setMessage('Pronunciation saved. Generate or retake a line to hear it in your narration.')
      })
    }}>
      <label>Written word <input value={written} disabled={props.disabled || editing} required maxLength={100}
        onChange={event => change('written', event.target.value)} placeholder="बेडरूम" /></label>
      <label>Say it as <input ref={spokenInput} value={spoken} disabled={props.disabled} required maxLength={100}
        onChange={event => change('spoken', event.target.value)} placeholder="बेड रूम" /></label>
      <p className="help">Only the spoken pronunciation changes. Your script and subtitles keep the original spelling.</p>
      {normalizedWord && <label className="checkbox pronunciation-preview-mode">
        <input type="checkbox" checked={wordOnly} disabled={props.disabled} onChange={event => { setWordOnly(event.target.checked); setAudio(undefined) }} />
        Preview word only
      </label>}
      <div className="actions">
        <button type="button" disabled={props.disabled || !props.localPreview || !written.trim()}
          onClick={() => previewPronunciation(false)}><Play size={15} aria-hidden="true" /> Listen as written</button>
        <button type="button" disabled={props.disabled || !props.localPreview || !written.trim() || !spoken.trim()}
          onClick={() => previewPronunciation(true)}><Play size={15} aria-hidden="true" /> Preview pronunciation</button>
        <button disabled={props.disabled || !written.trim() || !spoken.trim()}>{editing ? 'Update pronunciation' : 'Save pronunciation'}</button>
        {editing && <button type="button" disabled={props.disabled} onClick={reset}>Cancel</button>}
      </div>
      <p className="help">Preview uses the reviewed line’s speaker (or the active line for manual entries). Turn off word-only preview to hear the sentence when it contains this word.</p>
      {normalizedWord && <p className="pronunciation-sample" lang={props.language === 'en' ? 'en' : 'hi'}>Preview text: {previewText}</p>}
      {!props.localPreview && <p className="help">Pronunciation preview is available with local voices.</p>}
    </form>
    {audio && <audio controls src={audio} aria-label="Pronunciation preview" />}
    {message && <p role="status" className="help">{message}</p>}
    {Object.keys(props.aliases).length === 0 && <p className="help">No saved pronunciations in this dictionary yet.</p>}
    {Object.entries(props.aliases).map(([word, pronunciation]) => <div className="alias" key={word}>
      <span><strong>{word}</strong><span aria-hidden="true"> → </span>{pronunciation}</span>
      <div className="actions">
        <button type="button" disabled={props.disabled} aria-label={`Edit pronunciation for ${word}`} onClick={() => {
          setWritten(word); setSpoken(pronunciation); setEditing(true); setMessage(''); setAudio(undefined); setReviewKey(undefined)
        }}><Pencil size={14} aria-hidden="true" /> Edit</button>
        <button type="button" disabled={props.disabled} aria-label={`Remove pronunciation for ${word}`}
          onClick={() => void props.run('Removing pronunciation', async () => {
            await props.remove(word)
            if (written === word) reset()
            setMessage('Pronunciation removed.')
          })}><Trash2 size={14} aria-hidden="true" /></button>
      </div>
    </div>)}
  </div>
}
