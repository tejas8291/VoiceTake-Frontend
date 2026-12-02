import type { LanguageChoice, Scene } from '../../shared/types/voiceTake'

export type PronunciationRisk = {
  key: string
  text: string
  reason: string
  lines: number[]
}

type ReviewPattern = { expression: RegExp; reason: string }
const digits = '[0-9०-९]'
const patterns: ReviewPattern[] = [
  { expression: new RegExp(`(?:₹|\\$|€|£|\\bINR\\b|\\bRs\\.?)\\s*${digits}+(?:[,.]${digits}+)*`, 'giu'), reason: 'Amount: choose how the currency and number should be spoken.' },
  { expression: new RegExp(`${digits}{1,4}[/.-]${digits}{1,2}[/.-]${digits}{1,4}`, 'gu'), reason: 'Date: day, month and year order can be ambiguous.' },
  { expression: new RegExp(`${digits}{1,2}:${digits}{2}(?:\\s*[ap]\\.?m\\.?)?`, 'giu'), reason: 'Time: check the intended spoken reading.' },
  { expression: /\p{Script=Latin}[\p{Script=Latin}\p{M}\p{N}]*(?:[-’'][\p{Script=Latin}\p{M}\p{N}]+)*/gu, reason: 'Latin-script word: check the intended pronunciation.' },
  { expression: new RegExp(`${digits}+(?:[,.]${digits}+)*`, 'gu'), reason: 'Number: check digits, decimals or a full spoken number.' },
  { expression: /आरव|हमशक्ल|बेडरूम/gu, reason: 'Story word: listen if this name or word needs your preferred pronunciation.' },
]
const commonEnglishWords = new Set(['the', 'this', 'that', 'these', 'those', 'hello', 'there', 'then', 'when', 'what', 'how', 'why', 'please', 'your', 'our', 'we', 'you', 'it', 'he', 'she', 'they', 'a', 'an', 'i'])
const isWordCharacter = (value: string) => /[\p{L}\p{M}\p{N}_\u200c\u200d]/u.test(value)
export const pronunciationKey = (text: string) => text.trim().normalize('NFC').toLowerCase()

/** Suggestions invite listening; they never assert that a word is pronounced wrongly. */
export function findPronunciationRisks(scenes: Scene[], language: LanguageChoice): PronunciationRisk[] {
  const mixedScript = language === 'hi' || language === 'hinglish'
    || (language === 'auto' && scenes.some(scene => /\p{Script=Devanagari}/u.test(scene.text)))
  const risks = new Map<string, PronunciationRisk>()
  scenes.forEach((scene, line) => {
    const text = scene.text.normalize('NFC')
    const occupied: [number, number][] = []
    patterns.forEach(({ expression, reason }, patternIndex) => {
      for (const match of text.matchAll(expression)) {
        const start = match.index!
        const end = start + match[0].length
        if ((start > 0 && isWordCharacter(Array.from(text.slice(0, start)).at(-1)!))
          || (end < text.length && isWordCharacter(Array.from(text.slice(end))[0]))) continue
        if (occupied.some(([left, right]) => start < right && end > left)) continue
        const word = match[0].trim()
        if (patternIndex === 3 && !mixedScript) {
          const abbreviation = /^[A-Z]{2,}[A-Z\d-]*$/u.test(word)
          const possibleName = word.length > 1 && /[A-Z]/u.test(word) && !commonEnglishWords.has(word.toLowerCase())
          if (!abbreviation && !possibleName) continue
        }
        if (word.length > 100) continue // The existing pronunciation dictionary has this bound.
        occupied.push([start, end])
        const key = pronunciationKey(word)
        const existing = risks.get(key)
        if (existing) {
          if (!existing.lines.includes(line)) existing.lines.push(line)
        } else {
          risks.set(key, { key, text: word, reason, lines: [line] })
        }
      }
    })
  })
  return [...risks.values()]
}
