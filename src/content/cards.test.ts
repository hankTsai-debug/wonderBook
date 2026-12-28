import { describe, expect, it } from 'vitest'
import { CARD_PAGES, cardPagesIn, cardRoute, CATEGORIES, findTopic, LEVELS, TOPICS } from './index.ts'

// Pages of picture cards (魚缸裡的朋友 Fish-tank friends, Hank's text of 2026-12-28).

// My Little Places links each of its fish-tank shop items to the card with the same id. These ids
// must not change: that app's links depend on them.
const SHOP_IDS = ['goldfish', 'guppy', 'angelfish', 'pufferfish', 'betta', 'shrimp', 'water-snail', 'crab', 'water-plant']

// The same rough reading-level limits as src/readability.test.ts.
const LIMITS = {
  little: { sentences: 1, zhChars: 16, enWords: 10 },
  middle: { sentences: 2, zhChars: 24, enWords: 16 },
  big: { sentences: 3, zhChars: 32, enWords: 24 },
}
const zhSentences = (s: string) => s.split(/[。！？]/).map((x) => x.trim()).filter(Boolean)
const enSentences = (s: string) => s.split(/[.!?](?:\s|$)/).map((x) => x.trim()).filter(Boolean)
const zhLength = (s: string) => s.replace(/[\s，、「」（）()]/g, '').length
const enWords = (s: string) => s.split(/\s+/).filter(Boolean).length
const US = /\b(meters?|kilometers?|centimeters?|millimeters?|colors?|colored|colorful|vapor|centers?|gray|aluminum|neighbors?|favorite|behavior|harbor|fiber|liters?|flavor)\b/i

describe('card pages', () => {
  it('gives every page an id no topic or category has, with no `/` in it', () => {
    const taken = new Set([...TOPICS.map((t) => t.id), ...CATEGORIES.map((c) => c.id)])
    for (const p of CARD_PAGES) {
      expect(taken.has(p.id), p.id).toBe(false)
      expect(p.id).toMatch(/^[a-z0-9-]+$/)
      expect(CATEGORIES.map((c) => c.id)).toContain(p.category)
    }
    expect(new Set(CARD_PAGES.map((p) => p.id)).size).toBe(CARD_PAGES.length)
  })

  it('puts 魚缸裡的朋友 on the animals shelf, with a card for each fish-tank shop item of My Little Places, in its order', () => {
    expect(cardPagesIn('animals').map((p) => p.id)).toEqual(['fish-tank-friends'])
    const page = CARD_PAGES.find((p) => p.id === 'fish-tank-friends')!
    expect(page.title).toEqual({ zh: '魚缸裡的朋友', en: 'Fish-tank friends' })
    expect(page.cards.map((c) => c.id)).toEqual(SHOP_IDS)
    // Hank's N1 (2026-12-28): the snail card is called 螺, as in the shop.
    expect(page.cards.find((c) => c.id === 'water-snail')!.name.zh).toBe('螺')
  })

  it('links "see also" to the tank topic and the sea animals that live in tanks too', () => {
    const page = CARD_PAGES.find((p) => p.id === 'fish-tank-friends')!
    expect(page.seeAlso).toEqual(['fish-tank', 'clownfish', 'seahorse', 'sea-turtle', 'coral-reef'])
    for (const p of CARD_PAGES) for (const id of p.seeAlso) expect(findTopic(id), id).toBeDefined()
  })

  for (const page of CARD_PAGES) {
    for (const card of page.cards) {
      describe(`${page.id}/${card.id}`, () => {
        it('has a name and its fact at every level in both languages, with an https source', () => {
          expect(card.id).toMatch(/^[a-z0-9-]+$/)
          expect(card.name.zh.trim()).not.toBe('')
          expect(card.name.en.trim()).not.toBe('')
          for (const level of LEVELS) {
            expect(card.text[level].zh.trim()).not.toBe('')
            expect(card.text[level].en.trim()).not.toBe('')
          }
          expect(card.source).toMatch(/^https:\/\//)
        })

        it('reads at each level\'s length, and gets longer from 小小 to 大', () => {
          for (const level of LEVELS) {
            const { zh, en } = card.text[level]
            const max = LIMITS[level]
            expect(zhSentences(zh).length, `${level} zh`).toBeLessThanOrEqual(max.sentences)
            expect(enSentences(en).length, `${level} en`).toBeLessThanOrEqual(max.sentences)
            for (const s of zhSentences(zh)) expect(zhLength(s), s).toBeLessThanOrEqual(max.zhChars)
            for (const s of enSentences(en)) expect(enWords(s), s).toBeLessThanOrEqual(max.enWords)
          }
          const len = (l: (typeof LEVELS)[number]) => zhLength(card.text[l].zh)
          expect(len('little')).toBeLessThanOrEqual(len('middle'))
          expect(len('middle')).toBeLessThanOrEqual(len('big'))
        })

        it('keeps the house style: 臺 and British spelling', () => {
          for (const t of [card.name, ...LEVELS.map((l) => card.text[l])]) {
            expect(t.zh).not.toMatch(/台灣|台北/)
            expect(t.en).not.toMatch(US)
          }
        })
      })
    }
  }

  // Hank's N3 (2026-12-28): the pufferfish poison line is at 大 only.
  it('tells about the pufferfish poison at 大 only, calmly', () => {
    const puffer = CARD_PAGES[0].cards.find((c) => c.id === 'pufferfish')!
    expect(puffer.text.big.zh).toContain('幾乎所有河豚身上都有毒，所以千萬不要自己抓來吃。')
    expect(puffer.text.big.en).toContain('Almost all pufferfish carry a strong poison, so never catch one to eat.')
    expect(puffer.text.little.zh + puffer.text.middle.zh).not.toContain('毒')
  })
})

describe('card links', () => {
  it('opens a page from its id, and at a card from <page>/<card>', () => {
    expect(cardRoute('fish-tank-friends')).toMatchObject({ page: { id: 'fish-tank-friends' }, card: undefined })
    for (const id of SHOP_IDS) expect(cardRoute(`fish-tank-friends/${id}`)).toMatchObject({ page: { id: 'fish-tank-friends' }, card: id })
  })

  it('opens the page at the top for a card it does not have', () => {
    expect(cardRoute('fish-tank-friends/unicorn')).toMatchObject({ page: { id: 'fish-tank-friends' }, card: undefined })
  })

  it('never takes a topic, a category or the home page', () => {
    for (const id of ['', 'fish-tank', 'animals', 'goldfish', 'clownfish']) expect(cardRoute(id), id).toBeUndefined()
  })
})
