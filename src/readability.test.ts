import { describe, expect, it } from 'vitest'
import { LEVELS, TOPICS, type Level } from './content/index.ts'

// A rough check that each level reads at its age. It counts sentences and sentence length only.
// It cannot judge whether a word is too hard: a person still reads every level.
// No open, grade-by-grade Chinese character list was found yet (see the research page), so there is
// no character check.

const LIMITS: Record<Level, { sentences: number; zhChars: number; enWords: number }> = {
  little: { sentences: 1, zhChars: 16, enWords: 10 },
  middle: { sentences: 2, zhChars: 24, enWords: 16 },
  big: { sentences: 3, zhChars: 32, enWords: 24 },
}

const zhSentences = (s: string) => s.split(/[。！？]/).map((x) => x.trim()).filter(Boolean)
// A full stop inside a number ("1.3") is not a sentence end, so only split before a space or the end.
const enSentences = (s: string) => s.split(/[.!?](?:\s|$)/).map((x) => x.trim()).filter(Boolean)
const zhLength = (s: string) => s.replace(/[\s，、「」（）()]/g, '').length
const enWords = (s: string) => s.split(/\s+/).filter(Boolean).length

describe('reading levels', () => {
  for (const topic of TOPICS) {
    if (topic.deeper) {
      it(`${topic.id} deeper fact (大 only): short enough for 大`, () => {
        const { zh, en } = topic.deeper!.text
        expect(zhSentences(zh).length).toBeLessThanOrEqual(LIMITS.big.sentences)
        expect(enSentences(en).length).toBeLessThanOrEqual(LIMITS.big.sentences)
        for (const s of zhSentences(zh)) expect(zhLength(s), s).toBeLessThanOrEqual(LIMITS.big.zhChars)
        for (const s of enSentences(en)) expect(enWords(s), s).toBeLessThanOrEqual(LIMITS.big.enWords)
      })
    }
    for (const [i, fact] of topic.facts.entries()) {
      for (const level of LEVELS) {
        const { zh, en } = fact.text[level]
        const max = LIMITS[level]
        it(`${topic.id} fact ${i + 1}, ${level}: short enough`, () => {
          expect(zhSentences(zh).length).toBeLessThanOrEqual(max.sentences)
          expect(enSentences(en).length).toBeLessThanOrEqual(max.sentences)
          for (const s of zhSentences(zh)) expect(zhLength(s), s).toBeLessThanOrEqual(max.zhChars)
          for (const s of enSentences(en)) expect(enWords(s), s).toBeLessThanOrEqual(max.enWords)
        })
      }
      it(`${topic.id} fact ${i + 1}: levels get longer, not shorter`, () => {
        const len = (l: Level) => zhLength(fact.text[l].zh)
        expect(len('little')).toBeLessThanOrEqual(len('middle'))
        expect(len('middle')).toBeLessThanOrEqual(len('big'))
      })
    }
  }
})
