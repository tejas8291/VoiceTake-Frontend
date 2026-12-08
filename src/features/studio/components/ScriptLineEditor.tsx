import { Download, Play, RotateCcw, Trash2 } from 'lucide-react'
import { styles } from '../../../shared/constants/deliveryStyles'
import { voiceName } from '../../../shared/lib/voiceName'
import type { Language, Scene, Speaker, Speed, StudioStatus, Take, Voice } from '../../../shared/types/voiceTake'
import { canApplyCharacter, hasCharacterOverrides } from '../../characters/characterProfiles'
import type { CharacterProfile } from '../../characters/characterProfiles'
import { characterCount, scriptLimits, speakerOptions } from '../scriptSegments'
import { setDelivery, speedOptions } from '../narrationSettings'
import { LineTakeHistory } from './LineTakeHistory'
import { PauseField } from '../../../shared/components/PauseField'
import '../studio.css'

type Props = {
  scene: Scene
  index: number
  active: boolean
  disabled: boolean
  narratorVoice?: Voice
  characterProfiles: CharacterProfile[]
  status?: StudioStatus
  resolvedLanguage: Language
  canUseCharacters: boolean
  hasCharacterLines: boolean
  take?: Take
  takeIds: string[]
  previewUrl?: string
  restoring: boolean
  controls: {
    showPreview: boolean
    canPreview: boolean
    showRetake: boolean
    canRetake: boolean
    showHistory: boolean
    canRestore: boolean
    canRemove: boolean
  }
  actions: {
    toggle: () => void
    update: (patch: Partial<Scene>) => void
    assignCharacter: (id: string) => void
    preview: () => void
    retake: () => void
    restore: (sourceTakeId: string) => void
    remove: () => void
  }
}

/** A controlled line view; the app owns drafts, jobs and asynchronous actions. */
export function ScriptLineEditor({ scene, index, active, disabled, narratorVoice, characterProfiles,
  status, resolvedLanguage, canUseCharacters, hasCharacterLines, take, takeIds, previewUrl,
  restoring, controls, actions }: Props) {
  const character = characterProfiles.find(profile => profile.id === scene.character_id)
  const hasOverrides = character && hasCharacterOverrides(scene, character)
  const speakerName = scene.speaker && scene.speaker !== 'narrator'
    ? voiceName({ id: scene.speaker, name: scene.speaker })
    : narratorVoice ? 'Narrator · ' + voiceName(narratorVoice) : 'Narrator'

  return (
    <details className="script-line" open={active}>
      <summary onClick={event => { event.preventDefault(); actions.toggle() }}>
        <span className="line-number">Line {index + 1} · {scene.kind === 'dialogue' ? 'Dialogue' : 'Narration'}</span>
        <span className="line-speaker-name">{character && <>{character.name} · </>}{speakerName}</span>
        {!active && <span className="line-excerpt">{scene.text || 'Write this line…'}</span>}
      </summary>
      <fieldset disabled={disabled} aria-label={`Edit line ${index + 1}`}>
        {characterProfiles.length > 0 && <div className="line-character-assignment">
          <label>Character
            <select aria-label={`Character for line ${index + 1}`} value={scene.character_id || ''}
              onChange={event => actions.assignCharacter(event.target.value)}>
              <option value="">No character profile</option>
              {scene.character_id && !character && <option value={scene.character_id}>Unavailable saved profile</option>}
              {characterProfiles.map(profile => <option key={profile.id} value={profile.id}
                disabled={!canApplyCharacter(profile, status, resolvedLanguage)}>
                {profile.name} · {voiceName(profile.speaker)}
              </option>)}
            </select>
          </label>
          <p className="help">Selecting a character applies its saved settings. Clearing it keeps this line’s voice and settings.</p>
          {character && hasOverrides && <p className="help">Custom line settings. <button type="button"
            disabled={!canApplyCharacter(character, status, resolvedLanguage)}
            onClick={() => actions.assignCharacter(character.id)}>Apply {character.name} to this line</button></p>}
        </div>}
        <div className="line-speaker">
          {(canUseCharacters || hasCharacterLines) && <label>Speaker
            <select aria-label={`Speaker for line ${index + 1}`} value={scene.speaker ?? 'narrator'}
              onChange={event => actions.update({ speaker: event.target.value as Speaker })}>
              {speakerOptions.map(([speaker, label]) => <option key={speaker} value={speaker}
                disabled={speaker !== 'narrator' && (!canUseCharacters || !status?.local_character_voices?.includes(speaker))}>{label}</option>)}
            </select>
          </label>}
        </div>
        <textarea aria-label={`Script line ${index + 1}`} rows={2} value={scene.text}
          onChange={event => actions.update({ text: event.target.value.replace(/[\r\n]+/g, ' ') })} />
        <p className="help">{characterCount(scene.text.trim())} / {scriptLimits.lineCharacters} characters in this line</p>
        <div className="actions line-basic-actions">
          {controls.showPreview && <button type="button" disabled={!controls.canPreview} onClick={actions.preview}>
            <Play size={15} aria-hidden="true" /> Preview line
          </button>}
          {controls.showRetake && <button type="button" disabled={!controls.canRetake} onClick={actions.retake}>
            <RotateCcw size={15} aria-hidden="true" /> Retake line
          </button>}
        </div>
        {previewUrl && <audio aria-label={`Preview of line ${index + 1}`} controls autoPlay src={previewUrl} />}
        {take && controls.showHistory && <LineTakeHistory key={`${take.id}-${index}`} take={take} index={index}
          takeIds={takeIds} disabled={disabled} restoring={restoring} canRestore={controls.canRestore}
          onRestore={actions.restore} />}
        <details className="line-settings">
          <summary>Line settings</summary>
          <div className="line-controls line-voice-controls">
            <label>Delivery
              <select value={scene.style} onChange={event => actions.update(setDelivery(scene, event.target.value as Scene['style']))}>
                {styles.map(style => <option key={style} value={style}>{style[0].toUpperCase() + style.slice(1)}</option>)}
              </select>
            </label>
          </div>
          <div className="line-controls">
            <PauseField label="Extra pause after" idLabel={`Extra pause after line ${index + 1}`}
              value={scene.pause_after_ms} onChange={value => actions.update({ pause_after_ms: value })} />
            <label>Speed
              <select aria-label={`Speed for line ${index + 1}`} value={scene.speed ?? 'normal'}
                onChange={event => actions.update({ speed: event.target.value as Speed })}>
                {speedOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <label>Gain
              <select aria-label={`Gain for line ${index + 1}`} value={scene.gain_db ?? 0}
                onChange={event => actions.update({ gain_db: Number(event.target.value) })}>
                {[-12, -6, -3, 0, 3, 6].map(db => <option key={db} value={db}>{db > 0 ? '+' : ''}{db} dB</option>)}
              </select>
            </label>
          </div>
          <div className="actions segment-audio-actions">
            <PauseField label="Pause before" idLabel={`Pause before line ${index + 1}`}
              value={scene.pause_before_ms} onChange={value => actions.update({ pause_before_ms: value })} />
            {take && take.scenes[index] && <a className="export-link" aria-label="Download saved segment WAV"
              href={`/api/takes/${take.id}/segments/${index}/wav?download=true`}><Download size={15} aria-hidden="true" /> Segment WAV</a>}
          </div>
          <div className="actions line-basic-actions">
            <button type="button" disabled={!controls.canRemove} onClick={actions.remove}><Trash2 size={15} aria-hidden="true" /> Remove</button>
          </div>
        </details>
      </fieldset>
    </details>
  )
}
