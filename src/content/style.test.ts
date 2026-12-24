import { describe, expect, it } from 'vitest'
import { TOPICS, type Text } from './index.ts'

// House style for the children's text (Hank's batch 2 clean-up, 2026-12-21):
// - Chinese uses 臺 (臺灣, 臺北), except in official names: 台灣高鐵 and 台北101.
// - English uses British spelling, as most of the text already did.
// - A title is a question in both languages or in neither.

const texts = (): { where: string; t: Text }[] => TOPICS.flatMap((topic) => [
  { where: `${topic.id} title`, t: topic.title },
  ...topic.facts.flatMap((f, i) => Object.entries(f.text).map(([level, t]) => ({ where: `${topic.id} fact ${i + 1} ${level}`, t }))),
  ...(topic.deeper ? [{ where: `${topic.id} deeper`, t: topic.deeper.text }] : []),
  { where: `${topic.id} quiz`, t: topic.quiz.question },
  ...topic.quiz.answers.map((t, i) => ({ where: `${topic.id} answer ${i + 1}`, t })),
])

const US = /\b(meters?|kilometers?|centimeters?|millimeters?|colors?|colored|colorful|vapor|centers?|gray|aluminum|neighbors?|favorite|behavior|harbor|fiber|liters?|flavor)\b/i

describe('house style', () => {
  it('writes 臺灣 and 臺北 with 臺, except in official names', () => {
    for (const { where, t } of texts()) {
      expect(t.zh.replace(/台灣高鐵|台北101/g, ''), where).not.toMatch(/台灣|台北/)
    }
  })

  it('uses British spelling in English', () => {
    for (const { where, t } of texts()) expect(t.en, where).not.toMatch(US)
  })

  it('makes a title a question in both languages or in neither', () => {
    for (const topic of TOPICS) expect(topic.title.zh.endsWith('？'), topic.id).toBe(topic.title.en.endsWith('?'))
  })
})
