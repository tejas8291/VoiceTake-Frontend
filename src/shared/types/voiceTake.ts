import { styles } from '../constants/deliveryStyles'

export type Language = 'en' | 'hi' | 'hinglish'
export type LanguageChoice = Language | 'auto'

export type Speed = 'slow' | 'normal' | 'fast'
export type Speaker = 'narrator' | 'hindi-natural-female' | 'hindi-natural-male' | 'hindi-natural-male-psi'
export type Scene = {
  text: string; character_id?: string | null; style: typeof styles[number]; pause_before_ms?: number; pause_after_ms?: number; speed?: Speed; speaker?: Speaker
  gain_db?: number; kind?: 'narration' | 'dialogue'
}
export type Take = {
  id: string
  status: 'queued' | 'running' | 'ready' | 'failed' | 'interrupted'
  scenes: Scene[]
  language?: Language
  voice_name?: string
  segment_gap_ms?: number | null
  duration?: number
  error?: string
  can_resume?: boolean
  progress?: {
    stage: 'queued' | 'generating' | 'assembling' | 'complete' | 'failed' | 'interrupted'
    completed: number
    total: number
    current_line: number | null
    operation: 'narration' | 'retake'
  }
}
export type StudioStatus = {
  provider: 'demo' | 'elevenlabs'
  has_default_voice: boolean
  has_local_characters: boolean
  local_character_voices?: Speaker[]
  voice: { name: string; requires_verification: boolean } | null
}
export type Pronunciations = Record<string, string>

export type Voice = {
  languages?: Language[]
  id: string
  name: string
  age: string
  sound: string
  description?: string
  preview_url?: string | null
}

export type VoiceCatalog = { voices: Voice[]; next_cursor: string | null }

