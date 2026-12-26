import type { CSSProperties } from 'react'
import type { Level, Text } from './content/index.ts'
import { canSay, say } from './speech.ts'

// A tile shows the picture of its shelf's world or its topic's scene (public/thumb, made by
// scripts/thumbs.mjs), so a child who can't read yet can find a topic. At 小小 a speaker button
// on the tile says its name; a tap anywhere else on the tile opens it.
export default function Tile({ id, name, level, topic = false, style }: { id: string; name: Text; level: Level; topic?: boolean; style: CSSProperties }) {
  const parts = [{ text: name.zh, lang: 'zh' as const }, { text: name.en, lang: 'en' as const }]
  return (
    <div className="tile-wrap">
      <a className={topic ? 'tile topic-tile' : 'tile'} href={`#${id}`} style={style}>
        <img src={`${import.meta.env.BASE_URL}thumb/${id}.jpg`} alt="" width="360" height="225" loading="lazy" decoding="async" />
        <span className="zh">{name.zh}</span>
        <span className="en">{name.en}</span>
      </a>
      {level === 'little' && canSay(parts) && (
        <button type="button" className="tile-say" aria-label={`聽 ${name.zh} Hear ${name.en}`} onClick={() => say(parts)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" /></svg>
        </button>
      )}
    </div>
  )
}
