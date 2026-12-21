import { describe, expect, it } from 'vitest'
import { CATEGORIES, LEVELS, TOPICS } from './content/index.ts'
import { SCENES } from './scenes/registry.ts'

describe('content', () => {
  it('gives every topic a unique id that is not also a category id', () => {
    const ids = TOPICS.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const c of CATEGORIES) expect(ids).not.toContain(c.id)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
  })

  // Hank chose how many topics each category has (2026-12-17; 天氣 got 龍捲風 on 2026-12-20; on 2026-12-21 天氣 +4, 動物 +5, 人體 +4; 人體 +4 more later that day, then 指甲; 生活科技 +3 on 2026-12-21). Change a number only on purpose.
  const PLANNED: Record<string, number> = { space: 10, ocean: 5, animals: 11, weather: 12, dinosaurs: 6, body: 16, physics: 11, earth: 11, tech: 23 }
  it('has the planned number of topics in every category', () => {
    expect(CATEGORIES.map((c) => c.id).sort()).toEqual(Object.keys(PLANNED).sort())
    for (const c of CATEGORIES) expect(TOPICS.filter((t) => t.category === c.id).length, c.id).toBe(PLANNED[c.id])
  })

  for (const t of TOPICS) {
    describe(t.id, () => {
      it('has a known category and a registered scene', () => {
        expect(CATEGORIES.map((c) => c.id)).toContain(t.category)
        expect(SCENES[t.scene], `scene ${t.scene}`).toBeDefined()
      })

      it('has three facts, each at every level in both languages, with an https source', () => {
        expect(t.facts.length).toBe(3)
        for (const f of t.facts) {
          for (const level of LEVELS) {
            expect(f.text[level].zh.trim()).not.toBe('')
            expect(f.text[level].en.trim()).not.toBe('')
          }
          expect(f.source).toMatch(/^https:\/\//)
        }
      })

      it('only names parts its scene can highlight', () => {
        for (const f of t.facts) expect(SCENES[t.scene]?.focus).toContain(f.focus)
      })

      it('has a quiz whose right answer exists', () => {
        expect(t.quiz.answers.length).toBeGreaterThanOrEqual(2)
        expect(t.quiz.answers[t.quiz.correct]).toBeDefined()
      })
    })
  }
})
