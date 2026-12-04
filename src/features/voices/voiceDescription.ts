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
  const ageLimit = provider === 'demo' && language !== 'en'
    && ['young-bright', 'senior-soft', 'senior-low'].includes(voice.id)
      ? 'Uses an adult Hindi speaker; age-specific voice unavailable'
      : ''
  return [voice.age, voice.sound, source, ageLimit, unavailable]
    .filter(Boolean)
    .join(' · ')
}
