import { useEffect, useState } from 'react'
import { loadLevel } from '../level.ts'
import { canSay, onClips, say } from '../speech.ts'
import { TAP_TO_SEE } from '../voice/lines.ts'

// How to use a 3D world, shown, not written: a hand taps, then drags, once, and fades away. The
// words stay for screen readers. At 小小 the hand also says 點點看 Tap to see, once the clips are in.
// A child who touches the world before the hand is done doesn't need it, so it goes at once.

/** How long the hand shows, in ms. */
export const HINT_MS = 4200

const parts = [{ text: TAP_TO_SEE.zh, lang: 'zh' as const }, { text: TAP_TO_SEE.en, lang: 'en' as const }]

export default function WorldHint({ text }: { text: string }) {
  const [on, setOn] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setOn(false), HINT_MS)
    const off = () => setOn(false)
    addEventListener('pointerdown', off, { once: true })
    return () => {
      clearTimeout(t)
      removeEventListener('pointerdown', off)
    }
  }, [])
  useEffect(() => {
    if (loadLevel() !== 'little') return
    let done = false
    const speak = () => {
      if (done || !canSay(parts)) return
      done = true
      say(parts)
    }
    speak()
    const stop = onClips(speak)
    return () => { stop() }
  }, [])
  return (
    <>
      <p className="world-help">{text}</p>
      {on && (
        <div className="world-hand" aria-hidden="true">
          <svg width="64" height="64" viewBox="0 0 64 64">
            <circle className="hand-ring" cx="22" cy="14" r="10" fill="none" stroke="#fff" strokeWidth="3" />
            <path d="M18 14c0-3 4-3 4 0v16l2-1c0-3 4-3 4 0v1c0-3 4-3 4 0v1c0-3 4-3 4 0v12c0 8-5 13-12 13h-2c-5 0-8-3-10-7l-6-11c-2-3 2-5 4-3l4 5z"
              fill="#FFF8EC" stroke="#3a2400" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </>
  )
}
