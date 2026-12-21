import { describe, expect, it } from 'vitest'
import { findTopic, TOPICS } from './index.ts'
import { RELATED, relatedTo } from './related.ts'

describe('related topics', () => {
  it('links only topics that exist, never a topic to itself', () => {
    for (const [a, b] of RELATED) {
      expect(findTopic(a), a).toBeDefined()
      expect(findTopic(b), b).toBeDefined()
      expect(a).not.toBe(b)
    }
  })
  it('lists each pair once', () => {
    const keys = RELATED.map(([a, b]) => [a, b].sort().join(' '))
    expect(new Set(keys).size).toBe(keys.length)
  })
  it('goes both ways, with at most five links on a page', () => {
    for (const t of TOPICS) {
      for (const r of relatedTo(t.id)) expect(relatedTo(r.id).map((x) => x.id), `${r.id} → ${t.id}`).toContain(t.id)
      expect(relatedTo(t.id).length, t.id).toBeLessThanOrEqual(5)
    }
  })
  it('links skin and skin colour, as Hank chose', () => {
    expect(relatedTo('skin').map((t) => t.id)).toContain('skin-color')
  })
})
