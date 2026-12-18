import { describe, expect, it } from 'vitest'
import { embedUrl, isOver, playerNews } from '../VideoCard.tsx'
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
    expect(embedUrl('XyDNTfmFmJw')).toBe('https://www.youtube-nocookie.com/embed/XyDNTfmFmJw?autoplay=1&rel=0&playsinline=1&enablejsapi=1')
    expect(embedUrl('XyDNTfmFmJw', 'https://wonder-book-kids.pages.dev')).toContain('&origin=https%3A%2F%2Fwonder-book-kids.pages.dev')
  })
})

describe('closing the player when a video ends', () => {
  const msg = (o: object) => JSON.stringify(o)
  it('reads the end of the video from the player messages', () => {
    expect(isOver(playerNews(msg({ event: 'onStateChange', info: 0 })), 0)).toBe(true)
    expect(isOver(playerNews(msg({ event: 'infoDelivery', info: { playerState: 0 } })), 0)).toBe(true)
  })
  it('counts the last 2.5 seconds as the end, because a stream can stop just short', () => {
    expect(playerNews(msg({ event: 'infoDelivery', info: { duration: 62, currentTime: 0 } })).duration).toBe(62)
    expect(isOver(playerNews(msg({ event: 'infoDelivery', info: { currentTime: 59 } })), 62)).toBe(false)
    expect(isOver(playerNews(msg({ event: 'infoDelivery', info: { currentTime: 59.92 } })), 62)).toBe(true)
    expect(isOver(playerNews(msg({ event: 'infoDelivery', info: { currentTime: 59.6 } })), 0)).toBe(false)
  })
  it('ignores playing, pausing and messages that are not the player\'s', () => {
    expect(isOver(playerNews(msg({ event: 'onStateChange', info: 1 })), 62)).toBe(false)
    expect(isOver(playerNews(msg({ event: 'onStateChange', info: 2 })), 62)).toBe(false)
    expect(isOver(playerNews('not json'), 62)).toBe(false)
    expect(isOver(playerNews({ event: 'onStateChange', info: 0 }), 62)).toBe(false)
  })
})
