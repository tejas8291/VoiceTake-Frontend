import type { Language } from '../../shared/types/voiceTake'

export type LocalVoiceProfile = {
  id: string
  name: string
  language: Language
  state: 'draft' | 'previewing' | 'previewed' | 'ready'
  created_at: string
  error: string | null
  quality: {
    duration: number
    level_dbfs: number
    active_seconds: number
    warnings: string[]
    reference_start: number
    reference_seconds: number
  }
  preview: {
    id: string
    text: string
    language: Language
    duration: number
    generation_seconds: number
    engine: string
    sample_rate: number
  } | null
}
export type LocalVoiceLibrary = {
  engine: {
    enabled: boolean
    configured: boolean
    engine: string
    message: string
  }
  profiles: LocalVoiceProfile[]
}
