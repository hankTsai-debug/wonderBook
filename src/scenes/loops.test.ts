import { describe, expect, it } from 'vitest'

// Motion bug found 2026-12-18: an element with initial={false} and a looping keyframe list in
// `animate` jumps to the last keyframe when the page opens, and the loop never starts (the
// elevator car stood still). A looping element must start from a real value, or have no `initial`.
const files = import.meta.glob<string>('./**/*.tsx', { query: '?raw', import: 'default', eager: true })

describe('scene loops can start', () => {
  for (const [f, src] of Object.entries(files)) {
    it(`${f} has no looping element with initial={false}`, () => {
      const tags = src.match(/<motion\.\w+[^>]*?>/gs) ?? []
      const frozen = tags.filter((t) => t.includes('initial={false}') && /animate=\{[^>]*\[/.test(t) && /repeat|Infinity|loop/i.test(t))
      expect(frozen).toEqual([])
    })
  }
})
