import { describe, expect, it } from 'vitest'
import { CATEGORIES, LEVELS, TOPICS } from './content.ts'

const FOCUS: Record<string, string[]> = {
  'solar-system': ['sun', 'earth', 'mercury'],
  'blue-whale': ['size', 'mammal', 'food'],
}

describe('content', () => {
  it('gives every topic a unique id and a known category', () => {
    const ids = TOPICS.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const t of TOPICS) expect(CATEGORIES.map((c) => c.id)).toContain(t.category)
  })

  for (const t of TOPICS) {
    describe(t.id, () => {
      it('has every fact at every level in both languages, each with an https source', () => {
        expect(t.facts.length).toBeGreaterThan(0)
        for (const f of t.facts) {
          for (const level of LEVELS) {
            expect(f.text[level].zh.trim()).not.toBe('')
            expect(f.text[level].en.trim()).not.toBe('')
          }
          expect(f.source).toMatch(/^https:\/\//)
        }
      })

      it('only names parts its scene can highlight', () => {
        for (const f of t.facts) expect(FOCUS[t.scene]).toContain(f.focus)
      })

      it('has a quiz whose right answer exists', () => {
        expect(t.quiz.answers.length).toBeGreaterThanOrEqual(2)
        expect(t.quiz.answers[t.quiz.correct]).toBeDefined()
      })
    })
  }
})
