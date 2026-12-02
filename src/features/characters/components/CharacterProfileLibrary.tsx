import { useEffect, useRef, useState } from 'react'
import { Plus, Pencil } from 'lucide-react'
import { styles } from '../../../shared/constants/deliveryStyles'
import { voiceName } from '../../../shared/lib/voiceName'
import type { Scene, StudioStatus } from '../../../shared/types/voiceTake'
import { PauseField } from '../../../shared/components/PauseField'
import { canApplyCharacter, characterProfileLimit, characterVoices, profileError } from '../characterProfiles'
import type { CharacterProfile } from '../characterProfiles'

type Props = {
  profiles: CharacterProfile[]; scenes: Scene[]; status?: StudioStatus; language: string; disabled: boolean
  onSave: (profile: CharacterProfile) => void
  onApply: (profile: CharacterProfile) => void
}

export function CharacterProfileLibrary({ profiles, scenes, status, language, disabled, onSave, onApply }: Props) {
  const [draft, setDraft] = useState<CharacterProfile>()
  const [error, setError] = useState('')
  const newCharacterButton = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLButtonElement | null>(null)
  useEffect(() => {
    if (draft || !returnFocus.current) return
    const target = returnFocus.current.isConnected ? returnFocus.current : newCharacterButton.current
    if (target && !target.disabled) target.focus()
    else newCharacterButton.current?.closest('details')?.querySelector('summary')?.focus()
    returnFocus.current = null
  }, [draft])
  function edit(profile: CharacterProfile, trigger: HTMLButtonElement) {
    returnFocus.current = trigger
    setDraft({ ...profile })
    setError('')
  }
  function update(patch: Partial<CharacterProfile>) { setDraft(current => current ? { ...current, ...patch } : current); setError('') }
  return <details className="panel character-profile-library">
    <summary>Character profiles{profiles.length > 0 && <span className="pronunciation-count">{profiles.length}</span>}</summary>
    <p className="help">Save a character’s voice and delivery for this browser’s projects. Assign characters from each line. Reuse the same settings across episodes.</p>
    {!status?.has_local_characters && <p className="help">Local Hindi voices must be available before creating or applying a profile.</p>}
    {!['hi', 'hinglish'].includes(language) && <p className="help">Applying these voices needs Hindi or Hinglish with local Kokoro. Saved profiles remain available.</p>}
    <ul>{profiles.map(profile => {
      const count = scenes.filter(scene => scene.character_id === profile.id).length
      return <li key={profile.id}>
        <strong>{profile.name}</strong><small>{voiceName(profile.speaker)} · {profile.style}</small>
        <div className="actions">
          <button type="button" disabled={disabled} onClick={event => edit(profile, event.currentTarget)} aria-label={`Edit character ${profile.name}`}><Pencil size={13} aria-hidden="true" /> Edit</button>
          <button type="button" disabled={disabled || !count || !canApplyCharacter(profile, status, language)}
            onClick={() => onApply(profile)}>Apply to {count} assigned {count === 1 ? 'line' : 'lines'}</button>
        </div>
      </li>
    })}</ul>
    {!draft && <button ref={newCharacterButton} type="button" disabled={disabled || profiles.length >= characterProfileLimit || status?.provider !== 'demo' || !status.local_character_voices?.some(voice => characterVoices.includes(voice as CharacterProfile['speaker']))} onClick={event => edit({
      id: crypto.randomUUID(), name: '', speaker: characterVoices.find(voice => status?.local_character_voices?.includes(voice)) || 'hindi-natural-male', style: 'auto', speed: 'normal',
      gain_db: 0, pause_before_ms: 0, pause_after_ms: 0, kind: 'dialogue',
    }, event.currentTarget)}><Plus size={14} aria-hidden="true" /> New character</button>}
    {draft && <form className="character-profile-form" onSubmit={event => {
      event.preventDefault()
      if (status?.provider !== 'demo' || !status.local_character_voices?.includes(draft.speaker)) { setError('Choose a voice available in the local engine.'); return }
      const problem = profileError(draft, profiles)
      if (problem) { setError(problem); return }
      if (!profiles.some(profile => profile.id === draft.id) && profiles.length >= characterProfileLimit) {
        setError(`Keep up to ${characterProfileLimit} character profiles.`); return
      }
      onSave({ ...draft, name: draft.name.normalize('NFC').trim() }); setDraft(undefined)
    }}>
      <fieldset disabled={disabled}>
        <label>Character name<input autoFocus aria-label="Character name" value={draft.name} onChange={event => update({ name: event.target.value })} /></label>
        <label>Character voice<select aria-label="Character voice" value={draft.speaker} onChange={event => update({ speaker: event.target.value as CharacterProfile['speaker'] })}>
          {characterVoices.map(voice => <option key={voice} value={voice} disabled={!status?.local_character_voices?.includes(voice)}>{voiceName(voice)}{!status?.local_character_voices?.includes(voice) ? ' · Unavailable' : ''}</option>)}
        </select></label>
        <label>Line type<select aria-label="Character line type" value={draft.kind} onChange={event => update({ kind: event.target.value as CharacterProfile['kind'] })}>
          <option value="dialogue">Dialogue</option><option value="narration">Narration</option>
        </select></label>
        <label>Character delivery<select aria-label="Character delivery" value={draft.style} onChange={event => update({ style: event.target.value as Scene['style'] })}>
          {styles.map(style => <option key={style} value={style}>{style[0].toUpperCase() + style.slice(1)}</option>)}
        </select></label>
        <label>Character speed<select aria-label="Character speed" value={draft.speed} onChange={event => update({ speed: event.target.value as CharacterProfile['speed'] })}>
          {['slow', 'normal', 'fast'].map(speed => <option key={speed}>{speed}</option>)}
        </select></label>
        <label>Character gain (dB)<input aria-label="Character gain (dB)" type="number" min={-12} max={6} step="any" value={draft.gain_db} onChange={event => update({ gain_db: event.target.valueAsNumber })} /></label>
        <PauseField label="Character pause before" value={draft.pause_before_ms} onChange={value => update({ pause_before_ms: value ?? 0 })} />
        <PauseField label="Character pause after" value={draft.pause_after_ms} onChange={value => update({ pause_after_ms: value ?? 0 })} />
        <p className="help">Save updates the profile only. “Apply to assigned lines” replaces line overrides in this project; it does not update other projects or regenerate audio.</p>
        {error && <p role="alert">{error}</p>}
        <div className="actions"><button type="submit">Save character</button><button type="button" onClick={() => setDraft(undefined)}>Cancel</button></div>
      </fieldset>
    </form>}
  </details>
}
