import type {
  Language,
  StudioStatus,
  Voice,
} from '../../shared/types/voiceTake'

/** Personal profiles share Hindi support with Kokoro but use a separate engine. */
export function voiceDescription(
  voice: Voice,
  provider: StudioStatus['provider'] | undefined,
  language: Language,
) {
  const source = voice.id.startsWith('local_')
    ? 'Your saved voice'
    : provider === 'demo' && voice.id.startsWith('hindi-natural-')
      ? 'Kokoro neural voice'
      : ''
  const unavailable =
    voice.languages && !voice.languages.includes(language)
      ? 'Not available for the selected language'
      : ''
  return [voice.age, voice.sound, source, voice.description, unavailable]
    .filter(Boolean)
    .join(' · ')
}
