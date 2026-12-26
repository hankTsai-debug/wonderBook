import { describe, expect, it } from 'vitest'
import { CATEGORIES, LEVELS, TOPICS } from './content/index.ts'
import { SCENES } from './scenes/registry.ts'
import { BODY_ZONES, TECH_ZONES } from './scenes/worldNames.ts'

describe('content', () => {
  it('gives every topic a unique id that is not also a category id', () => {
    const ids = TOPICS.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const c of CATEGORIES) expect(ids).not.toContain(c.id)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
  })

  // Hank chose how many topics each category has (2026-12-17; 天氣 got 龍捲風 on 2026-12-20; on 2026-12-21 天氣 +4, 動物 +5, 人體 +4; 人體 +4 more later that day, then 指甲; 手腳為什麼會麻 on 2026-12-23; 生活科技 +3 on 2026-12-21; 海洋 +5 on 2026-12-26). Change a number only on purpose.
  const PLANNED: Record<string, number> = { space: 10, ocean: 10, animals: 11, weather: 12, dinosaurs: 6, body: 37, physics: 11, earth: 11, tech: 23 }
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

      it('has a deeper fact for 大, in both languages, with an https source and its own focus part', () => {
        expect(t.deeper, 'deeper').toBeDefined()
        expect(t.deeper!.text.zh.trim()).not.toBe('')
        expect(t.deeper!.text.en.trim()).not.toBe('')
        expect(t.deeper!.source).toMatch(/^https:\/\//)
        expect(t.facts.map((f) => f.focus)).toContain(t.deeper!.focus)
      })

      it('has a quiz whose right answer exists', () => {
        expect(t.quiz.answers.length).toBeGreaterThanOrEqual(2)
        expect(t.quiz.answers[t.quiz.correct]).toBeDefined()
      })
    })
  }

  it('puts every body topic in exactly one zone of the body world, and no other id', () => {
    const zoned: string[] = BODY_ZONES.flatMap((z) => [...z.ids])
    expect(new Set(zoned).size).toBe(zoned.length)
    const body = TOPICS.filter((t) => t.category === 'body').map((t) => t.id)
    for (const id of body) expect(zoned, id).toContain(id)
    for (const id of zoned) expect(body, id).toContain(id)
  })

  it('puts every tech topic in exactly one zone of the street, and no other id', () => {
    const zoned: string[] = TECH_ZONES.flatMap((z) => [...z.ids])
    expect(new Set(zoned).size).toBe(zoned.length)
    const tech = TOPICS.filter((t) => t.category === 'tech').map((t) => t.id)
    for (const id of tech) expect(zoned, id).toContain(id)
    for (const id of zoned) expect(tech, id).toContain(id)
  })
})
