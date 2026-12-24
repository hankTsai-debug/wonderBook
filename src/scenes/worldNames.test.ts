import { describe, expect, it } from 'vitest'
import { dotOf, NAMES } from './worldNames.ts'

describe('edge dots', () => {
  for (const [world, names] of Object.entries(NAMES)) {
    it(`${world}: every thing's dot shows a different character`, () => {
      const dots = Object.entries(names).map(([id, [zh]]) => dotOf(id, zh))
      expect(dots.length).toBe(new Set(dots).size)
      for (const d of dots) expect([...d]).toHaveLength(1)
    })
    it(`${world}: every dot's character comes from the thing's own name`, () => {
      for (const [id, [zh]] of Object.entries(names)) expect(zh, id).toContain(dotOf(id, zh))
    })
  }
})
