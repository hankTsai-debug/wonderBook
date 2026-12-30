import type { Level } from '../content/index.ts'
import { setZhuyinOn, useZhuyinOn, withZhuyin } from './zhuyin.ts'

/** A Chinese text, drawn with 注音 at the 小小 level while the 注音 switch is on. */
export function Zy({ text, level }: { text: string; level: Level }) {
  const on = useZhuyinOn()
  if (level !== 'little' || !on) return <>{text}</>
  // The selectors are invisible, and screen readers skip them (Unicode "default ignorable" characters).
  return <span className="zy">{withZhuyin(text)}</span>
}

/** The 注音 switch, shown at the 小小 level only. */
export function ZhuyinButton({ level }: { level: Level }) {
  const on = useZhuyinOn()
  if (level !== 'little') return null
  return (
    <button type="button" className="music zy-switch" aria-pressed={on} onClick={() => setZhuyinOn(!on)}>
      {on ? 'ㄅ 注音 開 On' : 'ㄅ 注音 關 Off'}
    </button>
  )
}
