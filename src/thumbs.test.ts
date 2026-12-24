import { describe, expect, it } from 'vitest'
import { CATEGORIES, TOPICS } from './content/index.ts'

// Every tile shows a picture from public/thumb (made by scripts/thumbs.mjs), so a child who can't
// read yet can find a shelf or a topic.
const THUMBS = new Set(Object.keys(import.meta.glob('/public/thumb/*.jpg')).map((p) => p.split('/').pop()))

describe('tile pictures', () => {
  it('has a picture for every shelf and every topic, and no picture nothing uses', () => {
    const ids = [...CATEGORIES.map((c) => c.id), ...TOPICS.map((t) => t.id)]
    expect(ids.filter((id) => !THUMBS.has(`${id}.jpg`))).toEqual([])
    expect([...THUMBS].filter((f) => !ids.includes(f!.replace('.jpg', '')))).toEqual([])
  })
})
