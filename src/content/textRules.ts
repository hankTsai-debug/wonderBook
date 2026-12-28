import type { Level } from './types.ts'

// The rules the children's text is checked against, shared by src/readability.test.ts,
// src/content/style.test.ts and src/content/cards.test.ts, so topics and cards meet the same ones.

/**
 * A rough check that each level reads at its age: sentence count and sentence length only. It cannot
 * judge whether a word is too hard, so a person still reads every level.
 */
export const LIMITS: Record<Level, { sentences: number; zhChars: number; enWords: number }> = {
  little: { sentences: 1, zhChars: 16, enWords: 10 },
  middle: { sentences: 2, zhChars: 24, enWords: 16 },
  big: { sentences: 3, zhChars: 32, enWords: 24 },
}

export const zhSentences = (s: string) => s.split(/[。！？]/).map((x) => x.trim()).filter(Boolean)
// A full stop inside a number ("1.3") is not a sentence end, so only split before a space or the end.
export const enSentences = (s: string) => s.split(/[.!?](?:\s|$)/).map((x) => x.trim()).filter(Boolean)
export const zhLength = (s: string) => s.replace(/[\s，、「」（）()]/g, '').length
export const enWords = (s: string) => s.split(/\s+/).filter(Boolean).length

/** American spellings; the English text uses British spelling (Hank's batch 2 clean-up, 2026-12-21). */
export const US = /\b(meters?|kilometers?|centimeters?|millimeters?|colors?|colored|colorful|vapor|centers?|gray|aluminum|neighbors?|favorite|behavior|harbor|fiber|liters?|flavor)\b/i
