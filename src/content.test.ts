import { describe, expect, it } from 'vitest'
import { CATEGORIES, findTopic, LEVELS, TOPICS, topicsIn, topicsInside } from './content/index.ts'
import { SCENES } from './scenes/registry.ts'
import { BODY_ZONES, NAMES, TECH_ZONES } from './scenes/worldNames.ts'

describe('content', () => {
  it('gives every topic a unique id that is not also a category id', () => {
    const ids = TOPICS.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const c of CATEGORIES) expect(ids).not.toContain(c.id)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
  })

  // Hank chose how many topics each category has (2026-12-17; 天氣 got 龍捲風 on 2026-12-20; on 2026-12-21 天氣 +4, 動物 +5, 人體 +4; 人體 +4 more later that day, then 指甲; 手腳為什麼會麻 on 2026-12-23; 生活科技 +3 on 2026-12-21; 海洋 +5 on 2026-12-26; 宇宙 +4 inside the space station on 2026-12-26: 9 on the shelf, 5 inside 太空站; 宇宙 +2 inside the space station on 2026-12-27, 保持乾淨 and 在太空寫字: 9 on the shelf, 7 inside 太空站; 天氣 +4 on 2026-12-27: 大陸冷氣團, 雨滴的形狀, 天空的顏色, 雲的種類; 火星車 and 回收火箭 inside 火星 and 火箭, and 火星上的聲音 moved from 物理 into 火星, on 2026-12-27; 廚房 is new on 2026-12-27, with 冰箱 and 微波爐 moved from 生活科技; 蓋房子 is new the same day, with 起重機 moved from 生活科技; 生活科技 +7 inside 橋 the same day, 各種各樣的橋: 20 on the shelf; 動物 +1 on 2026-12-28, 魚缸怎麼讓魚活下來？; on 2026-12-29 皇帝企鵝, 威德爾海豹 and 磷蝦 moved from 動物 to 海洋, and 動物 got 大貓熊, 紅袋鼠 and 無尾熊; on 2026-12-29 the top-10 list: 植物 is new with 8 topics, 動物 +3 (鳥會飛, 食物鏈, 保護色), 宇宙 +2 (外星生命, 地球是圓的), 廚房 +1 (糖跑去哪), 人體 +1 (吃蔬果); on 2026-12-30 Hank removed 魚缸 from 動物, and its card page 魚缸裡的朋友 stays). Change a number only on purpose.
  const PLANNED: Record<string, number> = { space: 22, ocean: 14, animals: 14, weather: 16, dinosaurs: 6, body: 38, physics: 10, earth: 11, tech: 27, kitchen: 9, construction: 9, plants: 8 }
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

  // Hank, 2026-12-26: 太空食物 and four new topics sit inside 太空站, not on the 宇宙 shelf.
  // 2026-12-27: two more, keeping clean and writing in space.
  const STATION = ['space-food', 'space-sleep', 'space-toilet', 'space-exercise', 'spacesuit', 'space-clean', 'space-writing']
  describe('topics inside another topic', () => {
    it('puts space food, sleeping, the toilet, exercise, the spacesuit, keeping clean and writing inside the space station, in that order', () => {
      expect(topicsInside('space-station').map((t) => t.id)).toEqual(STATION)
    })
    it('keeps them off the 宇宙 shelf, which still has its other 12 topics (外星生命 and 地球是圓的 joined it on 2026-12-29)', () => {
      const shelf = topicsIn('space').map((t) => t.id)
      for (const id of STATION) expect(shelf).not.toContain(id)
      expect(shelf).toContain('space-station')
      expect(shelf.length).toBe(12)
    })
    // Hank, 2026-12-27: 火星車 inside 火星, and the rockets that come back inside 火箭.
    it('puts the Mars rovers inside Mars and the rockets that come back inside the rocket, off the 宇宙 shelf', () => {
      expect(topicsInside('mars').map((t) => t.id)).toEqual(['mars-rover', 'sound-on-mars'])
      expect(topicsInside('rocket').map((t) => t.id)).toEqual(['reusable-rocket'])
      const shelf = topicsIn('space').map((t) => t.id)
      expect(shelf).not.toContain('mars-rover')
      expect(shelf).not.toContain('reusable-rocket')
    })
    it('lets a topic sit only inside a shelf topic of its own category, never inside itself or another inside topic', () => {
      for (const t of TOPICS.filter((x) => x.inside)) {
        const parent = findTopic(t.inside!)
        expect(parent, t.id).toBeDefined()
        expect(parent!.id).not.toBe(t.id)
        expect(parent!.inside, `${t.id} is inside ${parent!.id}, which is itself inside a topic`).toBeUndefined()
        expect(parent!.category, t.id).toBe(t.category)
      }
    })
    it('gives every topic inside another a short tile name', () => {
      for (const t of TOPICS.filter((x) => x.inside)) expect((NAMES as Record<string, Record<string, unknown>>)[t.category]?.[t.id], t.id).toBeDefined()
    })
  })

  it('puts every body topic in exactly one zone of the body world, and no other id', () => {
    const zoned: string[] = BODY_ZONES.flatMap((z) => [...z.ids])
    expect(new Set(zoned).size).toBe(zoned.length)
    const body = TOPICS.filter((t) => t.category === 'body').map((t) => t.id)
    for (const id of body) expect(zoned, id).toContain(id)
    for (const id of zoned) expect(body, id).toContain(id)
  })

  it('puts every tech topic on the street in exactly one zone of the street, and no other id', () => {
    const zoned: string[] = TECH_ZONES.flatMap((z) => [...z.ids])
    expect(new Set(zoned).size).toBe(zoned.length)
    // Topics inside another topic (the kinds of bridges inside 橋) are not on the street, so they have no zone.
    const tech = TOPICS.filter((t) => t.category === 'tech' && !t.inside).map((t) => t.id)
    for (const id of tech) expect(zoned, id).toContain(id)
    for (const id of zoned) expect(tech, id).toContain(id)
  })
})
