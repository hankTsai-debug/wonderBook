// 注音 on 小小 texts (Hank, 2026-12-30). The font 注音粉圓 (BpmfHuninn, OFL, public/fonts) draws each
// character with its 注音 beside it. A 破音字 (a character with more than one reading) shows its first
// reading, unless an invisible variation selector after it picks another: U+E01E1 is the 2nd reading,
// U+E01E2 the 3rd, and so on, in the order of poyin.json (the font's own table, from
// https://github.com/ButTaiwan/bpmfvs, Apache-2.0). readings.json holds the checked reading of every
// 破音字 in each text of texts.ts, in order: MOE 重編國語辭典 words first, 一 and 不 with their base tone.
// Only the shown text gets the selectors; the voice clips still use the plain text.
import { useSyncExternalStore } from 'react'
import poyinJson from './poyin.json'
import readingsJson from './readings.json'

export const POYIN: Record<string, string[]> = poyinJson
export const READINGS: Record<string, string[]> = readingsJson

/** The text with a selector after each 破音字 whose checked reading is not the font's first one. */
export function withZhuyin(text: string): string {
  const picks = READINGS[text]
  if (!picks) return text
  let out = ''
  let k = 0
  for (const ch of text) {
    out += ch
    const options = POYIN[ch]
    if (!options) continue
    const i = options.indexOf(picks[k++])
    if (i > 0) out += String.fromCodePoint(0xe01e0 + i)
  }
  return out
}

// The 注音 switch: on unless the child (or a grown-up) turned it off, remembered on this device.
const KEY = 'wonder-book.zhuyin'
const listeners = new Set<() => void>()

function read(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true // Storage can be blocked (private browsing); 注音 then stays on for this visit.
  }
}

let on = read()

export function setZhuyinOn(next: boolean) {
  on = next
  try {
    localStorage.setItem(KEY, next ? 'on' : 'off')
  } catch {
    // See read: without storage the choice lasts for this visit only.
  }
  for (const l of listeners) l()
}

// One subscribe function for every component, so React does not subscribe again on each render.
function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function useZhuyinOn(): boolean {
  return useSyncExternalStore(subscribe, () => on)
}
