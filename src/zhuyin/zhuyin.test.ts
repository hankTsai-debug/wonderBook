import { describe, expect, it } from 'vitest'
import { zhuyinTexts } from './texts.ts'
import { POYIN, READINGS, withZhuyin } from './zhuyin.ts'

// The characters in public/fonts/bpmf-huninn-little.woff2 (scripts/zhuyin-font.mjs keeps the two in step).
const FONT = Object.values(import.meta.glob('./font-chars.txt', { query: '?raw', import: 'default', eager: true }))[0] as string
const polyphones = (text: string) => [...text].filter((ch) => POYIN[ch])

describe('注音 on 小小 texts', () => {
  const texts = zhuyinTexts()

  it('has a checked reading, one the font knows, for every 破音字 of every 小小 text', () => {
    const missing: string[] = []
    for (const text of texts) {
      const chars = polyphones(text)
      if (chars.length === 0) continue
      const picks = READINGS[text]
      // A new or changed text needs its readings checked against the MOE dictionary, then added to
      // readings.json, one per 破音字 in order. The message lists each 破音字 with the font's readings.
      if (!picks || picks.length !== chars.length || chars.some((ch, i) => !POYIN[ch].includes(picks[i]))) {
        missing.push(`${text}  ${chars.map((ch) => `${ch}(${POYIN[ch].join('/')})`).join(' ')}`)
      }
    }
    expect(missing).toEqual([])
  })

  it('keeps no readings for a text the app no longer shows', () => {
    const shown = new Set(texts)
    expect(Object.keys(READINGS).filter((t) => !shown.has(t))).toEqual([])
  })

  it('reads 一 and 不 with their base tone, as the MOE dictionary marks them (Hank, 2026-12-29)', () => {
    for (const [text, picks] of Object.entries(READINGS)) {
      polyphones(text).forEach((ch, i) => {
        if (ch === '一') expect(picks[i], text).toBe('ㄧ')
        if (ch === '不') expect(picks[i], text).toBe('ㄅㄨˋ')
      })
    }
  })

  it('has every character of the 小小 texts in the subset font', () => {
    const have = new Set(FONT)
    const lacking = [...new Set(texts.join(''))].filter((ch) => !have.has(ch))
    expect(lacking).toEqual([])
  })

  it('picks a reading with a variation selector, and leaves the first reading bare', () => {
    // 長: ㄔㄤˊ is the font's 1st reading, ㄓㄤˇ its 2nd (U+E01E1).
    expect(withZhuyin('根往下長，芽往上長。')).toBe('根往下長\u{E01E1}，芽往上長\u{E01E1}。')
    expect(withZhuyin('一條很長的電線')).toBe('一條很長的電線') // 一 ㄧ, 長 ㄔㄤˊ, 的 ˙ㄉㄜ: all first readings
    expect(withZhuyin('一句沒有檢查過的話')).toBe('一句沒有檢查過的話')
  })
})
