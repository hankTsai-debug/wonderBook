import { describe, expect, it } from 'vitest'
import { embedUrl } from '../VideoCard.tsx'
import { TOPICS } from './index.ts'
import { VIDEOS } from './videos.ts'

// Every thumbnail file in public/video, by name.
const THUMBS = new Set(Object.keys(import.meta.glob('/public/video/*.jpg')).map((p) => p.split('/').pop()))

describe('videos', () => {
  it('lists only topics that exist', () => {
    const ids = new Set(TOPICS.map((t) => t.id))
    expect(Object.keys(VIDEOS).filter((id) => !ids.has(id))).toEqual([])
  })

  for (const topic of TOPICS) {
    it(`${topic.id} has an English video, each with a YouTube id and our own thumbnail`, () => {
      const v = VIDEOS[topic.id]
      expect(v?.en).toBeDefined()
      for (const video of Object.values(v ?? {})) {
        expect(video.id).toMatch(/^[\w-]{11}$/)
        expect(video.seconds).toBeGreaterThan(0)
        expect(THUMBS.has(`${video.id}.jpg`), `public/video/${video.id}.jpg`).toBe(true)
      }
    })
  }

  it('plays in privacy-enhanced mode with related videos kept to the same channel', () => {
    expect(embedUrl('XyDNTfmFmJw')).toBe('https://www.youtube-nocookie.com/embed/XyDNTfmFmJw?autoplay=1&rel=0&playsinline=1')
  })
})
