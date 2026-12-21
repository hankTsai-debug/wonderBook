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

// A twentieth of a second of silence. iPhone and iPad Safari only let an audio element play if a tap
// started it once. So the child's first tap anywhere (on a card or a bubble, to reach a topic) plays
// this silence, and after that a page can read aloud by itself, for example the first fact at 小小.
const SILENCE = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA'
let unlocked = false
function unlock() {
  if (unlocked || !player) return
  unlocked = true
  removeEventListener('pointerdown', unlock, true)
  removeEventListener('keydown', unlock, true)
  if (player.src && !player.paused) return // A clip is already playing, so the element is unlocked.
  player.src = SILENCE
  player.play().catch(() => {
    // A real clip replaced the silence before it started, which is fine; or the browser refused,
    // and then say() reports the refusal to the page.
  })
}
if (player) {
  addEventListener('pointerdown', unlock, true)
  addEventListener('keydown', unlock, true)
}

/**
 * Reads the parts in order, Chinese first when given first. Call it from a tap, or after the first
 * tap on the page; when the browser still refuses sound, `onBlocked` is called, so the page can
 * point the child to its Listen button instead.
 */
export function say(parts: { text: string; lang: Lang }[], onBlocked?: () => void) {
  hush()
  if (!player || !canSay(parts)) return
  const mine = turn
  const queue = parts.flatMap(({ text, lang }) => sentences(text).map((s) => clips[clipKey(lang, s)]))
  const next = (i: number) => {
    if (mine !== turn || i >= queue.length) return
    player.src = BASE + queue[i]
    player.onended = () => next(i + 1)
    player.play().catch((err: unknown) => {
      if (err instanceof DOMException && err.name === 'NotAllowedError' && onBlocked) onBlocked()
      else console.warn('Voice clip did not play', err)
    })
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
