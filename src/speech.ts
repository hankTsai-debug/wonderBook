import { stopMusic } from './music.ts'
import { clipKey, sentences, type Lang } from './voice/key.ts'

// Plays the recorded AI voice clips (made by scripts/gen-voice.mjs), one per sentence. There is no
// browser voice: Hank chose recorded voices only, so text without clips is simply not read.

const BASE = `${import.meta.env.BASE_URL}voice/`

let clips: Record<string, string> = {}
const listeners = new Set<() => void>()
export const clipsReady = fetch(`${BASE}clips.json`)
  .then((r) => (r.ok ? r.json() : {}))
  .then((c: Record<string, string>) => {
    clips = c
    listeners.forEach((l) => l())
  })
  .catch((err: unknown) => console.warn('Voice clips could not be loaded', err))

/** Calls back once the clip list has loaded, so a page can show its Listen button. */
export function onClips(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** True when every sentence of every part has a clip. */
export const canSay = (parts: { text: string; lang: Lang }[]) =>
  parts.every(({ text, lang }) => sentences(text).every((s) => clips[clipKey(lang, s)]))

// One audio element, reused: iPad Safari lets an element that has played once play again later.
const player = typeof Audio === 'undefined' ? null : new Audio()
let turn = 0

/** Reads the parts in order, Chinese first when given first. Call from a tap, so the browser allows sound. */
export function say(parts: { text: string; lang: Lang }[]) {
  hush()
  if (!player || !canSay(parts)) return
  const mine = turn
  const queue = parts.flatMap(({ text, lang }) => sentences(text).map((s) => clips[clipKey(lang, s)]))
  const next = (i: number) => {
    if (mine !== turn || i >= queue.length) return
    player.src = BASE + queue[i]
    player.onended = () => next(i + 1)
    player.play().catch((err: unknown) => console.warn('Voice clip did not play', err))
  }
  next(0)
}

/** Stops the voice, and any topic sound, so they never play over each other or a video. */
export function hush() {
  stopMusic()
  turn++
  if (player) {
    player.onended = null
    player.pause()
  }
}
