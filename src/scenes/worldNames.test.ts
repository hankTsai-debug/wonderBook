import { describe, expect, it } from 'vitest'
import { dotOf, NAMES } from './worldNames.ts'

describe('edge dots', () => {
  for (const [world, names] of Object.entries(NAMES)) {
    it(`${world}: every thing's dot shows a different character`, () => {
      const dots = Object.entries(names).map(([id, [zh]]) => dotOf(id, zh))
      expect(dots.length).toBe(new Set(dots).size)
      for (const d of dots) expect([...d]).toHaveLength(1)
    })
  }
})
