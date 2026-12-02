import type { Language } from '../types/voiceTake'

export const languageNames: Record<Language, string> = {
  en: 'English', hi: 'Hindi', hinglish: 'Hinglish',
}

export function detectLanguage(text: string): Language {
  const hasDevanagari = /(?=\p{Letter})\p{Script=Devanagari}/u.test(text)
  if (!hasDevanagari) return 'en'
  return /(?=\p{Letter})\p{Script=Latin}/u.test(text) ? 'hinglish' : 'hi'
}

