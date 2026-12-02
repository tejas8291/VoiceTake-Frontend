import { styles } from '../../shared/constants/deliveryStyles'
import type { Scene, Speaker, StudioStatus } from '../../shared/types/voiceTake'

export const characterVoices = ['hindi-natural-male', 'hindi-natural-male-psi', 'hindi-natural-female'] as const
export const characterProfileLimit = 24
export const characterIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
export type CharacterProfile = {
  id: string
  name: string
  speaker: typeof characterVoices[number]
  style: Scene['style']
  speed: NonNullable<Scene['speed']>
  gain_db: number
  pause_before_ms: number
  pause_after_ms: number
  kind: NonNullable<Scene['kind']>
}

export function profileError(profile: CharacterProfile, others: CharacterProfile[]): string {
  const name = profile.name.normalize('NFC').trim()
  if (profile.id.length !== 36 || !characterIdPattern.test(profile.id)) return 'This profile needs a valid ID.'
  if (!name || Array.from(name).length > 40 || /[\r\n]/u.test(name)) return 'Use a character name of 1–40 characters on one line.'
  if (others.some(item => item.id !== profile.id && item.name.normalize('NFC').trim().toLowerCase() === name.toLowerCase())) return 'A character with this name already exists.'
  if (!characterVoices.includes(profile.speaker)) return 'Choose a supported character voice.'
  if (!styles.includes(profile.style) || !['slow', 'normal', 'fast'].includes(profile.speed)
    || !['narration', 'dialogue'].includes(profile.kind)) return 'Choose valid delivery settings.'
  if (!Number.isFinite(profile.gain_db) || profile.gain_db < -12 || profile.gain_db > 6) return 'Gain must be between -12 and 6 dB.'
  if ([profile.pause_before_ms, profile.pause_after_ms].some(value => !Number.isInteger(value) || value < 0 || value > 5000)) return 'Pauses must be whole milliseconds between 0 and 5000.'
  return ''
}

/** Recover only this optional library; leave existing projects and drafts intact. */
export function loadCharacterProfiles(value: unknown): CharacterProfile[] {
  if (!Array.isArray(value)) return []
  const result: CharacterProfile[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object' || typeof item.name !== 'string' || typeof item.id !== 'string') continue
    const profile = item as CharacterProfile
    if (result.some(existing => existing.id === profile.id) || profileError(profile, result)) continue
    result.push({ ...profile, name: profile.name.normalize('NFC').trim() })
    if (result.length === characterProfileLimit) break
  }
  return result
}

export function canApplyCharacter(profile: CharacterProfile, status: StudioStatus | undefined, language: string): boolean {
  return status?.provider === 'demo' && Boolean(status.has_local_characters)
    && ['hi', 'hinglish'].includes(language) && Boolean(status.local_character_voices?.includes(profile.speaker as Speaker))
}

export function applyCharacter(scene: Scene, profile: CharacterProfile): Scene {
  return { ...scene, character_id: profile.id, speaker: profile.speaker, style: profile.style,
    speed: profile.speed, gain_db: profile.gain_db, pause_before_ms: profile.pause_before_ms,
    pause_after_ms: profile.pause_after_ms, kind: profile.kind }
}

export function applyCharacterToAssigned(scenes: Scene[], profile: CharacterProfile): Scene[] {
  return scenes.map(scene => scene.character_id === profile.id ? applyCharacter(scene, profile) : scene)
}

export function hasCharacterOverrides(scene: Scene, profile: CharacterProfile): boolean {
  return scene.speaker !== profile.speaker || scene.style !== profile.style
    || (scene.speed ?? 'normal') !== profile.speed || (scene.gain_db ?? 0) !== profile.gain_db
    || (scene.pause_before_ms ?? 0) !== profile.pause_before_ms || (scene.pause_after_ms ?? 0) !== profile.pause_after_ms
    || (scene.kind ?? 'narration') !== profile.kind
}
