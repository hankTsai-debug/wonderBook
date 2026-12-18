import { describe, expect, it } from 'vitest'
import { findTopic } from './content/index.ts'
import { TUNES, tuneLength } from './music.ts'

describe('topic sounds', () => {
  for (const [id, tune] of Object.entries(TUNES)) {
    it(`${id} is a real topic, with a short, soft-pitched tune`, () => {
      expect(findTopic(id), id).toBeDefined()
      expect(tune.notes.length).toBeGreaterThan(0)
      for (const [midi, units] of tune.notes) {
        expect(units).toBeGreaterThan(0)
        if (midi !== null) expect(midi).toBeGreaterThanOrEqual(48)
        if (midi !== null) expect(midi).toBeLessThanOrEqual(100)
      }
      // About 20 seconds at most, so it never becomes a loop in the background.
      expect(tuneLength(tune)).toBeLessThanOrEqual(22)
    })
  }
})
