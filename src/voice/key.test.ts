import { describe, expect, it } from 'vitest'
import { sentences } from './key.ts'

describe('sentences', () => {
  it('splits Chinese after each end mark', () => {
    expect(sentences('太陽好大！裡面可以放進大約 130 萬個地球。')).toEqual(['太陽好大！', '裡面可以放進大約 130 萬個地球。'])
  })
  it('keeps numbers like 1.3 inside one English sentence', () => {
    expect(sentences('The Sun is huge. About 1.3 million Earths could fit inside it.')).toEqual([
      'The Sun is huge.',
      'About 1.3 million Earths could fit inside it.',
    ])
  })
})
